import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Api, Client } from '../services/api';

type ClientFilter = 'active' | 'inactive' | 'deleted';

@Component({
  selector: 'app-clients',
  standalone: false,
  templateUrl: './clients.html',
  styleUrl: './clients.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Clients {
  private readonly api = inject(Api);

  readonly clients = signal<Client[]>(this.api.getAllClients());
  readonly selectedClientId = signal<number | null>(null);
  readonly currentFilter = signal<ClientFilter>('active');

  readonly visibleClients = computed(() => {
    const filter = this.currentFilter();

    if (filter === 'deleted') {
      return this.clients().filter((client) => client.eliminado);
    }

    if (filter === 'inactive') {
      return this.clients().filter((client) => !client.eliminado && !client.activo);
    }

    return this.clients().filter((client) => !client.eliminado && client.activo);
  });

  readonly selectedClient = computed(() => {
    const selectedId = this.selectedClientId();
    if (selectedId === null) {
      return null;
    }

    return this.clients().find((client) => client.id === selectedId && !client.eliminado) ?? null;
  });

  handleSave(clientData: Omit<Client, 'id' | 'eliminado'>): void {
    const selectedId = this.selectedClientId();

    if (selectedId === null) {
      this.api.createClient(clientData);
    } else {
      this.api.updateClient(selectedId, clientData);
    }

    this.clients.set(this.api.getAllClients());
    this.cancelEdit();
  }

  handleEditRequest(clientId: number): void {
    const client = this.api.findClientById(clientId);
    if (!client || client.eliminado) {
      return;
    }

    this.selectedClientId.set(clientId);
  }

  handleDeleteRequest(clientId: number): void {
    this.api.softDeleteClient(clientId);
    if (this.selectedClientId() === clientId) {
      this.cancelEdit();
    }

    this.clients.set(this.api.getAllClients());
  }

  handleRestoreRequest(clientId: number): void {
    this.api.restoreClient(clientId);
    this.clients.set(this.api.getAllClients());
  }

  onFilterChange(filter: ClientFilter): void {
    this.currentFilter.set(filter);
    if (filter !== 'active') {
      this.cancelEdit();
    }
  }

  cancelEdit(): void {
    this.selectedClientId.set(null);
  }
}
import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { ApiService, Client } from '../app/services/api.service';

type ClientFilter = 'active' | 'inactive' | 'deleted';

@Component({
  selector: 'app-clients',
  standalone: false,
  templateUrl: './clients.html',
  styleUrl: './clients.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Clients implements OnInit {
  private readonly api = inject(ApiService);

  readonly clients = signal<Client[]>([]);
  readonly selectedClientId = signal<number | null>(null);
  readonly currentFilter = signal<ClientFilter>('active');

  ngOnInit(): void {
    this.loadClients();
  }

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

  private loadClients(): void {
    this.api.getAllClients().subscribe((clients) => {
      this.clients.set(clients);
    });
  }

  handleSave(clientData: Omit<Client, 'id' | 'eliminado'>): void {
    const selectedId = this.selectedClientId();

    if (selectedId === null) {
      this.api.createClient(clientData).subscribe(() => {
        this.loadClients();
        this.cancelEdit();
      });
    } else {
      this.api.updateClient(selectedId, clientData).subscribe(() => {
        this.loadClients();
        this.cancelEdit();
      });
    }
  }

  handleEditRequest(clientId: number): void {
    const client = this.clients().find((item) => item.id === clientId);
    if (!client || client.eliminado) {
      return;
    }

    this.selectedClientId.set(clientId);
  }

  handleDeleteRequest(clientId: number): void {
    this.api.softDeleteClient(clientId).subscribe(() => {
      if (this.selectedClientId() === clientId) {
        this.cancelEdit();
      }

      this.loadClients();
    });
  }

  handleRestoreRequest(clientId: number): void {
    this.api.restoreClient(clientId).subscribe(() => {
      this.loadClients();
    });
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
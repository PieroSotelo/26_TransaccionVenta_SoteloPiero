import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Client } from '../../app/services/api.service';

type ClientFilter = 'active' | 'inactive' | 'deleted';

@Component({
  selector: 'app-client-list',
  standalone: false,
  templateUrl: './client-list.html',
  styleUrl: './client-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientList {
  @Input() clients: Client[] = [];
  @Input() editingClientId: number | null = null;
  @Input() currentFilter: ClientFilter = 'active';

  @Output() edit = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();
  @Output() restore = new EventEmitter<number>();

  trackById(index: number, client: Client): number {
    return client.id;
  }

  emitEdit(clientId: number): void {
    this.edit.emit(clientId);
  }

  emitDelete(clientId: number): void {
    this.delete.emit(clientId);
  }

  emitRestore(clientId: number): void {
    this.restore.emit(clientId);
  }
}
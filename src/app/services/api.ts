import { Injectable } from '@angular/core';

export interface Client {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  activo: boolean;
  eliminado: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class Api {
  private clients: Client[] = [
    {
      id: 1,
      nombre: 'Ana',
      apellido: 'Lopez',
      email: 'ana@correo.com',
      telefono: '5551234567',
      activo: true,
      eliminado: false,
    },
    {
      id: 2,
      nombre: 'Carlos',
      apellido: 'Perez',
      email: 'carlos@correo.com',
      telefono: '5559876543',
      activo: true,
      eliminado: false,
    },
  ];
  private nextClientId = 3;

  getAllClients(): Client[] {
    return this.clients.map((client) => ({ ...client }));
  }

  findClientById(id: number): Client | undefined {
    const client = this.clients.find((item) => item.id === id);
    return client ? { ...client } : undefined;
  }

  createClient(data: Omit<Client, 'id' | 'eliminado'>): Client {
    const newClient: Client = {
      id: this.nextClientId++,
      eliminado: false,
      ...data,
    };

    this.clients = [...this.clients, newClient];
    return { ...newClient };
  }

  updateClient(id: number, data: Omit<Client, 'id' | 'eliminado'>): Client | null {
    this.clients = this.clients.map((client) => {
      if (client.id !== id) {
        return client;
      }

      return {
        ...client,
        ...data,
      };
    });

    return this.findClientById(id) ?? null;
  }

  softDeleteClient(id: number): boolean {
    let found = false;

    this.clients = this.clients.map((client) => {
      if (client.id !== id) {
        return client;
      }

      found = true;
      return {
        ...client,
        activo: false,
        eliminado: true,
      };
    });

    return found;
  }

  restoreClient(id: number): boolean {
    let found = false;

    this.clients = this.clients.map((client) => {
      if (client.id !== id) {
        return client;
      }

      found = true;
      return {
        ...client,
        activo: true,
        eliminado: false,
      };
    });

    return found;
  }
}

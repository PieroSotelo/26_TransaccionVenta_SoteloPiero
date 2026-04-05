import { Injectable } from '@angular/core';

export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  tipo: string;
  stock: number;
  precio: number;
  estado: boolean;
  eliminado: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ProductosService {
  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Tomate',
      descripcion: 'Tomate rojo fresco, cosechado diariamente',
      tipo: 'Hortalizas',
      stock: 150,
      precio: 3.5,
      estado: true,
      eliminado: false,
    },
    {
      id: 2,
      nombre: 'Papa',
      descripcion: 'Papa criolla de buena calidad',
      tipo: 'Tubérculos',
      stock: 200,
      precio: 2.8,
      estado: true,
      eliminado: false,
    },
    {
      id: 3,
      nombre: 'Zanahoria',
      descripcion: 'Zanahoria naranja, libre de plagas',
      tipo: 'Hortalizas',
      stock: 120,
      precio: 4.2,
      estado: true,
      eliminado: false,
    },
  ];
  private nextProductoId = 4;

  getAllProductos(): Producto[] {
    return this.productos
      .filter((p) => !p.eliminado)
      .map((p) => ({ ...p }));
  }

  getInactiveProductos(): Producto[] {
    return this.productos
      .filter((p) => p.eliminado)
      .map((p) => ({ ...p }));
  }

  findProductoById(id: number): Producto | undefined {
    const producto = this.productos.find((item) => item.id === id);
    return producto ? { ...producto } : undefined;
  }

  createProducto(
    data: Omit<Producto, 'id' | 'eliminado'>
  ): Producto {
    const newProducto: Producto = {
      id: this.nextProductoId++,
      eliminado: false,
      ...data,
    };

    this.productos = [...this.productos, newProducto];
    return { ...newProducto };
  }

  updateProducto(
    id: number,
    data: Omit<Producto, 'id' | 'eliminado'>
  ): Producto | null {
    this.productos = this.productos.map((producto) => {
      if (producto.id !== id) {
        return producto;
      }

      return {
        ...producto,
        ...data,
      };
    });

    return this.findProductoById(id) ?? null;
  }

  softDeleteProducto(id: number): boolean {
    let found = false;

    this.productos = this.productos.map((producto) => {
      if (producto.id !== id) {
        return producto;
      }

      found = true;
      return {
        ...producto,
        estado: false,
        eliminado: true,
      };
    });

    return found;
  }

  restoreProducto(id: number): boolean {
    let found = false;

    this.productos = this.productos.map((producto) => {
      if (producto.id !== id) {
        return producto;
      }

      found = true;
      return {
        ...producto,
        estado: true,
        eliminado: false,
      };
    });

    return found;
  }
}

import { Producto } from '../../productos/interfaces/producto.interface';
import { Person } from '../../personas/interfaces/person.interface';

export interface VentaItem {
  productId: number;
  name: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

export interface Venta {
  id: number;
  client: Person;
  items: VentaItem[];
  total: number;
  date: string;
}

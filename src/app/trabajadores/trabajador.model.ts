export interface Trabajador {
  identificador: number;
  nombre: string;
  celular: string;
  cargo: string;
  numero_documento: string;
  fecha_ingreso: string;
  departamento: string;
  provinciaId: number;
  ubigeoId: number;
  estado: string; // 'A' para Activo, 'I' para Inactivo
}
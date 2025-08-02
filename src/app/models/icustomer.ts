export interface ICustomer {
  id?: number; // opcional si lo genera el backend
  identificacion: string;
  nombre: string;
  telefono: string;
  correo?: string;
  fecha_naci?: string;
  genero?: string;
}

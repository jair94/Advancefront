import { Component } from '@angular/core';
import { Menu } from '../../components/menu/menu';
import { Redes } from "../../components/redes/redes";
import { ICustomer } from '../../models/icustomer';
import { CustomerService } from '../../services/customerservice';

@Component({
  selector: 'app-customer',
  imports: [Menu, Redes],
  templateUrl: './customer.html',
  styleUrl: './customer.css'
})
export class Customer {
  /*suma:number=0;
  clientes: any[] = [
    {id:0, identificacion: '123456789', nombre: 'Juan Perez', telefono: '12345', correo: 'jp@gmail.com', fecha_naci:'1994-05-20', genero: 'Masculino' },
    {id:1, identificacion: '987654321', nombre: 'Maria Lopez', telefono: '67890', correo: 'mlp@gmail.com', fecha_naci:'1995-06-20', genero: 'Femenino' },
    {id:2, identificacion: '456789123', nombre: 'Carlos Gomez', telefono: '09876', genero: 'Masculino' },
    {id:3, identificacion: '321654987', nombre: 'Ana Torres',telefono: '54321', genero: 'Femenino' },
    {id:4, identificacion: '159753456', nombre: 'Luis Martinez', telefono: '13579', genero: 'Masculino'}
  ]*/
  suma: number = 0;
  clientes: ICustomer[] = [];
  constructor(private customerService: CustomerService) { }

  ngOnInit(): void {
    this.getClientes();
  }

   getClientes(): void {
    this.customerService.getAll().subscribe((data) => {
      this.clientes = data;
    });
  }

  editarCliente(customer: ICustomer) {
    console.log('Editando:', customer);
  }

  deleteCliente(customer: ICustomer) {
    console.error('Eliminado:', customer);
    // Lógica real: this.customerService.delete(customer.id).subscribe(...)
  }
}


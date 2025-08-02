import { Component } from '@angular/core';
import { Menu } from "../../components/menu/menu";
import { Redes } from "../../components/redes/redes";
import { IProducto } from '../../models/iproducto';
import { ProductoService } from '../../services/productoservice';

declare var bootstrap: any;

@Component({
  selector: 'app-product',
  imports: [Menu, Redes],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
  productos: IProducto[] = [];
  productoSeleccionado: IProducto = this.inicializarProducto();

  constructor(private productoService: ProductoService) { }

  ngOnInit(): void {
    this.getProductos();
  }

  getProductos(): void {
    this.productoService.getAll().subscribe(data => {
      this.productos = data;
    });
  }

 guardarProducto(event: Event) {
  event.preventDefault();
  const form = event.target as HTMLFormElement;

  const nombre = (form.elements.namedItem('nombre') as HTMLInputElement)?.value || '';
  const descripcion = (form.elements.namedItem('descripcion') as HTMLInputElement)?.value || '';
  const precio = parseFloat((form.elements.namedItem('precio') as HTMLInputElement)?.value || '0');
  const stock = parseInt((form.elements.namedItem('stock') as HTMLInputElement)?.value || '0', 10);
  const categoriaId = parseInt((form.elements.namedItem('categoriaId') as HTMLInputElement)?.value || '0', 10);

  const nuevoProducto: IProducto = {
    id: this.productoSeleccionado.id,
    nombre,
    descripcion,
    precio,
    stock,
    categoria: { id: categoriaId, nombre: '' }
  };

  const finalizar = () => {
    this.getProductos();
    this.limpiarFormulario();

    const modalElement = document.getElementById('productoModal');
    if (modalElement) {
      const modal = bootstrap.Modal.getInstance(modalElement);
      modal.hide();
    }
  };

  if (nuevoProducto.id) {
    this.productoService.update(nuevoProducto.id, nuevoProducto).subscribe(finalizar);
  } else {
    this.productoService.create(nuevoProducto).subscribe(finalizar);
  }
}



  editarProducto(p: IProducto): void {
  this.productoSeleccionado = { ...p };

  setTimeout(() => {
    (document.getElementById('nombreInput') as HTMLInputElement).value = this.productoSeleccionado.nombre || '';
    (document.getElementById('descripcionInput') as HTMLTextAreaElement).value = this.productoSeleccionado.descripcion || '';
    (document.getElementById('precioInput') as HTMLInputElement).value = this.productoSeleccionado.precio.toString();
    (document.getElementById('stockInput') as HTMLInputElement).value = this.productoSeleccionado.stock.toString();
    (document.getElementById('categoriaInput') as HTMLInputElement).value = this.productoSeleccionado.categoria?.id?.toString() || '';
  }, 100);
}

  eliminarProducto(id: number): void {
    this.productoService.delete(id).subscribe(() => this.getProductos());
  }

  inicializarProducto(): IProducto {
    return {
      nombre: '',
      descripcion: '',
      precio: 0,
      stock: 0,
      categoria: {
        id: 1
      }
    };
  }
  limpiarFormulario() {
    this.productoSeleccionado = {
      nombre: '',
      descripcion: '',
      precio: 0,
      stock: 0,
      categoria: { id: 0, nombre: '' }
    };

    setTimeout(() => {
      (document.getElementById('nombreInput') as HTMLInputElement).value = '';
      (document.getElementById('descripcionInput') as HTMLTextAreaElement).value = '';
      (document.getElementById('precioInput') as HTMLInputElement).value = '';
      (document.getElementById('stockInput') as HTMLInputElement).value = '';
      (document.getElementById('categoriaInput') as HTMLInputElement).value = '';
    }, 100);
  }
}

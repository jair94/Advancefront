import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IProducto } from '../models/iproducto';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private apiUrl = 'http://localhost:8080/api/productos';

  constructor(private http: HttpClient) {}

  getAll(): Observable<IProducto[]> {
    return this.http.get<IProducto[]>(this.apiUrl);
  }

  create(producto: IProducto): Observable<IProducto> {
    return this.http.post<IProducto>(this.apiUrl, producto);
  }

  update(id: number, producto: IProducto): Observable<IProducto> {
    return this.http.put<IProducto>(`${this.apiUrl}/${producto.id}`, producto);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
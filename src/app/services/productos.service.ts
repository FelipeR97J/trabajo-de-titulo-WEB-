import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Producto } from '../models/producto.model';

import { ProductoForm } from '../interfaces/producto-form.interface';

const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class ProductosService {

  constructor(private http: HttpClient,
    private router: Router ) {}

  getProductos(){
    return this.http.get<any>(`${base_url}/productos`)
  }

  eliminarProducto(producto: Producto){
    return this.http.delete<any>(`${base_url}/productos/${producto.id}`)
    
  }
  CrearProducto(formData: ProductoForm){
    return this.http.post<any>(`${base_url}/productos`,formData)
  }
    
  getProductoID( id: number ){
    return this.http.get<any>(`${base_url}/productos/${id}`
    )
  };

  actualizarProducto( producto: Producto){
    
    return this.http.put(`${base_url}/productos/${producto.id}`,producto
    );
  };

  getProductosDisponibles (){
    return this.http.get<any>(`${base_url}/productos-disponibles`)
  };

  getInformeProducto(){
    return this.http.get<any>(`${base_url}/productos-informe`)
  }


}


import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { TipoProducto } from '../models/tipo-producto.model';


import { TipoForm } from '../interfaces/tipo-producto-form.interface';
const base_url = environment.base_url;
@Injectable({
  providedIn: 'root'
})
export class TipoproductoService {

  constructor(private http: HttpClient,
    private router: Router ) {}

  getTipoProducto(){
    return this.http.get<any>(`${base_url}/tipoproductos`)
  

  }
  eliminarTipoProducto(tipoProducto: TipoProducto){
    return this.http.delete<any>(`${base_url}/tipoproductos/${tipoProducto.id}`)
    
  }
  CrearTipoProducto(formData: TipoForm){
    return this.http.post<any>(`${base_url}/tipoproductos`,formData)
  }
    
  getTipoProductoID( id: number ){
    return this.http.get<any>(`${base_url}/tipoproductos/${id}`
    )
  };

  actualizarTipoProducto( tipoProducto: TipoProducto){
    
    return this.http.put(`${base_url}/tipoproductos/${tipoProducto.id}`,tipoProducto
    );
  };


  getTipoProductosDisponibles (){
    return this.http.get<any>(`${base_url}/tipoproductos-disponibles`)
  }
  
}



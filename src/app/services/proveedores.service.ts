import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

import { ProveedorForm } from '../interfaces/proveedor-form.interface';
import { Proveedor } from '../models/proveedor.model';

const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class ProveedoresService {

  constructor(private http: HttpClient,
            private router: Router ) {}

  getProveedores(){
    return this.http.get<any>(`${base_url}/proveedores`)
  }

  CrearProveedor(formData: ProveedorForm){
    return this.http.post<any>(`${base_url}/proveedores`,formData)
  }

  eliminarProveedor(proveedor: Proveedor){
    return this.http.delete<any>(`${base_url}/proveedores/${proveedor.id}`)
    
  }

    
  getProveedorID( id: number ){
    return this.http.get<any>(`${base_url}/proveedores/${id}`
    )
  };

  actualizarProveedor( proveedor: Proveedor){
    
    return this.http.put(`${base_url}/proveedores/${proveedor.id}`,proveedor
    );
  };

  getProveedoresDisponibles (){
    return this.http.get<any>(`${base_url}/proveedores-disponibles`)
  }

}

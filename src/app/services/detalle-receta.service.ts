import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';
import { RecetaDetalle } from '../models/receta-detalle.modal';


import { DetalleRForm } from '../interfaces/detalleR-form.interface';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class DetalleRecetaService {


  constructor(private http: HttpClient,
    private router: Router ) {}

  getDetalleReceta(){
    return this.http.get<any>(`${base_url}/detallerecetas`)
  }

  eliminarDetalleReceta(detalleReceta: RecetaDetalle){
    return this.http.delete<any>(`${base_url}/detallerecetas/${detalleReceta.receta_id}/${detalleReceta.insumo_id}`)
    
  }

  CrearDetalle(formData: DetalleRForm){
    return this.http.post<any>(`${base_url}/detallerecetas`,formData)
  }
    
  getDetalleRecetaID( id: number ){
    return this.http.get<any>(`${base_url}/detallerecetas/${id}`
    )
  };

  actualizarDetalleReceta( recetaDetalle: RecetaDetalle){
    
    return this.http.put(`${base_url}/detallerecetas/${recetaDetalle.receta_id}/${recetaDetalle.insumo_id}`,recetaDetalle
    );
  };
  

  
}

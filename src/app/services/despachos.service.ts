import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';
import { DespachoForm } from '../interfaces/despacho-form.interface';
import { Despacho } from '../models/despacho.model';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class DespachosService {

  constructor(private http: HttpClient,
    private router: Router ) {}

  getDespachos(){
    return this.http.get<any>(`${base_url}/despachos`)
  }

  CrearDespacho(formData: DespachoForm){
    return this.http.post<any>(`${base_url}/despachos`,formData)
  }

  getRDespachoID( id: number ){
    return this.http.get<any>(`${base_url}/despachos/${id}`
    )
  };


  actualizarDespacho( despacho: Despacho){
    
    return this.http.put(`${base_url}/despachos/${despacho.id}`,despacho
    );
  };

  eliminarDespacho(despacho: Despacho){
    return this.http.delete<any>(`${base_url}/despachos/${despacho.id}`)
    
  }

  getDespachosDisponibles (){
    return this.http.get<any>(`${base_url}/despachos-disponibles`)
  }
}

import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';
import { Almacenaje } from '../models/almacenaje.model';

import { AlmacenajeForm } from '../interfaces/almacenaje-form.interface';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class AlmacenajesService {

  constructor(private http: HttpClient,
    private router: Router ) {}

  getAlmacenajes(){
    return this.http.get<any>(`${base_url}/almacenajes`)
  }
  eliminarAlmacenaje(almacenaje: Almacenaje){
    return this.http.delete<any>(`${base_url}/almacenajes/${almacenaje.id}`)
    
  }
  CrearAlmacenaje(formData: AlmacenajeForm){
    return this.http.post<any>(`${base_url}/almacenajes`,formData)
  }
    
  getAlmacenajeID( id: number ){
    return this.http.get<any>(`${base_url}/almacenajes/${id}`
    )
  };

  actualizarAlmacenaje( almacenaje: Almacenaje){
    
    return this.http.put(`${base_url}/almacenajes/${almacenaje.id}`,almacenaje
    );
  };
  
  getAlmacenajesDisponibles (){
    return this.http.get<any>(`${base_url}/almacenajes-disponibles`)
  }
  
}

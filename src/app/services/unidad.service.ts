import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


import { environment } from 'src/environments/environment';

import { tap, map, catchError } from 'rxjs/operators'; 
import { Observable, of } from 'rxjs';
import { Router } from '@angular/router';
import { Unidad } from '../models/unidad.model';


import { UnidadForm } from '../interfaces/unidad-form.interface';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class UnidadService {

  constructor(private http: HttpClient,
    private router: Router) { }

    
  cargarUnidad(){
    return this.http.get<any>(`${base_url}/unidades`)
  }


  eliminarUnidad(unidad: Unidad){
    return this.http.delete<any>(`${base_url}/unidades/${unidad.id}`)
    
  }
  CrearUnidad(formData: UnidadForm){
    return this.http.post<any>(`${base_url}/unidades`,formData)
  }
    
  getUnidadID( id: number ){
    return this.http.get<any>(`${base_url}/unidades/${id}`
    )
  };

  actualizarUnidad( unidad: Unidad){
    
    return this.http.put(`${base_url}/unidades/${unidad.id}`,unidad
    );
  };
  

  
}

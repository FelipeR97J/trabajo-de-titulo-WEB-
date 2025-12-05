import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { ProduccionForm } from '../interfaces/produccion-form.interface';
import { Produccion } from '../models/produccion.model';
const base_url = environment.base_url;


@Injectable({
  providedIn: 'root'
})
export class ProduccionService {
  constructor(private http: HttpClient,
    private router: Router ) {}

  getProducciones(){
    return this.http.get<any>(`${base_url}/producciones`)
  }

  CrearProduccion(formData: ProduccionForm){
    return this.http.post<any>(`${base_url}/producciones`,formData)
  }

  actualizarProduccion( produccion: Produccion){
    return this.http.put(`${base_url}/producciones/${produccion.id}`,produccion
    );
  };

  getProduccionID( id: number ){
    return this.http.get<any>(`${base_url}/producciones/${id}`
    )
  };
  
  eliminarProduccion(produccion: Produccion){
    return this.http.delete<any>(`${base_url}/producciones/${produccion.id}`)
    
  }

  getInformeProduccion(){
    return this.http.get<any>(`${base_url}/produccion-informe`)
  }

}


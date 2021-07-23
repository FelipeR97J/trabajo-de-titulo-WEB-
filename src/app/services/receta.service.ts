import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';
import { Receta } from '../models/receta.model';

import { RecetaForm } from '../interfaces/receta-form.interface';

const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class RecetaService {
  constructor(private http: HttpClient,
    private router: Router ) {}

  getRecetas(){
    return this.http.get<any>(`${base_url}/recetas`)
  }


  eliminarReceta(receta: Receta){
    return this.http.delete<any>(`${base_url}/recetas/${receta.id}`)
    
  }
  CrearReceta(formData: RecetaForm){
    return this.http.post<any>(`${base_url}/recetas`,formData)
  }
    
  getRecetaID( id: number ){
    return this.http.get<any>(`${base_url}/recetas/${id}`
    )
  };

  actualizarReceta( receta: Receta){
    
    return this.http.put(`${base_url}/recetas/${receta.id}`,receta
    );
  };
  
  getRecetasDisponibles (){
    return this.http.get<any>(`${base_url}/recetas-disponibles`)
  }
  
}



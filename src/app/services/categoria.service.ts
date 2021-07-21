import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


import { environment } from 'src/environments/environment';

import { tap, map, catchError } from 'rxjs/operators'; 
import { Observable, of } from 'rxjs';
import { Router } from '@angular/router';
import { Categoria } from '../models/categoria.model';

import { CategoriaForm } from '../interfaces/categoria-form.interface';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  constructor(private http: HttpClient,
    private router: Router) { }

    
  cargarCategoria(){
    return this.http.get<any>(`${base_url}/categorias`)
  }

  eliminarCategoria(categoria: Categoria){
    return this.http.delete<any>(`${base_url}/categorias/${categoria.id}`)
    
  }
  CrearCategoria(formData: CategoriaForm){
    return this.http.post<any>(`${base_url}/categorias`,formData)
  }
    
  getCategoriaID( id: number ){
    return this.http.get<any>(`${base_url}/categorias/${id}`
    )
  };

  actualizarCategoria( categoria: Categoria){
    
    return this.http.put(`${base_url}/categorias/${categoria.id}`,categoria
    );
  };
  

  
}

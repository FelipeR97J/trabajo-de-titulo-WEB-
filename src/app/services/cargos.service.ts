import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import { CargoForm } from '../interfaces/cargo-form.interface';
import { environment } from '../../environments/environment';
import { Cargo } from '../models/cargo.model';

const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class CargosService {

  constructor(private http: HttpClient,
              private router: Router ) {}


  getCargos(){
    return this.http.get<any>(`${base_url}/cargos`)
  };

  
  getCargoID( id: number ){
    return this.http.get<any>(`${base_url}/cargos/${id}`
    )
  };


  crearCargo(formData: CargoForm){
    return   this.http.post(`${base_url}/cargos`,
    formData);
  };

  eliminarCargo(cargo: Cargo){
    return this.http.delete<any>(`${base_url}/cargos/${cargo.id}`)
    
  };

  actualizarCargo( cargo: Cargo){
    
    return this.http.put(`${base_url}/cargos/${cargo.id}`,cargo
    );
  };
}

import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';
import { Vehiculo } from '../models/vehiculo.model';

import { VehiculoForm } from '../interfaces/vehiculo-form.interface';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class VehiculosService {

  constructor(private http: HttpClient,
    private router: Router ) {}

  getVehiculos(){
    return this.http.get<any>(`${base_url}/vehiculos`)
  }

  eliminarVehiculo(vehiculo: Vehiculo){
    return this.http.delete<any>(`${base_url}/vehiculos/${vehiculo.id}`)
    
  }
  CrearVehiculo(formData: VehiculoForm){
    return this.http.post<any>(`${base_url}/vehiculos`,formData)
  }
    
  getVehiculoID( id: number ){
    return this.http.get<any>(`${base_url}/vehiculos/${id}`
    )
  };

  actualizarVehiculo( vehiculo: Vehiculo){
    
    return this.http.put(`${base_url}/vehiculos/${vehiculo.id}`,vehiculo
    );
  };
  
  getVehiculosDisponibles (){
    return this.http.get<any>(`${base_url}/vehiculos-disponibles`)
  }

  
}

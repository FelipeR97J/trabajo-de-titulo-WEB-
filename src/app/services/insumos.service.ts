import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Insumo } from '../models/insumo.model';
import { InsumoForm } from '../interfaces/insumo-form.interface';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class InsumosService {

  constructor(private http: HttpClient,
              private router: Router ) {}

  getInsumos(){
    return this.http.get<any>(`${base_url}/insumos`)
  }

  eliminarInsumo(insumo: Insumo){
    return this.http.delete<any>(`${base_url}/insumos/${insumo.id}`)
    
  }
  CrearInsumo(formData: InsumoForm){
    return this.http.post<any>(`${base_url}/insumos`,formData)
  }
    
  getInsumoID( id: number ){
    return this.http.get<any>(`${base_url}/insumos/${id}`
    )
  };

  actualizarInsumo( insumo: Insumo){
    
    return this.http.put(`${base_url}/insumos/${insumo.id}`,insumo
    );
  };
  
  getInsumosDisponibles (){
    return this.http.get<any>(`${base_url}/insumos-disponibles`)
  }
  
  getInformeInsumo(){
    return this.http.get<any>(`${base_url}/insumos-informe`)
  }
}



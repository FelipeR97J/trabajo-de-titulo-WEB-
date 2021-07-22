import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';
import { Cliente } from '../models/cliente.model';

import { ClienteForm } from '../interfaces/cliente-form.interface';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class ClientesService {

  constructor(private http: HttpClient,
    private router: Router ) {}

  getClientes(){
    return this.http.get<any>(`${base_url}/clientes`)
  }

  eliminarCliente(cliente: Cliente){
    return this.http.delete<any>(`${base_url}/clientes/${cliente.id}`)
    
  }
  CrearCliente(formData: ClienteForm){
    return this.http.post<any>(`${base_url}/clientes`,formData)
  }
    
  getClienteID( id: number ){
    return this.http.get<any>(`${base_url}/clientes/${id}`
    )
  };

  actualizarCliente( cliente: Cliente){
    
    return this.http.put(`${base_url}/clientes/${cliente.id}`,cliente
    );
  };
  
  
  getClientesDisponibles (){
    return this.http.get<any>(`${base_url}/clientes-disponibles`)
  }
  
}

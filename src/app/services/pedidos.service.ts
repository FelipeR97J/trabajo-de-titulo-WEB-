import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';
import { PedidoForm } from '../interfaces/pedido-form.interface';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class PedidosService {

  constructor(private http: HttpClient,
    private router: Router ) {}

  getPedidos(){
    return this.http.get<any>(`${base_url}/pedidos`)
  }

  CrearPedido(formData: PedidoForm){
    return this.http.post<any>(`${base_url}/pedidos`,formData)
  }
}

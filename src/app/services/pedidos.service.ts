import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';
import { PedidoForm } from '../interfaces/pedido-form.interface';
import { Pedido } from '../models/pedido.model';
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

  getPedidoID( id: number ){
    return this.http.get<any>(`${base_url}/pedidos/${id}`
    )
  };

  actualizarPedido( pedido: Pedido){
    
    return this.http.put(`${base_url}/pedidos/${pedido.id}`,pedido
    );
  };

  eliminarPedido(pedido: Pedido){
    return this.http.delete<any>(`${base_url}/pedidos/${pedido.id}`)
    
  };

  getInformePedido(){
    return this.http.get<any>(`${base_url}/pedidos-informe`)
  }

  

  
  seguimiento( seguimiento: number ){
    return this.http.get<any>(`${base_url}/seguimiento/${seguimiento}`
    )
  };
}


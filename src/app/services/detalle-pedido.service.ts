import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { DetallePForm } from '../interfaces/detalleP-form.interface';


import { environment } from '../../environments/environment';
import { PedidoDetalle } from '../models/pedido-detalle.modal';
const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class DetallePedidoService {

  constructor(private http: HttpClient,
    private router: Router ) {}


  CrearDetalle(formData: DetallePForm){
    return this.http.post<any>(`${base_url}/detallepedidos`,formData)
  }

  getDetallePedidoID( id: number ){
    return this.http.get<any>(`${base_url}/detallepedidos/${id}`
    )
  };

  eliminarDetallePedido(pedidoDetalle: PedidoDetalle){
    return this.http.delete<any>(`${base_url}/detallepedidos/${pedidoDetalle.pedido_id}/${pedidoDetalle.despacho_id}/${pedidoDetalle.producto_id}`)
    
  }

  actualizarDetallePedido( pedidoDetalle: PedidoDetalle){
    
    return this.http.put(`${base_url}/detallepedidos/${pedidoDetalle.pedido_id}/${pedidoDetalle.despacho_id}/${pedidoDetalle.producto_id}`,pedidoDetalle
    );
  };
}

import { Injectable } from '@angular/core';
import { PedidoDetalle } from '../models/pedido-detalle.modal';

@Injectable({
  providedIn: 'root'
})
export class ModalPedidoService {


  public detalle: PedidoDetalle;
  private _ocultarModal: boolean = true;

  get ocultarModal(){
    return this._ocultarModal;

  }

  abrirModal(detalle){
    this._ocultarModal = false
    this.detalle = detalle
    console.log(this.detalle)
  }

  cerrarModal(){
    this._ocultarModal = true
  }

  getDetalle(){
    return this.detalle
  }
  constructor() { }



}

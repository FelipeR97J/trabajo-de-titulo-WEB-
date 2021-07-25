import { Injectable } from '@angular/core';
import { FacturaDetalle } from '../models/factura-detalle.model';

@Injectable({
  providedIn: 'root'
})
export class ModalFacturaService {


  public detalle: FacturaDetalle;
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

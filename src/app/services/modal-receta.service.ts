import { Injectable } from '@angular/core';
import { RecetaDetalle } from '../models/receta-detalle.modal';

@Injectable({
  providedIn: 'root'
})
export class ModalRecetaService {


  public detalle: RecetaDetalle;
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

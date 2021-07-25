import { Component, OnInit } from '@angular/core';
import { ModalFacturaService } from '../../services/modal-factura.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FacturaDetalle } from '../../models/factura-detalle.model';

@Component({
  selector: 'app-modal-factura',
  templateUrl: './modal-factura.component.html',
  styles: [
  ]
})
export class ModalFacturaComponent implements OnInit {

  public formC: FormGroup;
  detalleModal: any;
  muestraDetalle: boolean = false;

  constructor(public modalFacturaService: ModalFacturaService,
              private fb: FormBuilder, ) { }


  ngOnInit(): void {
    this.detalleModal = this.modalFacturaService.detalle
  
    // this.formC = this.fb.group({
    //   // id:[0,Validators.required],
    //   nombre: [ '', Validators.required],
    //   cantidad: [ 0,[Validators.required, ]],
    //   valor_unitario:[ 0,Validators.required],
    //   kilos_base:[ 0],
    // })
  }

  ngDoCheck(){
    console.log('servicio',  this.modalFacturaService.detalle)
    console.log('fuera del if',this.detalleModal)
    if (this.detalleModal !== this.modalFacturaService.detalle){
      this.detalleModal = this.modalFacturaService.detalle
      console.log('dentro del if',this.detalleModal)
      this.muestraDetalle = true;
    }
  }

  cargarDetalle(detalle: any){
    this.formC.reset({nombre : detalle.nombre})
  }

  cerrarModal(){
    this.modalFacturaService.cerrarModal();
    this.muestraDetalle = false;
  }


  

}

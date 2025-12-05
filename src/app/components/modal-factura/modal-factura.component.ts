import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { ModalFacturaService } from '../../services/modal-factura.service';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { FacturaDetalle } from '../../models/factura-detalle.model';
import { DetalleFacturaService } from '../../services/detalle-factura.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-modal-factura',
  templateUrl: './modal-factura.component.html',
  styles: [
  ]
})

export class ModalFacturaComponent implements OnInit {

  @Output() eventosModal = new EventEmitter<any>();

  public editarFactura: UntypedFormGroup;
  detalleModal: any;
  muestraDetalle: boolean = false;
  public nombre_insumo: String;
  public error;

  constructor(public modalFacturaService: ModalFacturaService,
              private fb: UntypedFormBuilder, public detalleFacturaService: DetalleFacturaService ) { }


  ngOnInit(): void {
    this.detalleModal = this.modalFacturaService.detalle

    this.nombre_insumo = '';

    this.editarFactura = this.fb.group({
        cantidad: ['', Validators.required],
        valor_unitario: ['', Validators.required],
        kilos_base: ['',[ Validators.required,]],
      }
    );

  }

  ngDoCheck(){
    // console.log('servicio',  this.modalFacturaService.detalle)
    // console.log('fuera del if',this.detalleModal)
    if (this.detalleModal !== this.modalFacturaService.detalle){
      this.detalleModal = this.modalFacturaService.detalle
      // console.log('dentro del if',this.detalleModal)
      this.muestraDetalle = true;

      this.nombre_insumo = this.detalleModal.insumo.nombre;

      this.editarFactura = this.fb.group({
          cantidad: [this.detalleModal.cantidad, Validators.required],
          valor_unitario: [this.detalleModal.precio_unitario, Validators.required],
          kilos_base: [this.detalleModal.kilos_base,[ Validators.required,]],
        }
      );
    }

    
  }

  actualizar(){

    let data = {
      factura_id: this.detalleModal.factura_id,
      insumo_id: this.detalleModal.insumo_id,
      cantidad: this.editarFactura.controls.cantidad.value,
      precio_unitario: this.editarFactura.controls.valor_unitario.value,
      kilos_base: this.editarFactura.controls.kilos_base.value,
    };

    this.detalleFacturaService.actualizarDetalle(data).subscribe((res) => {
      // Controlar la respuesta
      this.eventosModal.next({ res, factura_id: data.factura_id });
    },
    (err) => 
          {
            if (err.error.cantidad){
              this.error = (err.error.cantidad);
              Swal.fire('Error', this.error.toString(), 'error');
            }else if (err.error.kilos_base){
              this.error = (err.error.kilos_base);
              Swal.fire('Error', this.error.toString(), 'error');
            }else if (err.error.precio_unitario){
              this.error = (err.error.precio_unitario);
              Swal.fire('Error', this.error.toString(), 'error');
            }else if (err.error){
              this.error = (err.error);
              Swal.fire('Error', this.error.toString(), 'error');
            }
          }
    );
  }

  cerrarModal(){
    this.modalFacturaService.cerrarModal();
    this.muestraDetalle = false;
  }


  

}

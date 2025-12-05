import { Component, OnInit , Output, EventEmitter } from '@angular/core';
import { Validators, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { ModalRecetaService } from '../../services/modal-receta.service';
import { DetalleRecetaService } from '../../services/detalle-receta.service';
import Swal from 'sweetalert2';





@Component({
  selector: 'app-modal-receta',
  templateUrl: './modal-receta.component.html',
  styles: [
  ]
})
export class ModalRecetaComponent implements OnInit {


  @Output() eventosModal = new EventEmitter<any>();

  public editarFactura: UntypedFormGroup;
  detalleModal: any;
  muestraDetalle: boolean = false;
  public nombre_insumo: String;
  public error;

  constructor(public modalRecetaService: ModalRecetaService,
              private fb: UntypedFormBuilder, 
              public detalleRecetaService: DetalleRecetaService ) { }


  ngOnInit(): void {
    this.detalleModal = this.modalRecetaService.detalle

    this.nombre_insumo = '';

    this.editarFactura = this.fb.group({
        cantidad: ['', Validators.required],

      }
    );

  }

  ngDoCheck(){

    if (this.detalleModal !== this.modalRecetaService.detalle){
      this.detalleModal = this.modalRecetaService.detalle

      this.muestraDetalle = true;

      this.nombre_insumo = this.detalleModal.insumo.nombre;

      this.editarFactura = this.fb.group({
          cantidad: [this.detalleModal.cantidad, Validators.required],

        }
      );
    }

    
  }

  actualizar(){

    let data = {
      receta_id: this.detalleModal.receta_id,
      insumo_id: this.detalleModal.insumo_id,
      cantidad: this.editarFactura.controls.cantidad.value,
    };

    this.detalleRecetaService.actualizarDetalleReceta(data).subscribe((res) => {
      // Controlar la respuesta
      this.eventosModal.next({ res, receta_id: data.receta_id });
    }
    ,
        (err) => 
          {
            if (err.error.cantidad){
              this.error = (err.error.cantidad);
              Swal.fire('Error', this.error.toString(), 'error');
            }else if (err.error){
              this.error = (err.error);
              Swal.fire('Error', this.error.toString(), 'error');
            }
          });
  }

  cerrarModal(){
    this.modalRecetaService.cerrarModal();
    this.muestraDetalle = false;
  }


  

}

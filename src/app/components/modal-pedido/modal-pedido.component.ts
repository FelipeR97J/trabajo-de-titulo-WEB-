import { Component, OnInit , Output, EventEmitter } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
import { ModalPedidoService } from '../../services/modal-pedido.service';
import { DetallePedidoService } from '../../services/detalle-pedido.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-modal-pedido',
  templateUrl: './modal-pedido.component.html',
  styles: [
  ]
})
export class ModalPedidoComponent implements OnInit {


  @Output() eventosModal = new EventEmitter<any>();

  public editarFactura: UntypedFormGroup;
  detalleModal: any;
  muestraDetalle: boolean = false;
  public fecha_despacho: Date;
  public vehiculo: String;
  public producto: String;
  public error;

  constructor(public modalPedidoService: ModalPedidoService,
              private fb: UntypedFormBuilder, public detallePedidoService: DetallePedidoService ) { }


  ngOnInit(): void {
    this.detalleModal = this.modalPedidoService.detalle


     this.fecha_despacho 
     this.vehiculo = '' ;
     this.producto = '' ;

    this.editarFactura = this.fb.group({
        cantidad: ['', Validators.required],

      }
    );

  }

  ngDoCheck(){

    if (this.detalleModal !== this.modalPedidoService.detalle){
      this.detalleModal = this.modalPedidoService.detalle
      this.muestraDetalle = true;
      this.fecha_despacho = this.detalleModal.despacho.fecha_despacho;
      this.vehiculo = this.detalleModal.despacho.vehiculo.patente;
      this.producto = this.detalleModal.producto.nom_producto;

      this.editarFactura = this.fb.group({
          cantidad: [this.detalleModal.cantidad, Validators.required],
        }
      );
    }

    
  }

  actualizar(){

    let data = {
      pedido_id: this.detalleModal.pedido_id,
      producto_id: this.detalleModal.producto_id,
      despacho_id: this.detalleModal.despacho_id,
      cantidad: this.editarFactura.controls.cantidad.value,

    };

    this.detallePedidoService.actualizarDetallePedido(data).subscribe((res) => {
      // Controlar la respuesta
      this.eventosModal.next({ res, pedido_id: data.pedido_id });
    },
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
    this.modalPedidoService.cerrarModal();
    this.muestraDetalle = false;
  }


  

}

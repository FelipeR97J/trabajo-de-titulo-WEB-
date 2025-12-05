import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Pedido } from '../../models/pedido.model';
import { PedidoDetalle } from '../../models/pedido-detalle.modal';
import { Cliente } from '../../models/cliente.model';
import { Validators, UntypedFormBuilder } from '@angular/forms';
import { PedidosService } from '../../services/pedidos.service';
import { ClientesService } from '../../services/clientes.service';
import { DetallePedidoService } from 'src/app/services/detalle-pedido.service';
import { Router, ActivatedRoute } from '@angular/router';
import { PageEvent } from '@angular/material/paginator';
import { ModalPedidoService } from '../../services/modal-pedido.service';

import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-ver-detalle-pedido',
  templateUrl: './ver-detalle-pedido.component.html',
  styles: [
  ]
})
export class VerDetallePedidoComponent implements OnInit {
  public formSubmitted = false;
  data: Pedido[];
  data1: PedidoDetalle[];
  data2: Cliente[];
  public pedido: Pedido[] = [];
  public pedidoSeleccioanda: Pedido;

  public detalles: PedidoDetalle[] = [];
  public clientes: Cliente[] = [];
  public error;

  public almacenarID;

  public cargando: boolean =true;

  crud_operation = {is_new:false, is_visible: false}

  pageSize = 5;
  desde:number = 0;
  hasta:number = 5;

  formC = this.fb.group({
    fecha_pedido: [ '', Validators.required],
    destino: [ '',[Validators.required, ]],
    estado:[ '',Validators.required],
    cliente_id:[ '',Validators.required],
  })



  constructor( private pedidosService: PedidosService,
              public clientesService: ClientesService,
              private detallePedidoService: DetallePedidoService,
              private router: Router,
              private activateRoute: ActivatedRoute,
              private fb: UntypedFormBuilder,
              public modalPedidoService: ModalPedidoService
          
            ) {
    this.data;
    this.data1;
    this.data2;
    this.almacenarID;


   }


  ngOnInit(): void {
    this.cargardetalle(this.activateRoute.snapshot.params.id )
    this.cargarPedido(this.activateRoute.snapshot.params.id )
    this.almacenarID= this.activateRoute.snapshot.params.id 


    this.clientesService.getClientes().subscribe( resp => {
      this.data2 = resp
      this.clientes = this.data2 
      return this.clientes
    })
  }


  cargardetalle(id: number){
    this.detallePedidoService.getDetallePedidoID(id).subscribe(
      resp => {
        this.data1 = resp
        console.log(this.data1, "que traigo para el detalle uwu")
        this.detalles = this.data1
      
        console.log(this.detalles, 'traigo traigo el detalle de la receta');
        return this.detalles
      }
    )
  }

  cargarPedido(id: number){
    this.pedidosService.getPedidoID(id).subscribe(
      (pedido:Pedido) => {
  
        const {fecha_pedido,destino,estado,cliente_id} = pedido;
        // console.log(rut, nombre,email,cargo_id)
        this.formC.
        setValue({fecha_pedido,destino,estado,cliente_id});
       this.pedidoSeleccioanda = pedido;
      }
    )
  }

  abrirModal(detalle: PedidoDetalle){
    this.modalPedidoService.abrirModal(detalle);
  }

  cerrandoModal($event){
    console.log($event)

    this.cargardetalle($event.pedido_id);
    this.ngOnInit();
    //Sweet Alert
    Swal.fire('Completado','El registro se ha modificado.', 'success');
  
    this.modalPedidoService.cerrarModal();
  }


  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }

  goBack() {
    this.router.navigate(['./dashboard/pedidos']);
    
  }


  eliminarDetalle(index, pedidoDetalle: PedidoDetalle){
    
    // let fecha = $filter('date')( new Date (pedidoDetalle.despacho.fecha_despacho),'dd/MM/yyyy');
    let datePipe = new DatePipe('en-US');
    let fecha = datePipe.transform(pedidoDetalle.despacho.fecha_despacho,'dd/MM/yyyy');

    Swal.fire({
      title: '¿Estás seguro?',
      text: `Estás a punto de eliminar el despacho N° ${index + 1} con fecha ${ fecha }. \n Se restablecerá el stock final del producto una vez se elimine este registro.`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'Cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.detallePedidoService.eliminarDetallePedido(pedidoDetalle).subscribe(
          resp => {
            if (resp.status == 0){ 
              this.ngOnInit();
              Swal.fire('Despacho Activado',
              `El Despacho: ${pedidoDetalle.pedido_id} fue activado correctamente.`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Despacho eliminado',
              `El despacho N° ${index + 1} con fecha ${ fecha } fue eliminado correctamente.`,
              'success'
              );
            }

          }        
        );
      }(err) => {
        console.log(err)
      }
    })
  }


  actualizarCabecera(  ){
    this.formSubmitted = true;  
      const idData = {
        id: this.pedidoSeleccioanda.id,
        ...this.formC.value,
      }
      this.pedidosService.actualizarPedido(idData)
      .subscribe(resp =>{
        console.log(resp)
        if(!this.actualizarCabecera){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Información','Se ha actualizado el registro', 'success');
          // return this.router.navigateByUrl('../usuarios');
          return this.goBack();
        }
      },(err) => 
      {
        console.log(err)
                if (err.error.fecha_pedido){
                  this.error = (err.error.fecha_pedido);
                  Swal.fire('Error', this.error.toString(), 'error');
                }else if (err.error.destino){
                  this.error = (err.error.destino);
                  Swal.fire('Error', this.error.toString(), 'error');
                }else if (err.error.estado){
                  this.error = (err.error.estado);
                  Swal.fire('Error', this.error.toString(), 'error');
                }else if (err.error.cliente_id){
                  this.error = (err.error.cliente_id);
                  Swal.fire('Error', this.error.toString(), 'error');
                }else if (err.error){
                  this.error = (err.error);
                  Swal.fire('Error', this.error.toString(), 'error');
                }
      }
       
      )
  }


}

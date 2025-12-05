import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';

import { Pedido } from 'src/app/models/pedido.model';

import { BusquedasService } from 'src/app/services/busquedas.service';
import { PedidosService } from 'src/app/services/pedidos.service';
import Swal from 'sweetalert2';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-pedidos',
  templateUrl: './pedidos.component.html',
  styles: [
  ]
})
export class PedidosComponent implements OnInit {

  data: Pedido[];
  public cargando: boolean =true;
  current_pedido: Pedido;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;


  constructor(private pedidosService: PedidosService,
              private busquedasService: BusquedasService) { this.data; }
    public totalPedidos: number= 0;
    public pedidos: Pedido[] = [];
    public PedidosTemp: Pedido[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.pedidosService.getPedidos().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.pedidos = this.data;
      this.PedidosTemp = this.data;
      this.totalPedidos = this.data.length;
      this.cargando = false;
      
      console.log(this.pedidos, 'traigo usuarios');
      console.log(this.totalPedidos,'traigo la cantidad')
        
    })
  }
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.pedidos = this.PedidosTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('pedidos', termino).subscribe( resp => 
        {
          this.pedidos = resp;
        }
        )
    }


  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }

  eliminarPedido( pedido: Pedido){
    let datePipe = new DatePipe('en-US');
    let fecha = datePipe.transform(pedido.fecha_pedido,'dd/MM/yyyy');

    Swal.fire({
      title: 'Estás seguro?',
      text: `Estas a punto de ${pedido.deleted_at ? 'activar' : 'eliminar' } el pedido: #${pedido.seguimiento}`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No, cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.pedidosService.eliminarPedido(pedido).subscribe(
          resp => {
            if (resp.status == 0){ 
              this.ngOnInit();
              Swal.fire('Error',
              `El pedido fue ${resp.message}`,
              'warning'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Confirmación',
              `El pedido con número #${pedido.seguimiento} fue eliminado correctamente.`,
              'warning'
              );
            }

          }        
        );
      }(err) => {
        console.log(err)
      }
    })
  }
}

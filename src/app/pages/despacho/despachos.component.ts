import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Despacho } from 'src/app/models/despacho.model';

import { BusquedasService } from 'src/app/services/busquedas.service';
import { DespachosService } from 'src/app/services/despachos.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-despachos',
  templateUrl: './despachos.component.html',
  styles: [
  ]
})
export class DespachosComponent implements OnInit {


  data: Despacho[];
  public cargando: boolean =true;
  current_despacho: Despacho;
  crud_operation = {is_new:false, is_visible: false}

  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;

  constructor(private despachosService: DespachosService,
              private busquedasService: BusquedasService) { this.data; }
    public totalDespachos : number= 0;
    public despachos:     Despacho[] = [];
    public DespachosTemp: Despacho[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.despachosService.getDespachos().subscribe( resp => {
      this.data = resp

      this.despachos = this.data;
      this.DespachosTemp = this.data;
      this.totalDespachos = this.data.length;
      this.cargando = false;
      

        
    })
  }
  
  eliminarDespacho( despacho: Despacho){
    
    let datePipe = new DatePipe('en-US');
    let fecha = datePipe.transform(despacho.fecha_despacho,'dd/MM/yyyy');
    Swal.fire({
      title: '¿Estás seguro?',
      text: `Estás a punto de ${despacho.deleted_at ? 'activar' : 'desactivar' } el despacho con fecha ${ fecha } y vehículo ${despacho.vehiculo.patente}`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'Cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.despachosService.eliminarDespacho(despacho).subscribe(
          resp => {
            if (resp.status == 0){ 
              this.ngOnInit();
              Swal.fire('Despacho Activado',
              `El despacho con ID ${despacho.vehiculo_id} y fecha ${fecha} fue activado correctamente.`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Despacho Desactivado',
              `El despacho con ID ${despacho.vehiculo_id} y fecha ${fecha} fue desactivado correctamente.`,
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

  
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.despachos = this.DespachosTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('despachos', termino).subscribe( resp => 
        {
          this.despachos = resp;
        }
      )
    }

  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }
}

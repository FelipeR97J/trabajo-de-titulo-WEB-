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
    
    // if(cargo.id === this.usuarioService.iduser){
    //   return Swal.fire('Error', 'No puedes eliminarte a ti mismo', 'error');
    // }
    Swal.fire({
      title: 'Estás seguro?',
      text: `Estas a punto de ${despacho.deleted_at ? 'activar' : 'desactivar' } al cliente: ${ despacho.fecha_despacho } - ${despacho.vehiculo_id}`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No, cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.despachosService.eliminarDespacho(despacho).subscribe(
          resp => {
            if (resp.status == 0){ 
              this.ngOnInit();
              Swal.fire('Cliente Activado',
              `El cliente: ${despacho.fecha_despacho}- ${despacho.vehiculo_id} fue activado correctamente`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Cliente Desactivado',
              `${despacho.fecha_despacho}- ${despacho.vehiculo_id} fue desactivado correctamente.`,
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

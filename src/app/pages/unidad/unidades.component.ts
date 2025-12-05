import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Unidad } from 'src/app/models/unidad.model';

import { BusquedasService } from 'src/app/services/busquedas.service';
import { UnidadService } from 'src/app/services/unidad.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-unidades',
  templateUrl: './unidades.component.html',
  styles: [
  ]
})
export class UnidadesComponent implements OnInit {

  data: Unidad[];
  public cargando: boolean =true;
  current_unidad: Unidad;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;


  constructor(private unidadService: UnidadService,
              private busquedasService: BusquedasService) { this.data; }
    public totalUnidades: number= 0;
    public unidades: Unidad[] = [];
    public UnidadesTemp: Unidad[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.unidadService.cargarUnidad().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.unidades = this.data;
      this.UnidadesTemp = this.data;
      this.totalUnidades = this.data.length;
      this.cargando = false;
      
      console.log(this.unidades, 'traigo usuarios');
      console.log(this.totalUnidades,'traigo la cantidad')
        
    })
  };

  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.unidades = this.UnidadesTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('unidades', termino).subscribe( resp => 
        {
          this.unidades = resp;
        }
        )
    };

 eliminarUnidad( unidad: Unidad){
    

      Swal.fire({
        title: '¿Estás seguro?',
        text: `Estás a punto de ${unidad.deleted_at ? 'activar' : 'desactivar' } a la unidad ${ unidad.nom_unidad }`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        cancelButtonText: 'Cancelar',
        confirmButtonText: 'Aceptar'
      }).then((result) => {
        if (result.isConfirmed) {
          this.unidadService.eliminarUnidad(unidad).subscribe(
            resp => {
              if (resp.status == 0){ 
                this.ngOnInit();
                Swal.fire('Unidad Activada',
                `La unidad ${unidad.nom_unidad} fue activada correctamente`,
                'success'
                );
                console.log(resp)
              }else{
                console.log(resp)
                this.ngOnInit();
                Swal.fire('Unidad Desactivada',
                `La unidad ${unidad.nom_unidad} fue desactivada correctamente.`,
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

  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }
}

import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Produccion } from 'src/app/models/produccion.model';

import { BusquedasService } from 'src/app/services/busquedas.service';
import { ProduccionService } from 'src/app/services/produccion.service';

import Swal from 'sweetalert2';
@Component({
  selector: 'app-producciones',
  templateUrl: './producciones.component.html',
  styles: [
  ]
})
export class ProduccionesComponent implements OnInit {

  data: Produccion[];
  public cargando: boolean =true;
  current_produccion: Produccion;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;


  constructor(private produccionService: ProduccionService,
              private busquedasService: BusquedasService) { this.data; }
    public totalProduccion : number= 0;
    public producciones:     Produccion[] = [];
    public ProduccionTemp: Produccion[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.produccionService.getProducciones().subscribe( resp => {
      this.data = resp

      this.producciones = this.data;
      this.ProduccionTemp = this.data;
      this.totalProduccion = this.data.length;
      this.cargando = false;
      

        
    })
  }
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.producciones = this.ProduccionTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('producciones', termino).subscribe( resp => 
        {
          this.producciones = resp;
        }
      )
    }

  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }
}

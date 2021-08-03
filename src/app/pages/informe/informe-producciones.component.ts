import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Produccion } from '../../models/produccion.model';
import { PageEvent } from '@angular/material/paginator';
import { ProduccionService } from '../../services/produccion.service';
import { BusquedasService } from '../../services/busquedas.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-informe-producciones',
  templateUrl: './informe-producciones.component.html',
  styles: [
  ]
})
export class InformeProduccionesComponent implements OnInit {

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

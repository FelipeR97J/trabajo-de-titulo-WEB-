import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import Swal from 'sweetalert2';
import { Insumo } from '../../models/insumo.model';
import { BusquedasService } from '../../services/busquedas.service';
import { InsumosService } from '../../services/insumos.service';

@Component({
  selector: 'app-informe-insumo',
  templateUrl: './informe-insumo.component.html',
  styles: [
  ]
})
export class InformeInsumoComponent implements OnInit {

  data: Insumo[];
  public cargando: boolean =true;
  current_insumo: Insumo;
  crud_operation = {is_new:false, is_visible: false}

  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;

  constructor(private insumosService: InsumosService,
              private busquedasService: BusquedasService) { this.data; }
    public totalInsumos: number= 0;
    public insumos: Insumo[] = [];
    public insumosTemp: Insumo[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.insumosService.getInsumos().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.insumos = this.data;
      this.insumosTemp = this.data;
      this.totalInsumos = this.data.length;
      this.cargando = false;
      
      console.log(this.insumos, 'traigo usuarios');
      console.log(this.totalInsumos,'traigo la cantidad')
        
    })
  }
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.insumos = this.insumosTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('insumos', termino).subscribe( resp => 
        {
          this.insumos = resp;
        }
        )
    }

  eliminarInsumo( insumo: Insumo){
  

    Swal.fire({
      title: 'Estás seguro?',
      text: `Estas a punto de ${insumo.deleted_at ? 'activar' : 'desactivar' } el insumo: ${ insumo.nombre }`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No, cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.insumosService.eliminarInsumo(insumo).subscribe(
          resp => {
            if (resp.status == 0){
              this.ngOnInit();
              Swal.fire('Cargo Activado',
              `El insumo: "${insumo.nombre}" fue activado correctamente`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Insumo borrado',
              `${insumo.nombre} fue desactivado correctamente.`,
              'warning'
              );
            }

          }        
        );
      }(err) => {console.log(err)}
    })
  };

  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }
}

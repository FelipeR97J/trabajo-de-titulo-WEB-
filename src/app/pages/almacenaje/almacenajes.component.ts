import { Component, OnInit } from '@angular/core';
import { Almacenaje } from 'src/app/models/almacenaje.model';
import { BusquedasService } from 'src/app/services/busquedas.service';
import { AlmacenajesService } from 'src/app/services/almacenajes.service';
import { PageEvent } from '@angular/material/paginator';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-almacenajes',
  templateUrl: './almacenajes.component.html',
  styles: [
  ]
})
export class AlmacenajesComponent implements OnInit {

  data: Almacenaje[];
  public cargando: boolean =true;
  current_almacenajes: Almacenaje;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;


  constructor(private almacenajesService: AlmacenajesService,
              private busquedasService: BusquedasService) { this.data; }
    public totalalmacenajes: number= 0;
    public almacenajes: Almacenaje[] = [];
    public almacenajesTemp: Almacenaje[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.almacenajesService.getAlmacenajes().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.almacenajes = this.data;
      this.almacenajesTemp = this.data;
      this.totalalmacenajes = this.data.length;
      this.cargando = false;
      
      console.log(this.almacenajes, 'traigo usuarios');
      console.log(this.totalalmacenajes,'traigo la cantidad')
        
    })
  }
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.almacenajes = this.almacenajesTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('almacenajes', termino).subscribe( resp => 
        {
          this.almacenajes = resp;
        }
        )
  }

  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }

  eliminarAlmacenaje( almacenaje: Almacenaje){
    

    Swal.fire({
      title: 'Estás seguro?',
      text: `Estas a punto de ${almacenaje.deleted_at ? 'activar' : 'desactivar' } el ${ almacenaje.nombre }`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No, cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.almacenajesService.eliminarAlmacenaje(almacenaje).subscribe(
          resp => {
            if (resp.status == 0){
              this.ngOnInit();
              Swal.fire('Almacenaje Activado',
              `El proveedor: ${almacenaje.nombre} fue activado correctamente`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Almacenaje Desactivado',
              `${almacenaje.nombre} fue desactivado correctamente.`,
              'warning'
              );
            }

          }        
        );
      }(err) => {console.log(err)}
    })
  };
}

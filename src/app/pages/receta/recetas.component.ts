import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Receta } from 'src/app/models/receta.model';
import { BusquedasService } from 'src/app/services/busquedas.service';
import { RecetaService } from 'src/app/services/receta.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-recetas',
  templateUrl: './recetas.component.html',
  styles: [
  ]
})
export class RecetasComponent implements OnInit {
  data: Receta[];
  public cargando: boolean =true;
  current_receta: Receta;
  crud_operation = {is_new:false, is_visible: false}

  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;

  constructor(private recetaService: RecetaService,
              private busquedasService: BusquedasService) { this.data; }
    public totalRecetas: number= 0;
    public recetas: Receta[] = [];
    public recetasTemp: Receta[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.recetaService.getRecetas().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.recetas = this.data;
      this.recetasTemp = this.data;
      this.totalRecetas = this.data.length;
      this.cargando = false;
      
      console.log(this.recetas, 'traigo usuarios');
      console.log(this.totalRecetas,'traigo la cantidad')
        
    })
  };

  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.recetas = this.recetasTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('recetas', termino).subscribe( resp => 
        {
          this.recetas = resp;
        }
      )
    };

  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }



  eliminarReceta( receta: Receta){
    

    Swal.fire({
      title: 'Estás seguro?',
      text: `Estas a punto de ${receta.deleted_at ? 'activar' : 'desactivar' } al : ${ receta.nombre }`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No, cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.recetaService.eliminarReceta(receta).subscribe(
          resp => {
            if (resp.status == 0){ 
              this.ngOnInit();
              Swal.fire('Receta Activada',
              `La receta: ${receta.nombre} fue activado correctamente`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Receta Desactivada',
              `${receta.nombre} fue desactivado correctamente.`,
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

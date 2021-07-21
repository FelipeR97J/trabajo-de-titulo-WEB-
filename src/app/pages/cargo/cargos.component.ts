import { Component, OnInit } from '@angular/core';
import { Cargo } from 'src/app/models/cargo.model';
import Swal from 'sweetalert2';
import { CargosService } from 'src/app/services/cargos.service';
import { BusquedasService } from 'src/app/services/busquedas.service';
import { MatPaginatorIntl, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-cargos',
  templateUrl: './cargos.component.html',
  styles: [
  ]
})
export class CargosComponent implements OnInit {
  data: Cargo[];
  public cargando: boolean =true;
  current_cargo: Cargo;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;

  constructor(private cargoService: CargosService,
            private paginator: MatPaginatorIntl,
            private busquedasService: BusquedasService) { 
              this.data;
              this.paginator.itemsPerPageLabel = "Registros por página";
            }

            public totalCargos: number= 0;
            public cargos: Cargo[] = [];
            public cargosTemp: Cargo[] = [];

  ngOnInit(): void {

    this.cargando = true;
    this.cargoService.getCargos().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.cargos = this.data;
      this.cargosTemp = this.data;
      this.totalCargos = this.data.length;
      this.cargando = false;
      
      console.log(this.cargos, 'traigo usuarios');
      console.log(this.totalCargos,'traigo la cantidad')
    })
  }
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.cargos = this.cargosTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('cargos', termino).subscribe( resp => 
      {
        this.cargos = resp;
      }
    )
  }


  eliminarCargo( cargo: Cargo){
    
    // if(cargo.id === this.usuarioService.iduser){
    //   return Swal.fire('Error', 'No puedes eliminarte a ti mismo', 'error');
    // }
    Swal.fire({
      title: 'Estás seguro?',
      text: `Estas a punto de ${cargo.deleted_at ? 'activar' : 'desactivar' } el cargo: ${ cargo.nom_cargo }`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No, cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.cargoService.eliminarCargo(cargo).subscribe(
          resp => {
            if (resp.status == 0){ 
              this.ngOnInit();
              Swal.fire('Cargo Activado',
              `El cargo: ${cargo.nom_cargo} fue activado correctamente`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Cargo Desactivado',
              `${cargo.nom_cargo} fue desactivado correctamente.`,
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

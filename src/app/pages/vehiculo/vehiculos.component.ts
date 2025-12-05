import { UpperCasePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';

import { Vehiculo } from 'src/app/models/vehiculo.model';

import { BusquedasService } from 'src/app/services/busquedas.service';
import { VehiculosService } from 'src/app/services/vehiculos.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-vehiculos',
  templateUrl: './vehiculos.component.html',
  styles: [
  ]
})
export class VehiculosComponent implements OnInit {

  data: Vehiculo[];
  public cargando: boolean =true;
  current_vehiculo: Vehiculo;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;


  constructor(private vehiculosService: VehiculosService,
              private busquedasService: BusquedasService) { this.data; }
    public totalVehiculos: number= 0;
    public vehiculos: Vehiculo[] = [];
    public VehiculosTemp: Vehiculo[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.vehiculosService.getVehiculos().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.vehiculos = this.data;
      this.VehiculosTemp = this.data;
      this.totalVehiculos = this.data.length;
      this.cargando = false;
      
      console.log(this.vehiculos, 'traigo usuarios');
      console.log(this.totalVehiculos,'traigo la cantidad')
        
    })
  };
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.vehiculos = this.VehiculosTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('vehiculos', termino).subscribe( resp => 
        {
          this.vehiculos = resp;
        }
        )
    };


  
    eliminarVehiculo( vehiculo: Vehiculo){
    

      Swal.fire({
        title: '¿Estás seguro?',
        text: `Estás a punto de ${vehiculo.deleted_at ? 'activar' : 'desactivar' } al vehículo ${ vehiculo.patente }`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        cancelButtonText: 'Cancelar',
        confirmButtonText: 'Aceptar'
      }).then((result) => {
        if (result.isConfirmed) {
          this.vehiculosService.eliminarVehiculo(vehiculo).subscribe(
            resp => {
              if (resp.status == 0){ 
                this.ngOnInit();
                Swal.fire('Vehículo Activado',
                `El vehículo ${vehiculo.patente} fue activado correctamente`,
                'success'
                );
                console.log(resp)
              }else{
                console.log(resp)
                this.ngOnInit();
                Swal.fire('Vehículo Desactivado',
                `El vehículo ${vehiculo.patente} fue desactivado correctamente.`,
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

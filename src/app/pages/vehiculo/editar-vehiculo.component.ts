import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PageEvent } from '@angular/material/paginator';
import { ActivatedRoute, Router } from '@angular/router';
import { Vehiculo } from 'src/app/models/vehiculo.model';
import { VehiculosService } from 'src/app/services/vehiculos.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-vehiculo',
  templateUrl: './editar-vehiculo.component.html',
  styles: [
  ]
})
export class EditarVehiculoComponent implements OnInit {
  public formSubmitted = false;

  public vehiculoSeleccionado: Vehiculo;


  public error;

  public editarVehiculo: FormGroup;

  constructor(
    public vehiculosService: VehiculosService,
    
    private activateRoute: ActivatedRoute,
    private fb:FormBuilder,
    private router: Router
  ) {  

   }

  ngOnInit(): void {

    console.log(this.activateRoute.snapshot.params.id, 'aca')

    this.cargarVehiculo(this.activateRoute.snapshot.params.id )
    
    this.editarVehiculo = this.fb.group({

      patente: ['', [Validators.required, ]],
      estado:  ['', Validators.required],
  
     
    },{    }
    
    );





  

    
  };

  cargarVehiculo(id: number){
    this.vehiculosService.getVehiculoID(id).subscribe(
      (vehiculo:Vehiculo) => {

        const {patente,estado} = vehiculo;
        // console.log(rut, nombre,email,cargo_id)
        this.editarVehiculo.
        setValue({patente,estado});
       this.vehiculoSeleccionado = vehiculo;
      }
    )
  }

  goBack() {
    this.router.navigate(['./dashboard/vehiculos']);
    
  }

  actualizarVehiculo(  ){
    this.formSubmitted = true;

    
      const idData = {

        id: this.vehiculoSeleccionado.id,

        ...this.editarVehiculo.value,

      }

      //this.editUserForm.value
      this.vehiculosService.actualizarVehiculo(idData)
      .subscribe(resp =>{
        console.log(resp)
        if(!this.actualizarVehiculo){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Información','Se ha actualizado el registro', 'success');
          // return this.router.navigateByUrl('../usuarios');
          return this.goBack();
        }
  
      },(err) => 
      {

        Swal.fire('Error',err.message, 'error');
      }
       
      )
    
    
 
  }

  


}

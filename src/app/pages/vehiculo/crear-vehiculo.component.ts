import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Vehiculo } from 'src/app/models/vehiculo.model';
import { VehiculosService } from 'src/app/services/vehiculos.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-vehiculo',
  templateUrl: './crear-vehiculo.component.html',
  styles: [
  ]
})
export class CrearVehiculoComponent implements OnInit {

  public formSubmitted = false;
  public error;
  data: Vehiculo[];

  form: UntypedFormGroup;
 




  constructor( private fb: UntypedFormBuilder,
               private vehiculoService: VehiculosService,
               private router: Router
              ) 
              {  this.data;  }

    
  public crearVehiculo = this.fb.group({
    patente: ['', [Validators.required, ]],
    estado:  ['', Validators.required],

  },{  });

  ngOnInit(): void { 
  };
  

    
  crearVehiculo1(){
    this.formSubmitted = true;
    console.log(this.crearVehiculo.value);
    if (this.crearVehiculo.invalid){
      return;
    }else{
        this.vehiculoService.CrearVehiculo(this.crearVehiculo.value)
        .subscribe( resp => {
          console.log('Vehiculo creado')
          console.log(resp)
          Swal.fire('Completado','Vehículo creado con éxito.', 'success');
          return this.goBack();
        }, (err) => {
          if (err.error.patente){
            this.error = (err.error.patente);
            Swal.fire('Error', this.error.toString(), 'error');
          }else if(err.error.estado){
            this.error = (err.error.estado);
            Swal.fire('Error', this.error.toString(), 'error');
          }
        }
      );
    }
  };

  goBack() {
    this.router.navigate(['./dashboard/vehiculos']);
    
  };

  campoNoValido(campo: string): boolean {
    if (
      this.crearVehiculo.get(campo).invalid && 
      this.formSubmitted ){
      return true;
    } else{
      return false;
    }
  };

}
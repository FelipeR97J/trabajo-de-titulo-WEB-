import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Unidad } from 'src/app/models/unidad.model';
import { UnidadService } from 'src/app/services/unidad.service';
import { VehiculosService } from 'src/app/services/vehiculos.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-unidad',
  templateUrl: './crear-unidad.component.html',
  styles: [
  ]
})
export class CrearUnidadComponent implements OnInit {

  public formSubmitted = false;
  public error;
  data: Unidad[];

  form: UntypedFormGroup;
 




  constructor( private fb: UntypedFormBuilder,
               private unidadService: UnidadService,
               private router: Router
              ) 
              {
  this.data; 

  }

    
  public crearUnidad = this.fb.group({
    nom_unidad:   ['', [Validators.required, ]],
    abreviatura:  ['',[Validators.required, ]],



  },{
   
    
  });
  ngOnInit(): void { 
  };
  

    
  crearUnidad1(){
    this.formSubmitted = true;
    if (this.crearUnidad.invalid){
      return;
    }else{
      this.unidadService.CrearUnidad(this.crearUnidad.value)
      .subscribe( resp => {
        console.log('Unidad de medida creada')
        console.log(resp)
        Swal.fire('Completado','Unidad de medida creada con éxito.', 'success');
        return this.goBack();
      }, (err) => {
        if (err.error.nom_unidad){
          this.error = (err.error.nom_unidad);
          Swal.fire('Error', this.error.toString(), 'error');
          }else if(err.error){
            this.error = (err.error);
            Swal.fire('Error', this.error.toString(), 'error');
          }
        }
      );
    }
  };

  goBack() {
    this.router.navigate(['./dashboard/unidad']);
  };

  campoNoValido(campo: string): boolean {
    if (
      this.crearUnidad.get(campo).invalid && 
      this.formSubmitted ){
      return true;
    } else{
      return false;

    }
  };

}
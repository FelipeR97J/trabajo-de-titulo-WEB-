import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AlmacenajesService } from 'src/app/services/almacenajes.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-almacenaje',
  templateUrl: './crear-almacenaje.component.html',
  styles: [
  ]
})
export class CrearAlmacenajeComponent implements OnInit {

  public formSubmitted = false;

  public error;

  public crearAlmacenaje: UntypedFormGroup;

  constructor(
    public almacenajesService: AlmacenajesService,

    private fb:UntypedFormBuilder,
    private router: Router
  ) {  

   }

  ngOnInit(): void {
    
    this.crearAlmacenaje = this.fb.group({

      nombre: [ '', Validators.required],
      capacidad: [ '',[Validators.required, ]],
      cantidad: [ '',[Validators.required, ]],

     
    },{    }
    
    );




  

    
  };

  crearAlmacenaje1(){
    this.formSubmitted = true;
    console.log(this.crearAlmacenaje.value);
    if (this.crearAlmacenaje.invalid){
      return;
    }else{

      this.almacenajesService.CrearAlmacenaje(this.crearAlmacenaje.value)
      .subscribe( resp => {
        console.log('Almacenaje creado')
        console.log(resp)
        Swal.fire('Completado','Almacenaje creado con éxito.', 'success');
        return this.goBack();
      }, (err) => {
        if (err.error){
          this.error = (err.error);
          Swal.fire('Error', this.error.toString(), 'error');
        }

        
      }

      );
    }
  }
  goBack() {
    this.router.navigate(['./dashboard/almacenaje']);
    
  }

  campoNoValido(campo: string): boolean {
    if (this.crearAlmacenaje.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;

    }
  }
  





}

import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ValidateRut } from 'src/app/core/validators/rut.validator';
import { Cliente } from 'src/app/models/cliente.model';
import { ClientesService } from 'src/app/services/clientes.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-cliente',
  templateUrl: './crear-cliente.component.html',
  styles: [
  ]
})
export class CrearClienteComponent implements OnInit {
/// RECUERDA ADVERTIR DE QUE EL CORREO ES INCORRECTO

public formSubmitted = false;
public error;
data: Cliente[];

form: UntypedFormGroup;


constructor( private fb: UntypedFormBuilder,
             private clientesService: ClientesService,
             private router: Router
            ) 
            {
this.data; 

  


}

  
public crearCliente = this.fb.group({
  rut_cliente: ['', [Validators.required, ValidateRut]],
  nombre: ['', Validators.required],
  apellido: ['', Validators.required],
  email: ['',[ Validators.required, Validators.email]],
  direccion: ['',[Validators.required]],
  telefono: ['',[Validators.required]],




},{
 
  
});
ngOnInit(): void {
 

  
};

cambioRut() {
  let rut = this.crearCliente.controls["rut_cliente"].value;
  let x_rut = rut.split('.').join('');
  x_rut = x_rut.split('-').join('');
  x_rut = x_rut.split(',').join('');
  x_rut = x_rut.split('/').join('');
  x_rut = x_rut.split('_').join('');
  x_rut = x_rut.split('—').join('');
  x_rut = [x_rut.slice(0, x_rut.length - 1), '-', x_rut.slice(x_rut.length - 1)].join('');
  this.crearCliente.controls["rut_cliente"].setValue(x_rut);
};



  
crearCliente1(){
  this.formSubmitted = true;
  console.log(this.crearCliente.value);

  if (this.crearCliente.invalid){

    return;
  }else{

    this.clientesService.CrearCliente(this.crearCliente.value)
    .subscribe( resp => {
      console.log('Cliente creado')
      console.log(resp)
      Swal.fire('Completado','Cliente creado con éxito.', 'success');
      return this.goBack();
    }, (err) => {
      if (err.error.rut_cliente){
        this.error = (err.error.rurut_clientet);
        Swal.fire('Error', this.error.toString(), 'error');
      }else if(err.error.nombre){
        this.error = (err.error.nombre);
        Swal.fire('Error', this.error.toString(), 'error');
      }else if(err.error.telefono){
        this.error = (err.error.telefono);
        Swal.fire('Error', this.error.toString(), 'error');
      }

      
    }

    );
  }
};

goBack() {
  this.router.navigate(['./dashboard/cliente']);
  
};

campoNoValido(campo: string): boolean {
  if (
    this.crearCliente.get(campo).invalid && 
    this.formSubmitted  ){
    return true;
  } else{
    return false;

  }
};

emailValido(campo: string): boolean {
  if (
  this.crearCliente.get(campo).invalid && 
  this.formSubmitted && 
  this.crearCliente.get(campo).errors.email){
    return true;
  } else{
    return false;

  }
};




}
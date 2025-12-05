import { Component } from '@angular/core';
import { UntypedFormBuilder, Validators,UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from 'src/app/services/usuario.service';

import { ValidateRut } from './../../core/validators/rut.validator';

import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: [ './login.component.css' ]
})
export class LoginComponent{


  public formSubmitted = false;
  form: UntypedFormGroup;


  public loginForm = this.fb.group({

    // email: [localStorage.getItem('email') ||'',[Validators.required, Validators.email]],
    rut:[localStorage.getItem('rut') || '', [Validators.required,ValidateRut]],
    password: [localStorage.getItem('password') ||'', Validators.required],
    remember:[false]

  });


  constructor( private router: Router,
              private fb: UntypedFormBuilder,
              private usuarioService: UsuarioService) { }


  login() {
    this.usuarioService.login( this.loginForm.value).subscribe(resp =>{
      console.log(resp)

      if(resp.status == 1){
        localStorage.setItem('user', JSON.stringify(resp.user) );
        //para utilizar los datos del usuario, en algun lugar es requerido utilizar las  siguientes sentencias de abajo
        /////desde aca
        let user = JSON.parse(localStorage.getItem('user')) 
        console.log(user.email)
        //hasta aca
        if (this.loginForm.get('remember').value){
          localStorage.setItem('rut', this.loginForm.get('rut').value);
        }else {
          localStorage.removeItem('rut');
        }
        this.router.navigateByUrl('/');
      }else {
        console.log(resp)
        console.log(resp.message);
        
          Swal.fire('Error',resp.message, 'error');
      }
      
    }, (err) => console.warn(err.error.msg)
    );
    //console.log(this.loginForm.value)
    //this.router.navigateByUrl('/');
  }

  cambioRut() {
    let rut = this.loginForm.controls["rut"].value;
    let x_rut = rut.split('.').join('');
    x_rut = x_rut.split('-').join('');
    x_rut = x_rut.split(',').join('');
    x_rut = x_rut.split('/').join('');
    x_rut = x_rut.split('_').join('');
    x_rut = x_rut.split('—').join('');
    x_rut = [x_rut.slice(0, x_rut.length - 1), '-', x_rut.slice(x_rut.length - 1)].join('');
    this.loginForm.controls["rut"].setValue(x_rut);
}

  campoNoValido(campo: string): boolean {
    if (this.loginForm.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;

    }
  }


}

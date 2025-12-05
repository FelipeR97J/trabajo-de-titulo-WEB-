import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { switchAll } from 'rxjs/operators';
import { Usuario } from 'src/app/models/usuario.model';
import { UsuarioService } from 'src/app/services/usuario.service';
import { Cargo } from 'src/app/models/cargo.model';
import { Router } from '@angular/router';

import Swal from 'sweetalert2';
import { formatDate } from '@angular/common';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styles: [
  ]
})
export class PerfilComponent implements OnInit {
  public error;
  public perfilForm: UntypedFormGroup;
  data: Usuario[];
  data1: Cargo[];
  public usuario: Usuario;
  public formSubmitted = false;
  fecha = new Date()
  fechaformada = ''
  constructor(private fb:UntypedFormBuilder,
              private usuarioService:UsuarioService,
              private router: Router        
              ) { 
  this.data;
  this.data1;
  this.fechaformada = formatDate(this.fecha, 'yyyy-MM-dd','en-US');
  }
  public cargos: Cargo[] = [];

  ngOnInit(): void {
    let user = JSON.parse(localStorage.getItem('user')) 
    
    this.perfilForm = this.fb.group({
      rut: [user.rut || '', Validators.required],
      nombre: [user.nombre || '', Validators.required],
      apellido: [user.apellido || '', Validators.required],
      email: [user.email || '',[Validators.required, Validators.email]],
      cargo_id:[user.cargo_id || '',Validators.required],
      fecha_nacimiento:[user.fecha_nacimiento || '',Validators.required],
      direccion:[user.direccion || '',Validators.required],
      sexo:[[user.sexo] ||'',Validators.required],
      password: ['', Validators.required],
      remember_token: ['',Validators.required],
     
    },{
      validators: this.passwordsIguales('password','remember_token')
    }
    
    );

    this.usuarioService.cargarCargos().subscribe( resp => {
      this.data1 = resp
      this.cargos = this.data1
      return this.cargos
    })
      

    

  }

  actualizarPerfil(){
    this.formSubmitted = true;
    this.usuarioService.ActualizarPerfil(this.perfilForm.value)
    .subscribe(resp =>{
      if(!this.actualizarPerfil){
        Swal.fire('Error','Upps!, algo salio mal', 'error');
      }{
        Swal.fire('Información','Para no tener inconvenientes, será expulsado de la aplicación, favor de reingresar.', 'info');

        localStorage.clear();
        return this.router.navigateByUrl('/login');
       
        
      }
      // console.log(resp);
      //Hasta que no sepa como actualizar el localstorage, 
      //Expulsare al usuario
      // localStorage.clear();
      // this.router.navigateByUrl('/login');
      
    },(err) =>       {
      if (err.error.patente){
        this.error = (err.error.rut);
        Swal.fire('Error', this.error.toString(), 'error');
      }else if(err.error.nombre){
        this.error = (err.error.nombre);
        Swal.fire('Error', this.error.toString(), 'error');
      }else if(err.error.email){
        this.error = (err.error.email);
        Swal.fire('Error', this.error.toString(), 'error');
      }else if(err.error.password){
        this.error = (err.error.password);
        Swal.fire('Error', this.error.toString(), 'error');
      }else if(err.error.sexo){
        this.error = (err.error.sexo);
        Swal.fire('Error', this.error.toString(), 'error');
      }else if(err.error.cargo_id){
        this.error = (err.error.cargo_id);
        Swal.fire('Error', this.error.toString(), 'error');
      }else if(err.error.apellido){
        this.error = (err.error.apellido);
        Swal.fire('Error', this.error.toString(), 'error');
      }else if(err.error.fecha_nacimiento){
        this.error = (err.error.fecha_nacimiento);
        Swal.fire('Error', this.error.toString(), 'error');
      }
      
    }
     
    
     
    )
  }
  campoNoValido(campo: string): boolean {
    if (this.perfilForm.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;

    }
  }

  contrasenasNoValidas(){
    const pass1 = this.perfilForm.get('password').value;
    const pass2 = this.perfilForm.get('remember_token').value;    

    if(pass1 == pass2){
      return false;
    }else{
      return true
    }
  }

  passwordsIguales(pass1Name: string, pass2Name: string){
    return (formGroup:UntypedFormGroup)=>{
      const pass1Control = formGroup.get(pass1Name);
      const pass2Control = formGroup.get(pass2Name);

      if (pass1Control.value === pass2Control.value){
        pass2Control.setErrors(null)
      }else{
        pass2Control.setErrors({noEsIgual:true})
      }
    }
  }
   
  emailValido(campo: string): boolean {
    if (
    this.perfilForm.get(campo).invalid && 
    this.formSubmitted && 
    this.perfilForm.get(campo).errors.email){
      return true;
    } else{
      return false;

    }
  };

  fechaNoValida(campo: string) : boolean {
    let fecha = this.perfilForm.controls["fecha_nacimiento"].value
    let fecha2 = this.fechaformada

    if ( fecha > fecha2 ) {
      return true
    }else{
      return false
    }
  }

}






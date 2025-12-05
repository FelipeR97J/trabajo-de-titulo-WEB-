
import { Component } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { UsuarioService } from '../../services/usuario.service';

import Swal from 'sweetalert2';
import { Cargo } from '../../models/cargo.model';
import { Usuario } from '../../models/usuario.model';

import { Router, RouterLink } from '@angular/router';
import { ValidateRut } from './../../core/validators/rut.validator';
import { formatDate } from '@angular/common';

@Component({
  selector: 'app-crear-usuario',
  templateUrl: './crear-usuario.component.html',
  styles: [
  ]
})
export class CrearUsuarioComponent   {
/// RECUERDA ADVERTIR DE QUE EL CORREO ES INCORRECTO

  public formSubmitted = false;
  public error;
  data: Usuario[];
  data1: Cargo[];
  form: UntypedFormGroup;
  public cargos: Cargo[] = [];

  
  fecha = new Date()
  fechaformada = ''


  constructor( private fb: UntypedFormBuilder,
               private usuarioService: UsuarioService,
               private router: Router 
              ) 
              {
  this.data; 
  this.data1;
  this.fechaformada = formatDate(this.fecha,'yyyy-MM-dd','en-US');
  }

    
  public registerForm = this.fb.group({
    rut: ['', [Validators.required, ValidateRut]],
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    email: ['',[ Validators.required, Validators.email]],
    direccion: ['',[Validators.required]],
    sexo:['',Validators.required],
    fecha_nacimiento:['', [Validators.required]],
    password: ['', Validators.required],
    remember_token: ['',Validators.required],
    cargo_id:['',Validators.required],



  },{
    validators: this.passwordsIguales('password','remember_token'),
    
  });
  ngOnInit(): void {
   
    this.usuarioService.cargarCargos().subscribe( resp => {
      this.data1    = resp
      this.cargos   = this.data1
      return this.cargos
    })
    
  };
  
  cambioRut() {
    let rut = this.registerForm.controls["rut"].value;
    let x_rut = rut.split('.').join('');
    x_rut = x_rut.split('-').join('');
    x_rut = x_rut.split(',').join('');
    x_rut = x_rut.split('/').join('');
    x_rut = x_rut.split('_').join('');
    x_rut = x_rut.split('—').join('');
    x_rut = [x_rut.slice(0, x_rut.length - 1), '-', x_rut.slice(x_rut.length - 1)].join('');
    this.registerForm.controls["rut"].setValue(x_rut);
  };

  fechaNoValida(campo: string) : boolean {
    let fecha = this.registerForm.controls["fecha_nacimiento"].value
    let fecha2 = this.fechaformada

    if ( fecha > fecha2 ) {
      return true
    }else{
      return false
    }
  }

    
  crearUsuario(){
    this.formSubmitted = true;
    if (this.registerForm.invalid){
      return;
    }else{

      this.usuarioService.crearUsuario(this.registerForm.value)
      .subscribe( resp => {
        Swal.fire('Aviso','Usuario creado con exito.', 'success');
        return this.goBack();
      }, (err) => {
          if (err.error.rut){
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
      );
    }
  };

  goBack() {
    this.router.navigate(['./dashboard/usuarios']);
    
  };

  campoNoValido(campo: string): boolean {
    if (
      this.registerForm.get(campo).invalid && 
      this.formSubmitted && (this.fechaNoValida) ){
      return true;
    } else{
      return false;

    }
  };

  emailValido(campo: string): boolean {
    if (
    this.registerForm.get(campo).invalid && 
    this.formSubmitted && 
    this.registerForm.get(campo).errors.email){
      return true;
    } else{
      return false;

    }
  };


  contrasenasNoValidas(){
    const pass1 = this.registerForm.get('password').value;
    const pass2 = this.registerForm.get('remember_token').value;    

    if(pass1 == pass2){
      return false;
    }else{
      return true
    }
  };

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
  };


}
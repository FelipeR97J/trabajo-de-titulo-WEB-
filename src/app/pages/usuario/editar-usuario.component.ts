import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

import { Usuario } from 'src/app/models/usuario.model';
import { UsuarioService } from 'src/app/services/usuario.service';
import { Cargo } from 'src/app/models/cargo.model';
import { ActivatedRoute, Router } from '@angular/router';

import Swal from 'sweetalert2';
import { formatDate } from '@angular/common';
@Component({
  selector: 'app-editar-usuario',
  templateUrl: './editar-usuario.component.html',
  styles: [
  ]
})
export class EditarUsuarioComponent implements OnInit {

  data1: Cargo[];
  public editUserForm: UntypedFormGroup;
  data: Usuario[];
  public usuario: Usuario;
  public formSubmitted = false;
  // password: string;
  public error;
  fecha = new Date()
  fechaformada = ''

  public usuarioSeleccionado: Usuario;

  constructor(private fb:UntypedFormBuilder,
              private usuarioService:UsuarioService,
              private router: Router,
              private activateRoute: ActivatedRoute

              ) { 
        
            this.data;
            this.data1;
            // this.password;
            this.fechaformada = formatDate(this.fecha,'yyyy-MM-dd','en-US');
            
            console.log(this.fechaformada)
  }
  public cargos: Cargo[] = [];

  ngOnInit(): void {
     
    // this.activateRoute.params
    // .subscribe( ({id}) =>this.cargarUsuario(id));
    console.log(this.activateRoute.snapshot.params.id, 'aca')
    // this.activateRoute.snapshot.params.id 
    this.cargarUsuario(this.activateRoute.snapshot.params.id )

    this.editUserForm = this.fb.group({
      rut: ['', Validators.required],
      nombre: [ '', Validators.required],
      apellido: ['', Validators.required],
      email: [ '',[Validators.required, Validators.email]],
      cargo_id:[ '',Validators.required],
      fecha_nacimiento:[ '',Validators.required],
      direccion:['',Validators.required],
      sexo:['',Validators.required],
      password: ['',Validators.required ],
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

  cargarUsuario(id: number){
    this.usuarioService.obtenerUsuarioPorId(id).subscribe(
      (usuario:Usuario) => {

        const {rut,nombre,apellido,email,cargo_id,fecha_nacimiento,
                direccion,sexo,password} = usuario;
        // console.log(rut, nombre,email,cargo_id)
        this.editUserForm.
        setValue({rut, nombre,apellido,email,cargo_id,fecha_nacimiento,
                  direccion,sexo,password:null,remember_token:null});
       this.usuarioSeleccionado = usuario;
      }
    )
  }


  
  actualizarUsuario(  ){
    this.formSubmitted = true;
      const idData = {
        id: this.usuarioSeleccionado.id,
        ...this.editUserForm.value,
      }
      this.usuarioService.actualizarUsuario(idData)
      .subscribe(resp =>{
        console.log(resp)
        if(!this.actualizarUsuario){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Información','Se ha actualizado el registro', 'success');
          // return this.router.navigateByUrl('../usuarios');
          return this.goBack();
        }
      },(err) => 
      {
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
       
      )
    
    
 
  }
  cambioRut() {
    let rut = this.editUserForm.controls["rut"].value;
    let x_rut = rut.split('.').join('');
    x_rut = x_rut.split('-').join('');
    x_rut = x_rut.split(',').join('');
    x_rut = x_rut.split('/').join('');
    x_rut = x_rut.split('_').join('');
    x_rut = x_rut.split('—').join('');
    x_rut = [x_rut.slice(0, x_rut.length - 1), '-', x_rut.slice(x_rut.length - 1)].join('');
    this.editUserForm.controls["rut"].setValue(x_rut);
  };

  campoNoValido(campo: string): boolean {
    if (this.editUserForm.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;

    }
  }


  goBack() {
    this.router.navigate(['./dashboard/usuarios']);
    
  }

  contrasenasNoValidas(){
    const pass1 = this.editUserForm.get('password').value;
    const pass2 = this.editUserForm.get('remember_token').value;    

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
    this.editUserForm.get(campo).invalid && 
    this.formSubmitted && 
    this.editUserForm.get(campo).errors.email){
      return true;
    } else{
      return false;

    }
  };


  

}


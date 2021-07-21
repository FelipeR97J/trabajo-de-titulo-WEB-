import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UsuarioService } from '../../services/usuario.service';

import Swal from 'sweetalert2';
import { Cargo } from 'src/app/models/cargo.model';
import { Usuario } from 'src/app/models/usuario.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: [ './register.component.css' ]
})
export class RegisterComponent   {

  public formSubmitted = false;
  public errorCorreo;
  data: Usuario[];
  cargo: Cargo[];
  public cargos: Cargo[] = [];

  constructor( private fb: FormBuilder,
    private usuarioService: UsuarioService
    ) 
    {
       this.data; 
    }

    
  public registerForm = this.fb.group({
    rut: ['', Validators.required],
    name: ['', Validators.required],
    email: ['',[Validators.required, Validators.email]],
    direccion: ['',[Validators.required]],
    sexo:['',Validators.required],
    fecha_nacimiento:['', Validators.required],
    password: ['', Validators.required],
    remember_token: ['',Validators.required],
    cargo_id:['',Validators.required],



  },{
    validators: this.passwordsIguales('password','remember_token')
  });
  ngOnInit(): void {
   
      this.usuarioService.cargarCargos().subscribe( resp => {
        this.data = resp
        // console.log(this.data)
        // this.cargo = this.data
        
        // console.log(this.cargos, 'traigo cargos');
        return this.data
      })
    
  }
  
    
  crearUsuario(){
    this.formSubmitted = true;
    console.log(this.registerForm.value);

    if (this.registerForm.invalid){

      return;
    }else{

      this.usuarioService.crearUsuario(this.registerForm.value)
      .subscribe( resp => {
        console.log('usuario creado')
        console.log(resp)
        Swal.fire('Aviso','Usuario creado', 'success');
      }, (err) => {
        
        this.errorCorreo = (err.error);
        console.log(this.errorCorreo)
        Swal.fire('Error', this.errorCorreo, 'error');
        console.warn(err.error.error)

      }

      // (err) => console.warn(err.error.msg)
      );
    }
  }

  campoNoValido(campo: string): boolean {
    if (this.registerForm.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;

    }
  }

  contrasenasNoValidas(){
    const pass1 = this.registerForm.get('password').value;
    const pass2 = this.registerForm.get('remember_token').value;    

    if(pass1 == pass2){
      return false;
    }else{
      return true
    }
  }

  passwordsIguales(pass1Name: string, pass2Name: string){
    return (formGroup:FormGroup)=>{
      const pass1Control = formGroup.get(pass1Name);
      const pass2Control = formGroup.get(pass2Name);

      if (pass1Control.value === pass2Control.value){
        pass2Control.setErrors(null)
      }else{
        pass2Control.setErrors({noEsIgual:true})
      }
    }
  }


  


  // aceptaTerminos(){
  //   return !this.registerForm.get('terminos').value && this.formSubmitted;
  // }
}
// $usuario->name            = $request ->name;
// $usuario->email           = $request ->email;
// $usuario->password        = Hash::make($request->password);
// $usuario->remember_token  = Hash::make( $request ->remember_token);
// $usuario->created_at      = Carbon::now();
// $usuario->cargos_id       = $request ->cargos_id;
// $usuario->save();
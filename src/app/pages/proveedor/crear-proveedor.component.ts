import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ValidateRut } from 'src/app/core/validators/rut.validator';
import { Proveedor } from 'src/app/models/proveedor.model';
import { ProveedoresService } from 'src/app/services/proveedores.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-proveedor',
  templateUrl: './crear-proveedor.component.html',
  styles: [
  ]
})
export class CrearProveedorComponent implements OnInit {
  public formSubmitted = false;
  public error;

  form: UntypedFormGroup;

  constructor( private fb: UntypedFormBuilder,
               private proveedorService: ProveedoresService,
               private router: Router
              ) 
              {

  }

    
  public proveedorForm = this.fb.group({
    rut_proveedor: ['', [Validators.required, ValidateRut]],
    nombre: ['', Validators.required],
    email: ['',[Validators.required,Validators.email]],
    direccion: ['',[Validators.required]],
    nombre_contacto:['',Validators.required],
    telefono:['',Validators.required],


  },{  });
  ngOnInit(): void {}



  cambioRut() {
    let rut = this.proveedorForm.controls["rut_proveedor"].value;
    let x_rut = rut.split('.').join('');
    x_rut = x_rut.split('-').join('');
    x_rut = x_rut.split(',').join('');
    x_rut = x_rut.split('/').join('');
    x_rut = x_rut.split('_').join('');
    x_rut = x_rut.split('—').join('');
    x_rut = [x_rut.slice(0, x_rut.length - 1), '-', x_rut.slice(x_rut.length - 1)].join('');
    this.proveedorForm.controls["rut_proveedor"].setValue(x_rut);
  }
    
  crearProveedor(){
    this.formSubmitted = true;
    console.log(this.proveedorForm.value);
    if (this.proveedorForm.invalid){
      return;
    }else{

      this.proveedorService.CrearProveedor(this.proveedorForm.value)
      .subscribe( resp => {
        console.log('Proveedor creado')
        console.log(resp)
        Swal.fire('Aviso','Proveedor creado con éxito.', 'success');
        return this.goBack();
      }, (err) => {
        if (err.error.rut_proveedor){
          this.error = (err.error.rut_proveedor);
          Swal.fire('Error', this.error.toString(), 'error');
        }else if(err.error.nombre){
          this.error = (err.error.nombre);
          Swal.fire('Error', this.error.toString(), 'error');
        }else if(err.error.direccion){
          this.error = (err.error.direccion);
          Swal.fire('Error', this.error.toString(), 'error');
        }else if(err.error.telefono){
          this.error = (err.error.telefono);
          Swal.fire('Error', this.error.toString(), 'error');
        }else if(err.error.nombre_contacto){
          this.error = (err.error.nombre_contacto);
          Swal.fire('Error', this.error.toString(), 'error');
        }else if(err.error.email){
          this.error = (err.error.email);
          Swal.fire('Error', this.error.toString(), 'error');
        }
        

        
      }

      );
    }
  }

  goBack() {
    this.router.navigate(['./dashboard/proveedor']);
  }
  campoNoValido(campo: string): boolean {
    if (this.proveedorForm.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;
    }
  }

  emailValido(campo: string): boolean {
    if (this.proveedorForm.get(campo).invalid && this.formSubmitted && this.proveedorForm.get(campo).errors.email){
      return true;
    } else{
      return false;
    }
  }





}
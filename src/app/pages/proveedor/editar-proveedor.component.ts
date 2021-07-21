import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ValidateRut } from 'src/app/core/validators/rut.validator';
import { Proveedor } from 'src/app/models/proveedor.model';
import { ProveedoresService } from 'src/app/services/proveedores.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-proveedor',
  templateUrl: './editar-proveedor.component.html',
  styles: [
  ]
})
export class EditarProveedorComponent implements OnInit {

  public formSubmitted = false;
  public error;
    
  public editProveedorForm: FormGroup;
  public proveedorSeleccionado: Proveedor;

  

  constructor( private fb: FormBuilder,
               private proveedorService: ProveedoresService,
               private router: Router,
               private activateRoute: ActivatedRoute
              ) 
              {  }

    
  // public proveedorForm = this.fb.group({
  //   rut_proveedor: ['', [Validators.required, ValidateRut]],
  //   nombre: ['', Validators.required],
  //   email: ['',[Validators.required,Validators.email]],
  //   direccion: ['',[Validators.required]],
  //   nombre_contacto:['',Validators.required],
  //   telefono:['',Validators.required],


  // },{  });

  ngOnInit(): void {
    this.cargarProveedor(this.activateRoute.snapshot.params.id)
    this.editProveedorForm = this.fb.group({
      rut_proveedor: ['', [Validators.required, ValidateRut]],
      nombre: ['', Validators.required],
      email: ['',[Validators.required,Validators.email]],
      direccion: ['',[Validators.required]],
      nombre_contacto:['',Validators.required],
      telefono:['',Validators.required],
    })

  }

  cargarProveedor(id: number){
    this.proveedorService.getProveedorID(id).subscribe(
      (proveedor:Proveedor) => {
        const {rut_proveedor,nombre,email,direccion,nombre_contacto,telefono} = proveedor;
        this.editProveedorForm.
        setValue({rut_proveedor,nombre,email,direccion,nombre_contacto,telefono});
       this.proveedorSeleccionado = proveedor;
      }
    )
  }



  cambioRut() {
    let rut = this.editProveedorForm.controls["rut_proveedor"].value;
    let x_rut = rut.split('.').join('');
    x_rut = x_rut.split('-').join('');
    x_rut = x_rut.split(',').join('');
    x_rut = x_rut.split('/').join('');
    x_rut = x_rut.split('_').join('');
    x_rut = x_rut.split('—').join('');
    x_rut = [x_rut.slice(0, x_rut.length - 1), '-', x_rut.slice(x_rut.length - 1)].join('');
    this.editProveedorForm.controls["rut_proveedor"].setValue(x_rut);
  }
    
  editarProveedor(  ){
    this.formSubmitted = true;

      const idData = {
        id: this.proveedorSeleccionado.id,
            ...this.editProveedorForm.value,
      };

      this.proveedorService.actualizarProveedor(idData)
      .subscribe(resp =>{
        if(!this.editarProveedor){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Información','Se ha actualizado el registro', 'success');
          return this.goBack();
        };
  
      },(err) => {
        console.log(err)
        if (err.error.nombre){
          this.error = (err.error.nombre);
          Swal.fire('Error', this.error.toString(), 'error');
        } 
        else if (err.error.email){
          this.error = (err.error.email);
          Swal.fire('Error', this.error.toString(), 'error');
        }
        else if (err.error.nombre_contacto){
          this.error = (err.error.nombre_contacto);
          Swal.fire('Error', this.error.toString(), 'error');
        }
        else if (err.error.telefono){
          this.error = (err.error.telefono);
          Swal.fire('Error', this.error.toString(), 'error');
        }
        else if (err.error.direccion){
          this.error = (err.error.direccion);
          Swal.fire('Error', this.error.toString(), 'error');
        }
        else if (err.error){
          this.error = (err.error);
          Swal.fire('Error', this.error.toString(), 'error');
        }
        
        // console.warn(err.nom_cargo,'que cae');
        // Swal.fire('Error',err.messages, 'error');
      }
    )
  };

  goBack() {
    this.router.navigate(['./dashboard/proveedor']);
    
  };

  campoNoValido(campo: string): boolean {
    if (this.editProveedorForm.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;

    }
  };

  emailValido(campo: string): boolean {
    if (this.editProveedorForm.get(campo).invalid && this.formSubmitted && this.editProveedorForm.get(campo).errors.email){
      return true;
    } else{
      return false;

    }
  };
}

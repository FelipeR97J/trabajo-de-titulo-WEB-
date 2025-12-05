import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ValidateRut } from 'src/app/core/validators/rut.validator';
import { Cliente } from 'src/app/models/cliente.model';
import { ClientesService } from 'src/app/services/clientes.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-cliente',
  templateUrl: './editar-cliente.component.html',
  styles: [
  ]
})
export class EditarClienteComponent implements OnInit {

  public formSubmitted = false;
  public error;
  data: Cliente[];

  public editClienterForm: UntypedFormGroup;
  public clienteSeleccionado: Cliente;


  
  form: UntypedFormGroup;
  constructor(private fb: UntypedFormBuilder,
    private clientesService: ClientesService,
    private router: Router,
    private activateRoute: ActivatedRoute
   ) 
   {
this.data; 
   }

  ngOnInit(): void {

    
    this.cargarCliente(this.activateRoute.snapshot.params.id )
      this.editClienterForm = this.fb.group({
        rut_cliente: ['', [Validators.required, ValidateRut]],
        nombre: ['', Validators.required],
        apellido: ['', Validators.required],
        email: ['',[ Validators.required, Validators.email]],
        direccion: ['',[Validators.required]],
        telefono: ['',[Validators.required]],
      },
      {  }
    );
  }

  cargarCliente(id: number){
    this.clientesService.getClienteID(id).subscribe(
      (cliente:Cliente) => {
        const {rut_cliente,nombre,apellido,email,direccion,telefono} = cliente;
        this.editClienterForm.
        setValue({rut_cliente,nombre,apellido,email,direccion,telefono});
       this.clienteSeleccionado = cliente;
      },
      (err)=>{
        if (err.status === 404){
          return this.goBack();
        }
      }
    )
  }

  actualizarCliente(  ){
    this.formSubmitted = true;

      const idData = {
        id: this.clienteSeleccionado.id,
            ...this.editClienterForm.value,
      };

      this.clientesService.actualizarCliente(idData)
      .subscribe(resp =>{
        if(!this.actualizarCliente){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Completado','Se ha actualizado el registro.', 'success');
          return this.goBack();
        };
  
      },(err) => {
        if (err.error){
          this.error = (err.error);
          Swal.fire('Error', this.error.toString(), 'error');
        } 
        // console.warn(err.nom_cargo,'que cae');
        // Swal.fire('Error',err.messages, 'error');
      }
    )
  };



  goBack() {
    this.router.navigate(['./dashboard/cliente']);
    
  };
  
  campoNoValido(campo: string): boolean {
    if (
      this.editClienterForm.get(campo).invalid && 
      this.formSubmitted  ){
      return true;
    } else{
      return false;
  
    }
  };
  
  emailValido(campo: string): boolean {
    if (
    this.editClienterForm.get(campo).invalid && 
    this.formSubmitted && 
    this.editClienterForm.get(campo).errors.email){
      return true;
    } else{
      return false;
  
    }
  };

  cambioRut() {
    let rut = this.editClienterForm.controls["rut_cliente"].value;
    let x_rut = rut.split('.').join('');
    x_rut = x_rut.split('-').join('');
    x_rut = x_rut.split(',').join('');
    x_rut = x_rut.split('/').join('');
    x_rut = x_rut.split('_').join('');
    x_rut = x_rut.split('—').join('');
    x_rut = [x_rut.slice(0, x_rut.length - 1), '-', x_rut.slice(x_rut.length - 1)].join('');
    this.editClienterForm.controls["rut_cliente"].setValue(x_rut);
  };
  
}

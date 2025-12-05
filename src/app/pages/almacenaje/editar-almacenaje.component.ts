import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Almacenaje } from 'src/app/models/almacenaje.model';
import { AlmacenajesService } from 'src/app/services/almacenajes.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-almacenaje',
  templateUrl: './editar-almacenaje.component.html',
  styles: [
  ]
})
export class EditarAlmacenajeComponent implements OnInit {


  public formSubmitted = false;

  public almacenajeSeleccionado: Almacenaje;

  public editarAlmacenaje: UntypedFormGroup;

  constructor(
    private almacenajeService: AlmacenajesService,
    private activateRoute: ActivatedRoute,
    private fb:UntypedFormBuilder,
    private router: Router,
  ) { }

  ngOnInit(): void {
    console.log(this.activateRoute.snapshot.params.id, 'aca')

    this.cargarAlmacenaje(this.activateRoute.snapshot.params.id )
    this.editarAlmacenaje = this.fb.group({

      nombre: [ '', Validators.required],
      capacidad: [ '',[Validators.required, ]],
      cantidad: [ '',[Validators.required, ]],

     
    },{    }
    
    );

  }

  cargarAlmacenaje(id: number){
    this.almacenajeService.getAlmacenajeID(id).subscribe(
      (almacenaje:Almacenaje) => {

        const {nombre,capacidad,cantidad} = almacenaje;
        // console.log(rut, nombre,email,cargo_id)
        this.editarAlmacenaje.
        setValue({nombre,capacidad,cantidad});
       this.almacenajeSeleccionado = almacenaje;
      }
    )
  }

  goBack() {
    this.router.navigate(['./dashboard/almacenaje']);
    
  }

  actualizarAlmacenaje(  ){
    this.formSubmitted = true;

    
      const idData = {

        id: this.almacenajeSeleccionado.id,

        ...this.editarAlmacenaje.value,

      }

      //this.editUserForm.value
      this.almacenajeService.actualizarAlmacenaje(idData)
      .subscribe(resp =>{
        console.log(resp)
        if(!this.actualizarAlmacenaje){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Completado','Se ha actualizado el almacenaje', 'success');
          // return this.router.navigateByUrl('../usuarios');
          return this.goBack();
        }
  
      },(err) => 
      {

        Swal.fire('Error',err.message, 'error');
      }
       
      )
    
    
 
  }
}

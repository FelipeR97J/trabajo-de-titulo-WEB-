import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Cargo } from 'src/app/models/cargo.model';
import { CargosService } from 'src/app/services/cargos.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-cargo',
  templateUrl: './editar-cargo.component.html',
  styles: [
  ]
})
export class EditarCargoComponent implements OnInit {
  
  public editCargorForm: UntypedFormGroup;
  public cargoSeleccionado: Cargo;
  public formSubmitted = false;
  public error;

  constructor(private fb:UntypedFormBuilder,
            private cargoService:CargosService,
            private router: Router,
            private activateRoute: ActivatedRoute) { }

  ngOnInit(): void {

    this.cargarCargo(this.activateRoute.snapshot.params.id )
      this.editCargorForm = this.fb.group({
        nom_cargo: ['', Validators.required],
      },
      {  }
    );

  }

  cargarCargo(id: number){
    this.cargoService.getCargoID(id).subscribe(
      (cargo:Cargo) => {
        const {nom_cargo} = cargo;
        this.editCargorForm.
        setValue({nom_cargo});
       this.cargoSeleccionado = cargo;
      },
      (err)=>{
        if (err.status === 404){
          return this.goBack();
        }
      }
    )
  }



  actualizarCargo(  ){
    this.formSubmitted = true;

      const idData = {
        id: this.cargoSeleccionado.id,
            ...this.editCargorForm.value,
      };

      this.cargoService.actualizarCargo(idData)
      .subscribe(resp =>{
        if(!this.actualizarCargo){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Información','Se ha actualizado el registro', 'success');
          return this.goBack();
        };
  
      },(err) => {
        if (err.error.nom_cargo){
          this.error = (err.error.nom_cargo);
          Swal.fire('Error', this.error.toString(), 'error');
        } else if (err.error){
          this.error = (err.error);
          Swal.fire('Error', this.error.toString(), 'error');
        }
        // console.warn(err.nom_cargo,'que cae');
        // Swal.fire('Error',err.messages, 'error');
      }
    )
  };

  goBack() {
    this.router.navigate(['./dashboard/cargo']);
  };
}

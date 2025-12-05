import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, FormGroup, Validators } from '@angular/forms';
import { Cargo } from 'src/app/models/cargo.model';
import { CargosService } from 'src/app/services/cargos.service';
import Swal from 'sweetalert2';
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-crearcargos',
  templateUrl: './crearcargos.component.html',
  styles: [
  ]
})
export class CrearcargosComponent implements OnInit {
  public formSubmitted = false;
  data: Cargo[];
  public error;

  constructor(private fb: UntypedFormBuilder,
              private cargoService: CargosService,
              private router: Router 
              ) 
              {
                 this.data; 
              }

  ngOnInit(): void {
  }

  public crearForm = this.fb.group({
    nom_cargo: ['', Validators.required],
  },{
    
  });
  crearCargo(){
    this.formSubmitted = true;
    console.log(this.crearForm.value);

    if (this.crearForm.invalid){
      return;
    }else{
        this.cargoService.crearCargo(this.crearForm.value)
        .subscribe( resp => {
          Swal.fire('Aviso','Cargo creado con exito', 'success', );
          return this.goBack();
        }, (err) => {
          if (err.error.nom_cargo){
            this.error = (err.error.nom_cargo);
            Swal.fire('Error', this.error.toString(), 'error');
          } else if (err.error){
            this.error = (err.error);
            Swal.fire('Error', this.error.toString(), 'error');
          }
          // Swal.fire('Error', err.error, 'error');
          // console.warn(err.error.error)
        }
      );
    }
  }

  goBack() {
    this.router.navigate(['./dashboard/cargo']);
    
  }

  campoNoValido(campo: string): boolean {
    if (this.crearForm.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;
    }
  }

}

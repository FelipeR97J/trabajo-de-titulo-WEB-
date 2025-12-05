import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Unidad } from 'src/app/models/unidad.model';
import { UnidadService } from 'src/app/services/unidad.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-unidad',
  templateUrl: './editar-unidad.component.html',
  styles: [
  ]
})
export class EditarUnidadComponent implements OnInit {

  public formSubmitted = false;

  public unidadSeleccionado: Unidad;


  public error;

  public editarUnidad: UntypedFormGroup;

  constructor(
    public unidadService: UnidadService,
    
    private activateRoute: ActivatedRoute,
    private fb:UntypedFormBuilder,
    private router: Router
  ) {  

   }

  ngOnInit(): void {

    console.log(this.activateRoute.snapshot.params.id, 'aca')

    this.cargarUnidad(this.activateRoute.snapshot.params.id )
    
    this.editarUnidad = this.fb.group({

      nom_unidad:   ['', [Validators.required, ]],
      abreviatura:  ['', [Validators.required, ]],
  
     
    },{    }
    
    );





  

    
  };

  cargarUnidad(id: number){
    this.unidadService.getUnidadID(id).subscribe(
      (unidad:Unidad) => {

        const {nom_unidad,abreviatura} = unidad;
        // console.log(rut, nombre,email,cargo_id)
        this.editarUnidad.
        setValue({nom_unidad,abreviatura});
       this.unidadSeleccionado = unidad;
      }
    )
  }

  goBack() {
    this.router.navigate(['./dashboard/unidad']);
    
  }

  actualizarUnidad(  ){
    this.formSubmitted = true;
      const idData = {
        id: this.unidadSeleccionado.id,
        ...this.editarUnidad.value,
      }
      this.unidadService.actualizarUnidad(idData)
      .subscribe(resp =>{
        console.log(resp)
        if(!this.actualizarUnidad){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Completado','Se ha actualizado la unidad de medida.', 'success');
          return this.goBack();
        }
      },(err) => {
        if (err.error.nom_unidad){
          this.error = (err.error.nom_unidad);
          Swal.fire('Error', this.error.toString(), 'error');
          }else if(err.error.abreviatura){
            this.error = (err.error.abreviatura);
            Swal.fire('Error', this.error.toString(), 'error');
          }else if(err.error){
            this.error = (err.error);
            Swal.fire('Error', this.error.toString(), 'error');
      }
      } 
    ) 
  }

  
  campoNoValido(campo: string): boolean {
    if (
      this.editarUnidad.get(campo).invalid && 
      this.formSubmitted ){
      return true;
    } else{
      return false;

    }
  };
} 

import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Categoria } from 'src/app/models/categoria.model';
import { CargosService } from 'src/app/services/cargos.service';
import { CategoriaService } from 'src/app/services/categoria.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-categoria',
  templateUrl: './crear-categoria.component.html',
  styles: [
  ]
})
export class CrearCategoriaComponent implements OnInit {
  public formSubmitted = false;
  data: Categoria[];
  public error;

  constructor(private fb: UntypedFormBuilder,
              private categoriaService: CategoriaService,
              private router: Router 
              ) 
              {
                 this.data; 
              }

  ngOnInit(): void {
  }

  public crearCategoria = this.fb.group({
    nom_categoria: ['', Validators.required],
  },{
    
  });


  crearCategoria1(){
    this.formSubmitted = true;
    console.log(this.crearCategoria.value);

    if (this.crearCategoria.invalid){
      return;
    }else{
        this.categoriaService.CrearCategoria(this.crearCategoria.value)
        .subscribe( resp => {
          Swal.fire('Completado','Categoría creado con éxito.', 'success', );
          return this.goBack();
        }, (err) => {
          if (err.error.nom_categoria){
            this.error = (err.error.nom_categoria);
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
    this.router.navigate(['./dashboard/categoria']);
    
  }

  campoNoValido(campo: string): boolean {
    if (this.crearCategoria.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;
    }
  }

}

import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Categoria } from 'src/app/models/categoria.model';
import { CategoriaService } from 'src/app/services/categoria.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-categoria',
  templateUrl: './editar-categoria.component.html',
  styles: [
  ]
})
export class EditarCategoriaComponent implements OnInit {


  public formSubmitted = false;

  public categoriaSeleccionado: Categoria;


  public error;

  public editarCategoria: UntypedFormGroup;

  constructor(
    public categoriaService: CategoriaService,
    
    private activateRoute: ActivatedRoute,
    private fb:UntypedFormBuilder,
    private router: Router
  ) {  

   }

  ngOnInit(): void {

    console.log(this.activateRoute.snapshot.params.id, 'aca')

    this.cargarCategoria(this.activateRoute.snapshot.params.id )
    
    this.editarCategoria = this.fb.group({

      nom_categoria: ['', Validators.required],
     
    },{    }
    
    );





  

    
  };

  cargarCategoria(id: number){
    this.categoriaService.getCategoriaID(id).subscribe(
      (categoria:Categoria) => {

        const {nom_categoria} = categoria;
        // console.log(rut, nombre,email,cargo_id)
        this.editarCategoria.
        setValue({nom_categoria});
       this.categoriaSeleccionado = categoria;
      }
    )
  }

  goBack() {
    this.router.navigate(['./dashboard/categoria']);
    
  }

  actualizarCategoria(  ){
    this.formSubmitted = true;

    
      const idData = {

        id: this.categoriaSeleccionado.id,

        ...this.editarCategoria.value,

      }

      //this.editUserForm.value
      this.categoriaService.actualizarCategoria(idData)
      .subscribe(resp =>{
        console.log(resp)
        if(!this.actualizarCategoria){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Completado','Se ha actualizado la categoría', 'success');
          // return this.router.navigateByUrl('../usuarios');
          return this.goBack();
        }
  
      },(err) => 
      {
        if (err.error.nom_categoria){
          this.error = (err.error.nom_categoria);
          Swal.fire('Error', this.error.toString(), 'error');
        }else if(err.error){
          this.error = (err.error);
          Swal.fire('Error', this.error.toString(), 'error');
        }
      }
       
      )
    
  }
  campoNoValido(campo: string): boolean {
    if (this.editarCategoria.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;
    }
  }

} 

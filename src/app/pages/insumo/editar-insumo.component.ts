import { Component, OnInit } from '@angular/core';

import { UnidadService } from '../../services/unidad.service';
import { CategoriaService } from '../../services/categoria.service';

import { Unidad } from '../../models/unidad.model';
import { Categoria } from '../../models/categoria.model';
import Swal from 'sweetalert2';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { formatDate } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InsumosService } from 'src/app/services/insumos.service';
import { Insumo } from 'src/app/models/insumo.model';

@Component({
  selector: 'app-editar-insumo',
  templateUrl: './editar-insumo.component.html',
  styles: [
  ]
})
export class EditarInsumoComponent implements OnInit {

  public formSubmitted = false;

  public insumoSeleccionado: Insumo;


  data1: Unidad[];
  public unidades: Unidad[] = [];

  data2: Categoria[];
  public categorias: Categoria[] = [];
  
  public editarInsumos: FormGroup;

  constructor(
    private insumoService: InsumosService,
    private unidadService: UnidadService,
    private categoriaService: CategoriaService,
    private activateRoute: ActivatedRoute,
    private fb:FormBuilder,
    private router: Router,
  ) {  
    this.data1;
    this.data2;
   }



  ngOnInit(): void {
    console.log(this.activateRoute.snapshot.params.id, 'aca')

    this.cargarInsumo(this.activateRoute.snapshot.params.id )


    this.editarInsumos = this.fb.group({

      nombre: [ '', Validators.required],
      kilos: [ '',[Validators.required, ]],
      kilos_minimos: [ '',[Validators.required, ]],
      categoria_id:[ '',Validators.required],
      unidad_medida_id:[ '',Validators.required],
     
    },{    }
    
    );



    this.unidadService.cargarUnidad().subscribe( resp => {
      this.data1 = resp
      console.log(this.data1,'aloja')
      this.unidades = this.data1
      
      console.log(this.unidades, 'traigo unidades');
      return this.unidades


    });

    this.categoriaService.cargarCategoria().subscribe( resp => {
      this.data2 = resp
      this.categorias = this.data2
      return this.categorias
    });
  

    
  };

  cargarInsumo(id: number){
    this.insumoService.getInsumoID(id).subscribe(
      (insumo:Insumo) => {

        const {nombre,kilos,kilos_minimos,categoria_id,unidad_medida_id} = insumo;
        // console.log(rut, nombre,email,cargo_id)
        this.editarInsumos.
        setValue({nombre,kilos,kilos_minimos,categoria_id,unidad_medida_id});
       this.insumoSeleccionado = insumo;
      }
    )
  }

  
  goBack() {
    this.router.navigate(['./dashboard/insumo']);
    
  }

  actualizarInsumo(  ){
    this.formSubmitted = true;

    
      const idData = {

        id: this.insumoSeleccionado.id,

        ...this.editarInsumos.value,

      }

      //this.editUserForm.value
      this.insumoService.actualizarInsumo(idData)
      .subscribe(resp =>{
        console.log(resp)
        if(!this.actualizarInsumo){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Información','Se ha actualizado el registro', 'success');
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

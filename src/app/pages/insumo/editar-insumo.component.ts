import { Component, OnInit } from '@angular/core';

import { UnidadService } from '../../services/unidad.service';
import { CategoriaService } from '../../services/categoria.service';

import { Unidad } from '../../models/unidad.model';
import { Categoria } from '../../models/categoria.model';
import Swal from 'sweetalert2';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { formatDate } from '@angular/common';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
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
  data2: Categoria[];

  public unidades: Unidad[] = [];
  public categorias: Categoria[] = [];
  public editarInsumos: UntypedFormGroup;
  public error;
  constructor(
    private insumoService: InsumosService,
    private unidadService: UnidadService,
    private categoriaService: CategoriaService,
    private activateRoute: ActivatedRoute,
    private fb:UntypedFormBuilder,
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
      this.unidades = this.data1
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
      this.insumoService.actualizarInsumo(idData)
      .subscribe(resp =>{
        if(!this.actualizarInsumo){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Completado','Se ha actualizado el registro', 'success');
          return this.goBack();
        }
      },(err) => {
        if (err.error.nombre){
          this.error = (err.error.nombre);
          Swal.fire('Error', this.error.toString(), 'error');
        }else if(err.error.categoria_id){
          this.error = (err.error.categoria_id);
          Swal.fire('Error', this.error.toString(), 'error');
        }else if(err.error.kilos){
          this.error = (err.error.kilos);
          Swal.fire('Error', this.error.toString(), 'error');
        }else if(err.error.kilos_minimos){
          this.error = (err.error.kilos_minimos);
          Swal.fire('Error', this.error.toString(), 'error');
        }else if(err.error.unidad_medida_id){
          this.error = (err.error.unidad_medida_id);
          Swal.fire('Error', this.error.toString(), 'error');
        }
      }
    )
  }

  campoNoValido(campo: string): boolean {
    if (this.editarInsumos.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;
    }
  }

}

import { Component, OnInit } from '@angular/core';

import { InsumosService } from '../../services/insumos.service';
import { UnidadService } from '../../services/unidad.service';
import { CategoriaService } from '../../services/categoria.service';

import { Unidad } from '../../models/unidad.model';
import { Categoria } from '../../models/categoria.model';
import Swal from 'sweetalert2';

import { Router, RouterLink } from '@angular/router';

import { formatDate } from '@angular/common';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-crear-insumos',
  templateUrl: './crear-insumos.component.html',
  styles: [
  ]
})

export class CrearInsumosComponent {
  
  public formSubmitted = false;
  data1: Unidad[];
  public unidades: Unidad[] = [];
  data2: Categoria[];
  public categorias: Categoria[] = [];
  public error;

  public crearInsumo: UntypedFormGroup;

  constructor(
    public insumoService: InsumosService,
    private unidadService: UnidadService,
    private categoriaService: CategoriaService,
    private fb:UntypedFormBuilder,
    private router: Router
  ) {  
    this.data1;
    this.data2;
   }

  ngOnInit(): void {
    
    this.crearInsumo = this.fb.group({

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

  crearInsumo1(){
    this.formSubmitted = true;
    console.log(this.crearInsumo.value);
    if (this.crearInsumo.invalid){
      return;
    }else{

      this.insumoService.CrearInsumo(this.crearInsumo.value)
      .subscribe( resp => {
        console.log('Insumo creado')
        console.log(resp)
        Swal.fire('Completado','Insumo creado con éxito.', 'success');
        return this.goBack();
      }, (err) => {
        if (err.error){
          this.error = (err.error);
          Swal.fire('Error', this.error.toString(), 'error');
        }

        
      }

      );
    }
  }
  goBack() {
    this.router.navigate(['./dashboard/insumo']);
    
  }

  campoNoValido(campo: string): boolean {
    if (this.crearInsumo.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;
    }
  }

}

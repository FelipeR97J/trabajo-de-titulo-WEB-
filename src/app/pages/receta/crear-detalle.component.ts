import { Component, OnInit } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ValidateRut } from 'src/app/core/validators/rut.validator';
import { Insumo } from 'src/app/models/insumo.model';
import { Producto } from 'src/app/models/producto.model';
import { Receta } from 'src/app/models/receta.model';
import { DetalleRecetaService } from 'src/app/services/detalle-receta.service';
import { InsumosService } from 'src/app/services/insumos.service';
import { ProductosService } from 'src/app/services/productos.service';
import { RecetaService } from 'src/app/services/receta.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-detalle',
  templateUrl: './crear-detalle.component.html',
  styles: [
  ]
})
export class CrearDetalleComponent implements OnInit {
  public formSubmitted = false;
  public recetaSeleccioanda: Receta;

  data: Insumo[];
  data1: Producto[];
  public insumos: Insumo[] = [];
  public productos: Producto[] = [];
  public almacenarID;
  public error;


form = this.fb.group({

  detalle:this.fb.array([
    ])
})

formC = this.fb.group({
  nombre: ['', Validators.required],
  producto_id:['', Validators.required],
  litros_base:['', Validators.required],
})


  constructor(  private fb: UntypedFormBuilder,
                private router: Router,
                private activateRoute: ActivatedRoute,
                private insumoService: InsumosService,
                public recetaService: RecetaService,
                public productoService: ProductosService,
                public detalleReceta: DetalleRecetaService, ) 
                
  { this.data; 
    this.almacenarID;
  
  }

  ngOnInit(): void { 
    this.cargarReceta(this.activateRoute.snapshot.params.id )
    this.almacenarID= this.activateRoute.snapshot.params.id 
    this.insumoService.getInsumosDisponibles().subscribe( resp => {
      this.data = resp
      console.log(this.data,'aloja')
      this.insumos = this.data
      
      console.log(this.insumos, 'traigo insumos');
      return this.insumos


    });

    this.productoService.getProductos().subscribe( resp => {
      this.data1 = resp
      this.productos = this.data1      
      return this.productos
    })

   };

    
  get detalle(){
    return this.form.controls["detalle"] as UntypedFormArray;
  }



  AgregarIngrediente(){
    console.log(this.almacenarID)
    const detalleForm = this.fb.group({
      receta_id:[this.almacenarID, Validators.required],
      insumo_id:['', Validators.required],
      cantidad:['', Validators.required],
    });
    this.detalle.push(detalleForm);
  }

  QuitarIngrediente(i: number){
    this.detalle.removeAt(i)
  }

  cargarReceta(id: number){
    this.recetaService.getRecetaID(id).subscribe(
      (receta:Receta) => {

        const {nombre,producto_id,litros_base} = receta;
        // console.log(rut, nombre,email,cargo_id)
        this.formC.
        setValue({nombre,producto_id,litros_base});
      this.recetaSeleccioanda = receta;
      }
    )
  }

  goBack() {
    this.router.navigate(['./dashboard/receta']);
    
  }

  crearDetalle(){
    this.formSubmitted = true;
    console.log(this.form.value.detalle,"que sucede aqui");

    if (this.form.invalid){
      return;
    }else{
      let detalleLength = this.form.value.detalle.length
    
      this.form.value.detalle.forEach(ingrediente => {
        if (ingrediente != this.form.value.detalle[detalleLength - 1]){
          this.detalleReceta.CrearDetalle(ingrediente).subscribe( resp => {
            console.log('Detalle creado')
            console.log(resp)
  
            return this.goBack();
          }, (err) => {
            // return this.goBack();
              if (err){
                this.error = (err);
            
              }
            }
          )
          
        }else{
          this.detalleReceta.CrearDetalle(ingrediente).subscribe( resp => {
            console.log('Detalle creado')
            console.log(resp)
            Swal.fire('Completado','Detalle creado con éxito.', 'success');
            return this.goBack();
          }, (err) => {
            // console.log(err)
            // console.log(err.error.receta_id)
            // console.log(err.error.receta)
            // console.log(err.message)
            // return this.goBack();
              if (err.error.receta_id){
                this.error = (err.error.receta_id);
                Swal.fire('Error', this.error.toString(), 'error');
              
              }else if(err.error.insumo){
                this.error = (err.error.insumo);
                Swal.fire('Error', this.error.toString(), 'error');
              }else if(err.error.cantidad){
                this.error = (err.error.cantidad);
                Swal.fire('Error', this.error.toString(), 'error');
              }else if(err.error){
                this.error = (err.error);
                Swal.fire('Error', this.error.toString(), 'error');
              }
            }
          )
        }
        

      });

    }
  }


  campoNoValido(campo: string): boolean {
    if (
      this.form.get(campo).invalid && 
      this.formSubmitted ){
      return true;
    } else{
      return false;
    }
  };

}

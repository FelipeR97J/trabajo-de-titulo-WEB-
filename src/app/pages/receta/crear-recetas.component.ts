import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Producto } from 'src/app/models/producto.model';
import { ProductosService } from 'src/app/services/productos.service';
import { RecetaService } from 'src/app/services/receta.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-recetas',
  templateUrl: './crear-recetas.component.html',
  styles: [
  ]
})
export class CrearRecetasComponent implements OnInit {

  
  public formSubmitted = false;
  data1: Producto[];
  public productos: Producto[] = [];

  public error;

  public crearReceta: UntypedFormGroup;

  constructor(
    public recetaService: RecetaService,
    private productosService: ProductosService,

    private fb:UntypedFormBuilder,
    private router: Router
  ) {  
    this.data1;

   }

  ngOnInit(): void {
    
    this.crearReceta = this.fb.group({

      nombre: [ '', Validators.required],
      litros_base: [ '',[Validators.required, ]],
      producto_id:[ '',Validators.required],

     
    },{    }
    
    );



    this.productosService.getProductosDisponibles().subscribe( resp => {
      this.data1 = resp
      console.log(this.data1,'aloja')
      this.productos = this.data1
      
      console.log(this.productos, 'traigo unidades');
      return this.productos


    });


  

    
  };





  crearReceta1(){
    this.formSubmitted = true;
    console.log(this.crearReceta.value);
    if (this.crearReceta.invalid){
      return;
    }else{

      this.recetaService.CrearReceta(this.crearReceta.value)
      .subscribe( resp => {
        console.log('Receta creada')
        console.log(resp)
        Swal.fire('Completado','Receta creada con éxito.', 'success');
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
    this.router.navigate(['./dashboard/receta']);
    
  }


  campoNoValido(campo: string): boolean {
    if (this.crearReceta.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;

    }
  }
  





}

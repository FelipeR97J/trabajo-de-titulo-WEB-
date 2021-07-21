import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Almacenaje } from 'src/app/models/almacenaje.model';
import { TipoProducto } from 'src/app/models/tipo-producto.model';
import { AlmacenajesService } from 'src/app/services/almacenajes.service';
import { ProductosService } from 'src/app/services/productos.service';
import { TipoproductoService } from 'src/app/services/tipoproducto.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-crear-producto',
  templateUrl: './crear-producto.component.html',
  styles: [
  ]
})
export class CrearProductoComponent implements OnInit {
//// Pendiente validar que el stock no puede superar el max que se tiene por
// almacenaje es decir tienes 50 botellas1 entones si creas un producto con el almacenaje botella1
// el stock no puede superar al stock de cantidad de botellas que se tiene 
// o a los fermentadores sep valida eso felipe del futuro, TU PUEDES!

  public formSubmitted = false;
  data1: Almacenaje[];
  public almacenajes: Almacenaje[] = [];
  data2: TipoProducto[];
  public tipos: TipoProducto[] = [];
  public error;

  public crearProducto: FormGroup;

  constructor(
    public productoService: ProductosService,
    private almacenajeService: AlmacenajesService,
    private tipoService: TipoproductoService,
    private fb:FormBuilder,
    private router: Router
  ) {  
    this.data1;
    this.data2;
   }

  ngOnInit(): void {
    
    this.crearProducto = this.fb.group({

      nom_producto: [ '', Validators.required],
      stock: [ '',[Validators.required, ]],
      stock_critico: [ '',[Validators.required, ]],
      almacenaje_id:[ '',Validators.required],
      tipo_producto_id:[ '',Validators.required],
     
    },{    }
    
    );



    this.almacenajeService.getAlmacenajes().subscribe( resp => {
      this.data1 = resp
      console.log(this.data1,'aloja')
      this.almacenajes = this.data1
      
      console.log(this.almacenajes, 'traigo almacenajes');
      return this.almacenajes


    });

    this.tipoService.getTipoProducto().subscribe( resp => {
      this.data2 = resp
      this.tipos = this.data2
      return this.tipos
    });
  

    
  };

  crearProducto1(){
    this.formSubmitted = true;
    console.log(this.crearProducto.value);
    if (this.crearProducto.invalid){
      return;
    }else{

      this.productoService.CrearProducto(this.crearProducto.value)
      .subscribe( resp => {
        console.log('Producto creado')
        console.log(resp)
        Swal.fire('Aviso','Producto creado con exito.', 'success');
        return this.goBack();
      }, (err) => {
        if (err){
          this.error = (err);
          Swal.fire('Error', this.error.toString(), 'error');
        }

        
      }

      );
    }
  }
  goBack() {
    this.router.navigate(['./dashboard/producto']);
    
  }

  campoNoValido(campo: string): boolean {
    if (this.crearProducto.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;

    }
  }
  


}

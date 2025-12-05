import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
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


  public formSubmitted = false;
  data1: Almacenaje[];
  public almacenajes: Almacenaje[] = [];
  data2: TipoProducto[];
  public tipos: TipoProducto[] = [];
  public error;

  public crearProducto: UntypedFormGroup;

  constructor(
    public productoService: ProductosService,
    private almacenajeService: AlmacenajesService,
    private tipoService: TipoproductoService,
    private fb:UntypedFormBuilder,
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



    this.almacenajeService.getAlmacenajesDisponibles().subscribe( resp => {
      this.data1 = resp
      this.almacenajes = this.data1
      return this.almacenajes


    });

    this.tipoService.getTipoProductosDisponibles().subscribe( resp => {
      this.data2 = resp
      this.tipos = this.data2
      return this.tipos
    }); 
  };

  crearProducto1(){
    this.formSubmitted = true;
    if (this.crearProducto.invalid){
      return;
    }else{
      this.productoService.CrearProducto(this.crearProducto.value)
      .subscribe( resp => {
        Swal.fire('Completado','Producto creado con éxito.', 'success');
        return this.goBack();
      }, (err) => {
          if (err.error.nom_producto){
            this.error = (err.error.nom_producto);
            Swal.fire('Error', this.error.toString(), 'error');
          }else if(err.error.stock){
            this.error = (err.error.stock);
            Swal.fire('Error', this.error.toString(), 'error');
          }else if(err.error.stock_critico){
            this.error = (err.error.stock_critico);
            Swal.fire('Error', this.error.toString(), 'error');
          }else if(err.error.almacenaje_id){
            this.error = (err.error.almacenaje_id);
            Swal.fire('Error', this.error.toString(), 'error');
          }else if(err.error.tipo_producto_id){
            this.error = (err.error.tipo_producto_id);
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

import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Almacenaje } from 'src/app/models/almacenaje.model';
import { Producto } from 'src/app/models/producto.model';
import { TipoProducto } from 'src/app/models/tipo-producto.model';
import { AlmacenajesService } from 'src/app/services/almacenajes.service';
import { ProductosService } from 'src/app/services/productos.service';
import { TipoproductoService } from 'src/app/services/tipoproducto.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-producto',
  templateUrl: './editar-producto.component.html',
  styles: [
  ]
})
export class EditarProductoComponent implements OnInit {

  public formSubmitted = false;

  public productoSeleccionado: Producto;

  data1: Almacenaje[];
  public almacenajes: Almacenaje[] = [];
  data2: TipoProducto[];
  public tipos: TipoProducto[] = [];
  public error;

  public editarProducto: UntypedFormGroup;

  constructor(
    public productoService: ProductosService,
    private almacenajeService: AlmacenajesService,
    private tipoService: TipoproductoService,
    private activateRoute: ActivatedRoute,
    private fb:UntypedFormBuilder,
    private router: Router
  ) {  
    this.data1;
    this.data2;
   }

  ngOnInit(): void {

    console.log(this.activateRoute.snapshot.params.id, 'aca')

    this.cargarProducto(this.activateRoute.snapshot.params.id )
    
    this.editarProducto = this.fb.group({

      nom_producto: [ '', Validators.required],
      stock: [ '',[Validators.required, ]],
      stock_critico: [ '',[Validators.required, ]],
      almacenaje_id:[ '',Validators.required],
      tipo_producto_id:[ '',Validators.required],
     
    },{    }
    
    );



    this.almacenajeService.getAlmacenajes().subscribe( resp => {
      this.data1 = resp
      this.almacenajes = this.data1
      return this.almacenajes
    });

    this.tipoService.getTipoProducto().subscribe( resp => {
      this.data2 = resp
      this.tipos = this.data2
      return this.tipos
    });
  };

  cargarProducto(id: number){
    this.productoService.getProductoID(id).subscribe(
      (producto:Producto) => {
        const {nom_producto,stock,stock_critico,almacenaje_id,tipo_producto_id} = producto;
        this.editarProducto.
        setValue({nom_producto,stock,stock_critico,almacenaje_id,tipo_producto_id});
       this.productoSeleccionado = producto;
      }
    )
  }

  goBack() {
    this.router.navigate(['./dashboard/producto']);
  }

  actualizarProducto(  ){
    this.formSubmitted = true;
      const idData = {
        id: this.productoSeleccionado.id,
        ...this.editarProducto.value,
      }
      this.productoService.actualizarProducto(idData)
      .subscribe(resp =>{
        console.log(resp)
        if(!this.actualizarProducto){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Completado','Se ha actualizado el registro.', 'success');
          return this.goBack();
        }
      },(err) => {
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
    )
  }

  campoNoValido(campo: string): boolean {
    if (this.editarProducto.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;

    }
  }
  


}

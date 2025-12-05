import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { DetalleRecetaService } from 'src/app/services/detalle-receta.service';
import { PageEvent } from '@angular/material/paginator';
import { Receta } from 'src/app/models/receta.model';
import { RecetaDetalle } from 'src/app/models/receta-detalle.modal';
import { RecetaService } from 'src/app/services/receta.service';
import { ProductosService } from 'src/app/services/productos.service';
import { Producto } from 'src/app/models/producto.model';
import { ModalRecetaService } from '../../services/modal-receta.service';

@Component({
  selector: 'app-ver-detalle',
  templateUrl: './ver-detalle.component.html',
  styles: [
  ]
})
export class VerDetalleComponent implements OnInit {
  public formSubmitted = false;
  data: Receta[];
  data1: RecetaDetalle[];
  data2: Producto[];
  public receta: Receta[] = [];
  public recetaSeleccioanda: Receta;

  public detalles: RecetaDetalle[] = [];
  public productos: Producto[] = [];
  public error;

  public almacenarID;




  public cargando: boolean =true;

  crud_operation = {is_new:false, is_visible: false}

  pageSize = 5;
  desde:number = 0;
  hasta:number = 5;

  formC = this.fb.group({
    nombre: ['', Validators.required],
    producto_id:['', Validators.required],
    litros_base:['', Validators.required],
  })



  constructor( private recetaService: RecetaService,
              public productoService: ProductosService,
              private recetaDetalleService: DetalleRecetaService,
              private router: Router,
              private activateRoute: ActivatedRoute,
              private fb: UntypedFormBuilder,
              public modalRecetaService: ModalRecetaService,
            ) {
    this.data;
    this.data1;
    this.data2;
    this.almacenarID;


   }


  ngOnInit(): void {
    this.cargardetalle(this.activateRoute.snapshot.params.id )
    this.cargarReceta(this.activateRoute.snapshot.params.id )
    this.almacenarID= this.activateRoute.snapshot.params.id 

    this.productoService.getProductos().subscribe( resp => {
      this.data2 = resp
      this.productos = this.data2 
      return this.productos
    })
  }



  cargardetalle(id: number){
    this.recetaDetalleService.getDetalleRecetaID(id).subscribe(
      resp => {
        this.data1 = resp
        console.log(this.data1, "que traigo para el detalle uwu")
        this.detalles = this.data1
      
        console.log(this.detalles, 'traigo traigo el detalle de la receta');
        return this.detalles
      }
    )
  }

  cargarReceta(id: number){
    this.recetaService.getRecetaID(id).subscribe(
      (receta:Receta) => {
  
        const {nombre,producto_id,litros_base} = receta;
      
        this.formC.
        setValue({nombre,producto_id,litros_base});
       this.recetaSeleccioanda = receta;
      }
    )
  }




  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }

  goBack() {
    this.router.navigate(['./dashboard/receta']);
    
  }

  abrirModal(detalle: RecetaDetalle){
    this.modalRecetaService.abrirModal(detalle);
  }

  cerrandoModal($event){
    console.log($event)

    this.cargardetalle($event.receta_id);

    //Sweet Alert
    Swal.fire('Completado.','El registro se ha modificado.', 'success');
  
    this.modalRecetaService.cerrarModal();
  }


  eliminarDetalle( recetaDetalle: RecetaDetalle){
    

    Swal.fire({
      title: 'Estás seguro?',
      text: `Estas a punto de eliminar el siguiente ingrediente: ${ recetaDetalle.insumo.nombre }`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No, cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.recetaDetalleService.eliminarDetalleReceta(recetaDetalle).subscribe(
          resp => {
            if (resp.status == 0){ 
              this.ngOnInit();
              Swal.fire('Ingrediente Activado',
              `El vehiculo: ${recetaDetalle.insumo_id} fue activado correctamente`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Ingrediente eliminado',
              `${recetaDetalle.insumo.nombre} fue eliminado correctamente.`,
              'success'
              );
            }

          }        
        );
      }(err) => {
        console.log(err)
      }
    })
  }


  
  actualizarCabeceraReceta(  ){
    this.formSubmitted = true;  
      const idData = {
        id: this.recetaSeleccioanda.id,
        ...this.formC.value,
      }
      this.recetaService.actualizarReceta(idData)
      .subscribe(resp =>{
        if(!this.actualizarCabeceraReceta){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Información','Se ha actualizado el registro', 'success');
          return this.goBack();
        }
      },(err) => 
      {
        if (err.error.nombre){
                  this.error = (err.error.nombre);
                  Swal.fire('Error', this.error.toString(), 'error');
                }else if (err.error.producto_id){
                  this.error = (err.error.producto_id);
                  Swal.fire('Error', this.error.toString(), 'error');
                }else if (err.error.litros_base){
                  this.error = (err.error.litros_base);
                  Swal.fire('Error', this.error.toString(), 'error');
                }else if (err.error){
                  this.error = (err.error);
                  Swal.fire('Error', this.error.toString(), 'error');
                }
      }
    )
  }
}

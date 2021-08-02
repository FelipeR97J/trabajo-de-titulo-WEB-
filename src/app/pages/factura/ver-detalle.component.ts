import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { FacturaDetalle } from '../../models/factura-detalle.model';
import { PageEvent } from '@angular/material/paginator';
import { Factura } from '../../models/factura.model';
import { Validators, FormBuilder } from '@angular/forms';
import { Proveedor } from '../../models/proveedor.model';
import { FacturasService } from '../../services/facturas.service';
import { ProveedoresService } from '../../services/proveedores.service';
import { DetalleFacturaService } from '../../services/detalle-factura.service';
import { Router, ActivatedRoute } from '@angular/router';
import { ModalFacturaService } from '../../services/modal-factura.service';

@Component({
  selector: 'app-ver-detalle',
  templateUrl: './ver-detalle.component.html',
  styles: [
  ]
})
export class VerDetalleFComponent implements OnInit {
  data: Factura[];
  data1: FacturaDetalle[];
  data2: Proveedor[];
  public factura: Factura[] = [];
  public facturaSeleccioanda: Factura;

  public detalles: FacturaDetalle[] = [];
  public proveedores: Proveedor[] = [];
  public error;

  public almacenarID;



  public formSubmitted = false;
  public cargando: boolean =true;

  crud_operation = {is_new:false, is_visible: false}

  pageSize = 5;
  desde:number = 0;
  hasta:number = 5;

  formC = this.fb.group({
    folio: [ '', Validators.required],
    fecha_factura: [ '',[Validators.required, ]],
    proveedor_id:[ '',Validators.required],
    valor_total:[ ''],
  })

  constructor( private facturaService: FacturasService,
              public proveedorService: ProveedoresService,
              private facturaDetalleService: DetalleFacturaService,
              private router: Router,
              private activateRoute: ActivatedRoute,
              private fb: FormBuilder,
              private modalFacturaService: ModalFacturaService
            ) {
    this.data;
    this.data1;
    this.data2;
    this.almacenarID;


   }


  ngOnInit(): void {
    this.cargardetalle(this.activateRoute.snapshot.params.id )
    this.cargarFactura(this.activateRoute.snapshot.params.id )
    this.almacenarID= this.activateRoute.snapshot.params.id 


    this.proveedorService.getProveedores().subscribe( resp => {
      this.data2 = resp
      this.proveedores = this.data2 
      return this.proveedores
    })
  }


  cargardetalle(id: number){
    this.facturaDetalleService.getDetalleFacturaID(id).subscribe(
      resp => {
        this.data1 = resp
        console.log(this.data1, "que traigo para el detalle uwu")
        this.detalles = this.data1
      
        console.log(this.detalles, 'traigo traigo el detalle de la receta');
        return this.detalles
      }
    )
  }

  cerrandoModal($event){
    console.log($event)

    this.cargardetalle($event.factura_id);

    //Sweet Alert
  
    this.modalFacturaService.cerrarModal();
  }

  cargarFactura(id: number){
    this.facturaService.getFacturaID(id).subscribe(
      (factura:Factura) => {
  
        const {folio,fecha_factura,proveedor_id,valor_total} = factura;
        // console.log(rut, nombre,email,cargo_id)
        this.formC.
        setValue({folio,fecha_factura,proveedor_id,valor_total});
       this.facturaSeleccioanda = factura;
      }
    )
  }




  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }

  goBack() {
    this.router.navigate(['./dashboard/factura']);
    
  }


  eliminarDetalle( facturaDetalle: FacturaDetalle){
    

    Swal.fire({
      title: 'Estás seguro?',
      text: `Estas a punto de eliminar el siguiente insumo: "${ facturaDetalle.insumo.nombre}". \n Se restara el stock asociado por el registro al stock final del insumo.`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No, cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.facturaDetalleService.eliminarDetalleFactura(facturaDetalle).subscribe(
          resp => {
            if (resp.status == 0){ 
              this.ngOnInit();
              Swal.fire('Ingrediente Activado',
              `El ingrediente: ${facturaDetalle.insumo.nombre} fue activado correctamente`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Ingrediente eliminado',
              `${facturaDetalle.insumo.nombre} fue eliminado correctamente.`,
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

  abrirModal(detalle: FacturaDetalle){
    this.modalFacturaService.abrirModal(detalle);
  }

  actualizarCabeceraFactura(  ){
    this.formSubmitted = true;  
      const idData = {
        id: this.facturaSeleccioanda.id,
        ...this.formC.value,
      }
      console.log(idData)
      this.facturaService.actualizarFactura(idData)
      .subscribe(resp =>{
        console.log(resp)
        if(!this.actualizarCabeceraFactura){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }
        else{
          Swal.fire('Información','Se ha actualizado el registro. \n Se ha modificado el stock final de los insumos asociados', 'success');
          // return this.router.navigateByUrl('../usuarios');
          return this.goBack();
        }
      },(err) => 
      {
        Swal.fire('Error',err.message, 'error');
      }
      )
     }




     campoNoValido(campo: string): boolean {
      if (this.formC.get(campo).invalid && this.formSubmitted){
        return true;
      } else{
        return false;
      }
    }
}

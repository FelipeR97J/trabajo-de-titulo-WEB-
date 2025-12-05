import { Component, OnInit } from '@angular/core';
import { Insumo } from 'src/app/models/insumo.model';
import { Proveedor } from 'src/app/models/proveedor.model';
import Swal from 'sweetalert2';
import { Factura } from '../../models/factura.model';
import { Validators, UntypedFormBuilder, UntypedFormArray } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { InsumosService } from '../../services/insumos.service';
import { FacturasService } from '../../services/facturas.service';
import { ProveedoresService } from '../../services/proveedores.service';
import { DetalleFacturaService } from '../../services/detalle-factura.service';

@Component({
  selector: 'app-crear-detalle-factura',
  templateUrl: './crear-detalle-factura.component.html',
  styles: [
  ]
})
export class CrearDetalleFacturaComponent implements OnInit {

  public formSubmitted = false;
  public facturaSeleccioanda: Factura;

  data: Insumo[];
  data1: Proveedor[];
  public insumos: Insumo[] = [];
  public proveedores: Proveedor[] = [];
  public almacenarID;
  public error;


form = this.fb.group({

  detalle:this.fb.array([
    ])
})

formC = this.fb.group({

  folio: [ '', Validators.required],
  fecha_factura: [ '',[Validators.required, ]],
  proveedor_id:[ '',Validators.required],
  valor_total:[ ''],
})


  constructor(  private fb: UntypedFormBuilder,
                private router: Router,
                private activateRoute: ActivatedRoute,
                private insumoService: InsumosService,
                public facturasService: FacturasService,
                public proveedoresService: ProveedoresService,
                public detalleFacturaService: DetalleFacturaService, ) 
                
  { this.data; 
    this.almacenarID;
  
  }

  ngOnInit(): void { 
    this.cargarFactura(this.activateRoute.snapshot.params.id )
    this.almacenarID= this.activateRoute.snapshot.params.id 
    this.insumoService.getInsumosDisponibles().subscribe( resp => {
      this.data = resp
      console.log(this.data,'aloja')
      this.insumos = this.data
      
      console.log(this.insumos, 'traigo insumos');
      return this.insumos


    });

    this.proveedoresService.getProveedores().subscribe( resp => {
      this.data1 = resp
      this.proveedores = this.data1      
      return this.proveedores
    })

   };

   
get detalle(){
  return this.form.controls["detalle"] as UntypedFormArray;


  

}



AgregarIngrediente(){
  console.log(this.almacenarID)
  const detalleForm = this.fb.group({
    factura_id:[this.almacenarID, Validators.required],
    insumo_id:['', Validators.required],
    cantidad:['', Validators.required],
    kilos_base:['', Validators.required],
    precio_unitario:['', Validators.required],
  });
  this.detalle.push(detalleForm);
}

QuitarIngrediente(i: number){
  this.detalle.removeAt(i)
}

cargarFactura(id: number){
  this.facturasService.getFacturaID(id).subscribe(
    (factura:Factura) => {

      const {folio,fecha_factura,proveedor_id,valor_total} = factura;
      // console.log(rut, nombre,email,cargo_id)
      this.formC.
      setValue({folio,fecha_factura,proveedor_id,valor_total});
     this.facturaSeleccioanda = factura;
    }
  )
}

goBack() {
  this.router.navigate(['./dashboard/factura']);
  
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
        this.detalleFacturaService.CrearDetalle(ingrediente).subscribe( resp => {
          console.log('Detalle Creado')
          console.log(resp)
 
          return this.goBack();
        }, (err) => {
            console.log(err.error)
            console.log(err.error.factura_id)
            console.log(err.error.factura)
            console.log(err.message)

            console.log(err.error.insumo_id)
            console.log(err.error.insumo)

            if (err.error.factura_id){
              this.error = (err.error.factura_id);
              Swal.fire('Error', this.error.toString(), 'error');
            
            }
          }
        )
        
      }else{
        this.detalleFacturaService.CrearDetalle(ingrediente).subscribe( resp => {
          console.log('Detalle creado')
          console.log(resp)
          Swal.fire('Detalle creado con éxito.','Se ha modificado el stock final de los insumos asociados.', 'success');
          return this.goBack();
        }, (err) => {
          // console.log(err.error)
          // console.log(err.error.factura_id)
          // console.log(err.error.factura)
          // console.log(err.message)

          // console.log(err.error.insumo_id)
          // console.log(err.error.insumo)

            if (err.error.factura_id){
              this.error = (err.error.factura_id);
              Swal.fire('Error', this.error.toString(), 'error');
            
            }else if  (err.error.receta_id){
              this.error = (err.error.receta_id);
              Swal.fire('Error', this.error.toString(), 'error');
            
            }else if  (err.error.cantidad){
              this.error = (err.error.cantidad);
              Swal.fire('Error', this.error.toString(), 'error');
            
            }else if  (err.error.kilos_base){
              this.error = (err.error.cantidad);
              Swal.fire('Error', this.error.toString(), 'error');
            
            }else if  (err.error.precio_unitario){
              this.error = (err.error.cantidad);
              Swal.fire('Error', this.error.toString(), 'error');
            
            }
            else if  (err.error){
              this.error = (err.error);
              Swal.fire('Error', this.error.toString(), 'error');
            
            }
          }
        )
      }
      

    });

  }
}




}

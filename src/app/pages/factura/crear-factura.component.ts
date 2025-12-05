import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Proveedor } from '../../models/proveedor.model';

import { Validators, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';

import { FacturasService } from '../../services/facturas.service';
import { ProveedoresService } from '../../services/proveedores.service';
import { formatDate } from '@angular/common';


@Component({
  selector: 'app-crear-factura',
  templateUrl: './crear-factura.component.html',
  styles: [
  ]
})
export class CrearFacturaComponent implements OnInit {
  public formSubmitted = false;
  data1: Proveedor[];
  public proveedores: Proveedor[] = [];

  public error;

  public crearFactura: UntypedFormGroup;
  fecha = new Date()
  fechaformada = ''


  constructor(
    public proveedorService: ProveedoresService,
    private facturaService: FacturasService,

    private fb:UntypedFormBuilder,
    private router: Router
  ) {  
    this.data1;
    this.fechaformada = formatDate(this.fecha,'yyyy-MM-dd','en-US');
   }

  ngOnInit(): void {
    
    this.crearFactura = this.fb.group({

      folio: [ '', Validators.required],
      fecha_factura: [ '',[Validators.required, ]],
      proveedor_id:[ '',Validators.required],
      valor_total:[ '0'],

    },{    }
    
    );



    this.proveedorService.getProveedoresDisponibles().subscribe( resp => {
      this.data1 = resp
      this.proveedores = this.data1
      return this.proveedores
    });


  

    
  };





  crearFactura1(){
    this.formSubmitted = true;
    console.log(this.crearFactura.value);
    if (this.crearFactura.invalid){
      return;
    }else{
      this.facturaService.CrearFactura(this.crearFactura.value)
      .subscribe( resp => {
        Swal.fire('Aviso','Factura creada con éxito.', 'success');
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
    this.router.navigate(['./dashboard/factura']); 
  }


  campoNoValido(campo: string): boolean {
    if (this.crearFactura.get(campo).invalid && this.formSubmitted  && (this.fechaNoValida)){
      return true;
    } else{
      return false;
    }
  }
  

  fechaNoValida(campo: string) : boolean {
    let fecha = this.crearFactura.controls["fecha_factura"].value
    let fecha2 = this.fechaformada

    if ( fecha > fecha2 ) {
      return true
    }else{
      return false
    }
  }



}

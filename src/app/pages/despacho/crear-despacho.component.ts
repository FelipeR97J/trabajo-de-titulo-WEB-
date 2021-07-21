import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { VehiculosService } from '../../services/vehiculos.service';
import { ProveedoresService } from '../../services/proveedores.service';
import { Vehiculo } from '../../models/vehiculo.model';
import { DespachosService } from '../../services/despachos.service';

@Component({
  selector: 'app-crear-despacho',
  templateUrl: './crear-despacho.component.html',
  styles: [
  ]
})
export class CrearDespachoComponent implements OnInit {

  public formSubmitted = false;
  data1: Vehiculo[];
  public vehiculos: Vehiculo[] = [];

  public error;

  public crearDespachoForm: FormGroup;

  constructor(
    public despachosService: DespachosService,
    private vehiculosService: VehiculosService,

    private fb:FormBuilder,
    private router: Router
  ) {  
    this.data1;

   }

  ngOnInit(): void {
    
    this.crearDespachoForm = this.fb.group({

      fecha_despacho: [ '', Validators.required],
      estado_despacho: [ '',[Validators.required, ]],
      vehiculo_id:[ '',Validators.required],

     
    },{    }
    
    );



    this.vehiculosService.getVehiculosDisponibles().subscribe( resp => {
      this.data1 = resp
      console.log(this.data1,'aloja')
      this.vehiculos = this.data1
      
      console.log(this.vehiculos, 'traigo vehiculos');
      return this.vehiculos


    });


  

    
  };





  crearDespacho(){
    this.formSubmitted = true;
    console.log(this.crearDespachoForm.value);
    if (this.crearDespachoForm.invalid){
      return;
    }else{

      this.despachosService.CrearDespacho(this.crearDespachoForm.value)
      .subscribe( resp => {
        console.log('Despacho creada')
        console.log(resp)
        Swal.fire('Aviso','Despacho creada con exito.', 'success');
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
    this.router.navigate(['./dashboard/despachos']);
    
  }


  campoNoValido(campo: string): boolean {
    if (this.crearDespachoForm.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;

    }
  }
  





}

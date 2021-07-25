import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Despacho } from '../../models/despacho.model';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { DespachosService } from '../../services/despachos.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Vehiculo } from '../../models/vehiculo.model';
import { VehiculosService } from '../../services/vehiculos.service';

@Component({
  selector: 'app-editar-despacho',
  templateUrl: './editar-despacho.component.html',
  styles: [
  ]
})
export class EditarDespachoComponent implements OnInit {

  data: Despacho[];

  data2: Vehiculo[];

  public despachoSeleccioanda: Despacho;

  public despacho: Despacho[] = [];
  public vehiculos: Vehiculo[] = [];
  public error;
  public formSubmitted = false;
  public almacenarID;




  public cargando: boolean =true;

  crud_operation = {is_new:false, is_visible: false}

  pageSize = 5;
  desde:number = 0;
  hasta:number = 5;

  EditarDespachoform = this.fb.group({

    fecha_despacho: [ '', Validators.required],
    estado_despacho: [ '',[Validators.required, ]],
    vehiculo_id:[ '',Validators.required],
  })



  constructor( private despachosService: DespachosService,
              public vehiculosService: VehiculosService,
              private router: Router,
              private activateRoute: ActivatedRoute,
              private fb: FormBuilder,
            ) {
    this.data;
    this.data2;
    this.almacenarID;


   }


  ngOnInit(): void {
  
    this.cargarDespacho(this.activateRoute.snapshot.params.id )
    this.almacenarID= this.activateRoute.snapshot.params.id 


    this.vehiculosService.getVehiculos().subscribe( resp => {
      this.data2 = resp
      this.vehiculos = this.data2 
      return this.vehiculos
    })
  }




  cargarDespacho(id: number){
    this.despachosService.getRDespachoID(id).subscribe(
      (despacho:Despacho) => {
        const {fecha_despacho,estado_despacho,vehiculo_id} = despacho;
        this.EditarDespachoform.
        setValue({fecha_despacho,estado_despacho,vehiculo_id});
       this.despachoSeleccioanda = despacho;
      }
    )
  }



  goBack() {
    this.router.navigate(['./dashboard/despachos']);
  }

  actualizarDespacho(  ){
    this.formSubmitted = true;
      const idData = {
        id: this.despachoSeleccioanda.id,
            ...this.EditarDespachoform.value,
      };
      this.despachosService.actualizarDespacho(idData)
      .subscribe(resp =>{
        if(!this.actualizarDespacho){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Información','Se ha actualizado el registro', 'success');
          return this.goBack();
        };
      },(err) => {
        if (err.error.fecha_despacho){
          this.error = (err.error.fecha_despacho);
          Swal.fire('Error', this.error.toString(), 'error');
        }else if(err.error.estado_despacho){
          this.error = (err.error.estado_despacho);
          Swal.fire('Error', this.error.toString(), 'error');
        }else if(err.error.vehiculo_id){
          this.error = (err.error.vehiculo_id);
          Swal.fire('Error', this.error.toString(), 'error');
        }
      }
    )
  };

  campoNoValido(campo: string): boolean {
    if (this.EditarDespachoform.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;
    }
  }
  
 
}

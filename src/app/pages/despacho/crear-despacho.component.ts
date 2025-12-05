import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Validators, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { VehiculosService } from '../../services/vehiculos.service';
import { ProveedoresService } from '../../services/proveedores.service';
import { Vehiculo } from '../../models/vehiculo.model';
import { DespachosService } from '../../services/despachos.service';
import { UsuarioService } from '../../services/usuario.service';
import { Usuario } from '../../models/usuario.model';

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

  data2: Usuario[];
  public usuarios: Usuario[] = [];

  public error;

  public crearDespachoForm: UntypedFormGroup;

  constructor(
    public despachosService: DespachosService,
    private vehiculosService: VehiculosService,
    private usuariosService: UsuarioService,

    private fb:UntypedFormBuilder,
    private router: Router
  ) {  
    this.data1;
    this.data2;
   }

  ngOnInit(): void {
    
    this.crearDespachoForm = this.fb.group({

      fecha_despacho: [ '', Validators.required],
      estado_despacho: [ '',[Validators.required, ]],
      vehiculo_id:[ '',Validators.required],
      users_id: [ '',Validators.required],

     
    },{    }
    
    );



    this.vehiculosService.getVehiculosDisponibles().subscribe( resp => {
      this.data1 = resp

      this.vehiculos = this.data1
      
    
      return this.vehiculos


    });

    this.usuariosService.getUsuariosDisponibles().subscribe( resp => {
      this.data2 = resp
      console.log(this.data2,'aloja')
      this.usuarios = this.data2
      
      console.log(this.usuarios, 'traigo vehiculos');
      return this.usuarios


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
        console.log('Despacho creado')
        console.log(resp)
        Swal.fire('Completado','Despacho creado con éxito.', 'success');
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

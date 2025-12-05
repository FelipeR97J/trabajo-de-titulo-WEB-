import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import Swal from 'sweetalert2';
import { Validators, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { RecetaService } from '../../services/receta.service';
import { UsuarioService } from '../../services/usuario.service';
import { ProduccionService } from '../../services/produccion.service';
import { DetalleRecetaService } from '../../services/detalle-receta.service';
import { RecetaDetalle } from '../../models/receta-detalle.modal';
import { Usuario } from '../../models/usuario.model';
import { Receta } from '../../models/receta.model';
import { Produccion } from '../../models/produccion.model';

@Component({
  selector: 'app-editar-produccion',
  templateUrl: './editar-produccion.component.html',
  styles: [
  ]
})
export class EditarProduccionComponent implements OnInit {

  public formSubmitted = false;
  data1: Receta[];
  public recetas: Receta[] = [];

  public receta: Receta;

  data2: Usuario[];
  public usuarios: Usuario[] = [];

  data3: RecetaDetalle[];
  public detalles: RecetaDetalle[] = [];

  public error;

  public editarProduccionForm: UntypedFormGroup;


  produccionSeleccionado: Produccion;
  ///Paginacion
  pageSize = 5;
  desde:number = 0;
  hasta:number = 5;
  ///

  constructor(
    public recetaService: RecetaService,
    public usuarioService: UsuarioService,
    private produccionService: ProduccionService,
    private recetaDetalleService: DetalleRecetaService,
    private fb:UntypedFormBuilder,
    private router: Router,
    private activateRoute: ActivatedRoute,
  ) {  
    this.data1;
    this.data2;

    
   }

  ngOnInit(): void {

    this.editarProduccionForm = this.fb.group({
      cantidad_litros: [ '', Validators.required],
      fecha_produccion: [ '',[Validators.required, ]],
      receta_id:[ '',Validators.required],
      users_id:[ '',Validators.required],
      litros_base:[0]
    });

    this.cargarProduccion(this.activateRoute.snapshot.params.id );

    this.recetaService.getRecetasDisponibles().subscribe( resp => {
      this.data1 = resp
      this.recetas = this.data1
      return this.recetas


    });
    
    this.usuarioService.getUsuariosDisponibles().subscribe( resp => {
      this.data2 = resp
      this.usuarios = this.data2
      return this.usuarios
    });

    
  };


  cargarProduccion(id: number){
    this.produccionService.getProduccionID(id).subscribe(
      (produccion:Produccion) => {

        this.editarProduccionForm = this.fb.group({
            cantidad_litros: [ produccion.cantidad_litros, Validators.required],
            fecha_produccion: [ produccion.fecha_produccion,[Validators.required, ]],
            receta_id:[ produccion.receta_id,Validators.required],
            users_id:[ produccion.users_id,Validators.required],
            litros_base: [produccion.receta.litros_base]
        });

        this.produccionSeleccionado = produccion;

        this.cargardetalle(produccion.receta_id);
      }
    )
  }





  actualizarProduccion(  ){
    this.formSubmitted = true;
      const idData = {
        id: this.produccionSeleccionado.id,
        ...this.editarProduccionForm.value,

      }
      this.produccionService.actualizarProduccion(idData)
      .subscribe(resp =>{
        console.log(resp)
        if(!this.actualizarProduccion){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Información','Se ha actualizado el registro', 'success');
          return this.goBack();
        }
      },(err) => 
      {
        console.log(err)
                if (err.error.cantidad_litros){
                  this.error = (err.error.cantidad_litros);
                  Swal.fire('Error', this.error.toString(), 'error');
                }else if (err.error.fecha_produccion){
                  this.error = (err.error.fecha_produccion);
                  Swal.fire('Error', this.error.toString(), 'error');
                }else if (err.error.receta_id){
                  this.error = (err.error.receta_id);
                  Swal.fire('Error', this.error.toString(), 'error');
                }else if (err.error.users_id){
                  this.error = (err.error.users_id);
                  Swal.fire('Error', this.error.toString(), 'error');
                }else if (err.error){
                  this.error = (err.error);
                  Swal.fire('Error', this.error.toString(), 'error');
                }
      }  
    )
  }

  goBack() {
    this.router.navigate(['./dashboard/produccion']);
  }



  cargardetalle(id){
    this.detalles=[]
    if(id){
      this.recetaService.getRecetaID(id).subscribe(
        resp => {
          this.editarProduccionForm.controls['litros_base'].setValue(resp.litros_base)
          this.detalles = resp.detalle
        }
      )
    }
  }


  campoNoValido(campo: string): boolean {
    if (this.editarProduccionForm.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;

    }
  }
  

  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }



}

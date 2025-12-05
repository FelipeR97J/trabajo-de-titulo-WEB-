import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Validators, UntypedFormGroup, UntypedFormBuilder, FormControl } from '@angular/forms';
import { Receta } from '../../models/receta.model';
import { Usuario } from '../../models/usuario.model';
import { Router } from '@angular/router';
import { ProduccionService } from '../../services/produccion.service';
import { RecetaService } from '../../services/receta.service';
import { UsuarioService } from '../../services/usuario.service';
import { DetalleRecetaService } from '../../services/detalle-receta.service';
import { RecetaDetalle } from '../../models/receta-detalle.modal';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-crear-produccion',
  templateUrl: './crear-produccion.component.html',
  styles: [
  ]
})
export class CrearProduccionComponent implements OnInit {

  public formSubmitted = false;
  data1: Receta[];
  public recetas: Receta[] = [];

  public receta: Receta;

  data2: Usuario[];
  public usuarios: Usuario[] = [];

  data3: RecetaDetalle[];
  public detalles: RecetaDetalle[] = [];
  public error;

  public crearProduccionForm: UntypedFormGroup;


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
    private router: Router
  ) {  
    this.data1;
    this.data2;

    
   }

  ngOnInit(): void {

    this.crearProduccionForm = this.fb.group({

      cantidad_litros: [ 0, Validators.required],
      fecha_produccion: [ '',[Validators.required, ]],
      receta_id:[ '',Validators.required],
      users_id:[ '',Validators.required],
      litros_base: [0]
     
    },{    }
    
    );



    this.recetaService.getRecetasDisponibles().subscribe( resp => {
      this.data1 = resp
      console.log(this.data1,'aloja')
      this.recetas = this.data1
      
      console.log(this.recetas, 'traigo recetas');
      return this.recetas


    });
    
    this.usuarioService.getUsuariosDisponibles().subscribe( resp => {
      this.data2 = resp
      console.log(this.data2,'aloja')
      this.usuarios = this.data2
      
      console.log(this.usuarios, 'traigo usuarios');
      return this.usuarios


    });



    console.log(this.receta)

    
  };





  crearProduccion(){
    this.formSubmitted = true;
    console.log(this.crearProduccionForm.value);
    if (this.crearProduccionForm.invalid){
      return;
    }else{

      this.produccionService.CrearProduccion(this.crearProduccionForm.value)
      .subscribe( resp => {
        console.log('Producción creada')
        console.log(resp)
        Swal.fire('Aviso','Producción creada con exito.', 'success');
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
    this.router.navigate(['./dashboard/produccion']);
    
  }



  cargardetalle(id: number){
    this.detalles=[]
    if(id){
      this.recetaService.getRecetaID(id).subscribe(
        resp => {
          this.crearProduccionForm.controls['litros_base'].setValue(resp.litros_base)
         console.log(resp, resp.detalle)
          this.detalles = resp.detalle
          
        }
      )
    }
    
  }


  campoNoValido(campo: string): boolean {
    if (this.crearProduccionForm.get(campo).invalid && this.formSubmitted){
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

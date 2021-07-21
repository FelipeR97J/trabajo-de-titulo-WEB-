import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TipoProducto } from 'src/app/models/tipo-producto.model';
import { TipoproductoService } from 'src/app/services/tipoproducto.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-product',
  templateUrl: './editar-product.component.html',
  styles: [
  ]
})
export class EditarProductComponent implements OnInit {
  public EditarTipoProducto: FormGroup;
  public tipoProductoSeleccionado: TipoProducto;
  public formSubmitted = false;
  public error;

  constructor(
              private fb:FormBuilder,
              private tipoProductoService: TipoproductoService,
              private router: Router,
              private activateRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {

    console.log(this.activateRoute.snapshot.params.id, 'aca')
    
    this.cargarTipoProducto(this.activateRoute.snapshot.params.id)
    
    this.EditarTipoProducto = this.fb.group({

        nombre: ['', Validators.required],
        descripcion: ['', Validators.required],
      },{    }
    );


    var textarea = document.querySelector('textarea');

    textarea.addEventListener('keydown', autosize);
                  
    function autosize(){
      var el = this;
      setTimeout(function(){
        el.style.cssText = 'height:auto; padding:0';
        // for box-sizing other than "content-box" use:
        // el.style.cssText = '-moz-box-sizing:content-box';
        el.style.cssText = 'height:' + el.scrollHeight + 'px';
      },0);
    }
  };



  cargarTipoProducto(id: number){
    this.tipoProductoService.getTipoProductoID(id).subscribe(

      (tipoProducto:TipoProducto) => {
        console.log(tipoProducto.nombre)
        const {nombre,descripcion} = tipoProducto;
        
        this.EditarTipoProducto.
        setValue({nombre,descripcion});
       this.tipoProductoSeleccionado = tipoProducto;
      },      (err)=>{
        if (err.status === 404){
          return this.goBack();
        }
      }
      
    )
  }




  actualizarTipoProducto(  ){
    this.formSubmitted = true;

      const idData = {
        id: this.tipoProductoSeleccionado.id,
            ...this.EditarTipoProducto.value,
      };

      this.tipoProductoService.actualizarTipoProducto(idData)
      .subscribe(resp =>{
        console.log(resp)
        if(!this.actualizarTipoProducto){
          Swal.fire('Error','Upps!, algo salio mal', 'error');
        }{
          Swal.fire('Información','Se ha actualizado el registro', 'success');
          return this.goBack();
        };
  
      },(err) => {
        if (err.error){
          this.error = (err.error);
          Swal.fire('Error', this.error.toString(), 'error');
        } 
        // console.warn(err.nom_cargo,'que cae');
        // Swal.fire('Error',err.messages, 'error');
      }
    )
  };
  goBack() {
    this.router.navigate(['./dashboard/tipoProducto']);
    
  }


  // campoNoValido(campo: string): boolean {
  //   if (
  //     this.EditarTipoProducto.get(campo).invalid && 
  //     this.formSubmitted ){
  //     return true;
  //   } else{
  //     return false;

  //   }
  // };
}


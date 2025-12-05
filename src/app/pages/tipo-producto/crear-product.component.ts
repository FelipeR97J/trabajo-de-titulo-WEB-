import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TipoProducto } from 'src/app/models/tipo-producto.model';
import { TipoproductoService } from 'src/app/services/tipoproducto.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-product',
  templateUrl: './crear-product.component.html',
  styles: [
  ]
})
export class CrearProductComponent implements OnInit {

  public formSubmitted = false;
  public error;
  data: TipoProducto[];

  form: UntypedFormGroup;

  constructor(private fb: UntypedFormBuilder,
    private tipoProductoService: TipoproductoService,
    private router: Router) {
    this.data; 
  }

  public crearTipoProducto = this.fb.group({
    nombre: ['', [Validators.required, ]],
    descripcion:  [''],

  },{
   
    
  });

  ngOnInit(): void {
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
  }


  crearTipoProducto1(){
    this.formSubmitted = true;
    console.log(this.crearTipoProducto.value);

    if (this.crearTipoProducto.invalid){

      return;
    }else{
      this.tipoProductoService.CrearTipoProducto(this.crearTipoProducto.value)
      .subscribe( resp => {
        console.log('Tipo producto creado')
        console.log(resp)
        Swal.fire('Completado','Tipo producto creado con éxito.', 'success');
        return this.goBack();
      }, (err) => {
          if (err.error){
            this.error = (err.error);
            Swal.fire('Error', this.error.toString(), 'error');
          }
        }
      );
    }
  };

  goBack() {
    this.router.navigate(['./dashboard/tipoProducto']);
    
  };
  
  campoNoValido(campo: string): boolean {
    if (
      this.crearTipoProducto.get(campo).invalid && 
      this.formSubmitted ){
      return true;
    } else{
      return false;
    }
  };
}

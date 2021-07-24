import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UsuarioService } from '../../services/usuario.service';

import Swal from 'sweetalert2';
import { Cargo } from 'src/app/models/cargo.model';
import { Usuario } from 'src/app/models/usuario.model';
import { BusquedasService } from '../../services/busquedas.service';
import { PedidosService } from '../../services/pedidos.service';
import { Pedido } from '../../models/pedido.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: [ './register.component.css' ]
})
export class RegisterComponent   {

  public formSubmitted = false;
  public errorCorreo;
  data1: Pedido[];
  public seguimiento: Pedido[] = [];

  constructor(public busquedasService:BusquedasService,
              public pedidosService: PedidosService, 
    ) 
    { this.data1   }

    
  // public registerForm = this.fb.group({
  // },{

  // });

  ngOnInit(): void {


  }
  
    







  
  buscar( termino:number
    ){
      // if(termino.length === 0){
      //   return this.facturas = this.facturasTemp;
      // }
      // console.log(termino)
      this.busquedasService.seguimiento('seguimiento', termino).subscribe( resp => 
        {
          this.seguimiento = resp;
        }
      )
    }
}

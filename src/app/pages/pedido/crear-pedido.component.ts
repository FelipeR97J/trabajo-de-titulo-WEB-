import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Validators, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Cliente } from '../../models/cliente.model';
import { PedidosService } from '../../services/pedidos.service';
import { ClientesService } from '../../services/clientes.service';

@Component({
  selector: 'app-crear-pedido',
  templateUrl: './crear-pedido.component.html',
  styles: [
  ]
})
export class CrearPedidoComponent implements OnInit {

  public formSubmitted = false;
  data1: Cliente[];
  public clientes: Cliente[] = [];

  public error;

  public crearPedidoForm: UntypedFormGroup;

  constructor(
    public pedidosService: PedidosService,
    private clientesService: ClientesService,

    private fb:UntypedFormBuilder,
    private router: Router
  ) {  
    this.data1;

   }

  ngOnInit(): void {
    
    this.crearPedidoForm = this.fb.group({

      fecha_pedido: [ '', Validators.required],
      destino: [ '',[Validators.required, ]],
      estado:[ 'Emitido',Validators.required],
      cliente_id:[ '',Validators.required],

     
    },{    }
    
    );



    this.clientesService.getClientesDisponibles().subscribe( resp => {
      this.data1 = resp
      console.log(this.data1,'aloja')
      this.clientes = this.data1
      
      console.log(this.clientes, 'traigo vehiculos');
      return this.clientes


    });


  

    
  };





  crearPedido(){
    this.formSubmitted = true;
    console.log(this.crearPedidoForm.value);
    if (this.crearPedidoForm.invalid){
      return;
    }else{

      this.pedidosService.CrearPedido(this.crearPedidoForm.value)
      .subscribe( resp => {
        console.log('Pedido creada')
        console.log(resp)
        Swal.fire('Aviso','Pedido creado con exito.', 'success');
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
    this.router.navigate(['./dashboard/pedidos']);
    
  }


  campoNoValido(campo: string): boolean {
    if (this.crearPedidoForm.get(campo).invalid && this.formSubmitted){
      return true;
    } else{
      return false;

    }
  }
  





}

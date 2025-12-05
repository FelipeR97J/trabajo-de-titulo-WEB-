import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Validators, UntypedFormBuilder, UntypedFormArray } from '@angular/forms';
import { Pedido } from '../../models/pedido.model';
import { Producto } from '../../models/producto.model';
import { Cliente } from '../../models/cliente.model';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductosService } from '../../services/productos.service';
import { PedidosService } from '../../services/pedidos.service';
import { ClientesService } from '../../services/clientes.service';
import { DetallePedidoService } from '../../services/detalle-pedido.service';
import { Despacho } from '../../models/despacho.model';
import { DespachosService } from '../../services/despachos.service';

@Component({
  selector: 'app-crear-detalle-pedido',
  templateUrl: './crear-detalle-pedido.component.html',
  styles: [
  ]
})
export class CrearDetallePedidoComponent implements OnInit {

  public formSubmitted = false;
  public pedidoSeleccioanda: Pedido;

  data: Producto[];
  data1: Cliente[];
  data2: Despacho[];

  public productos: Producto[] = [];
  public clientes: Cliente[] = [];
  public despachos: Despacho[] = [];
  public almacenarID;
  public error;


form = this.fb.group({

  detalle:this.fb.array([
    ])
})

formC = this.fb.group({

  fecha_pedido: [ '', Validators.required],
  destino: [ '',[Validators.required, ]],
  estado:[ '',Validators.required],
  cliente_id:[ '',Validators.required],
})


  constructor(  private fb: UntypedFormBuilder,
                private router: Router,
                private activateRoute: ActivatedRoute,
                private productosService: ProductosService,
                public pedidosService: PedidosService,
                public clientesService: ClientesService,
                public despachosService: DespachosService,
                public detallePedidoService: DetallePedidoService, ) 
                
  { this.data; 
    this.almacenarID;
  
  }

  ngOnInit(): void { 
    this.cargarPedido(this.activateRoute.snapshot.params.id )
    this.almacenarID= this.activateRoute.snapshot.params.id 
    this.productosService.getProductosDisponibles().subscribe( resp => {
      this.data = resp
      console.log(this.data,'aloja')
      this.productos = this.data
      
      console.log(this.productos, 'traigo insumos');
      return this.productos


    });

    this.clientesService.getClientesDisponibles().subscribe( resp => {
      this.data1 = resp
      this.clientes = this.data1      
      return this.clientes
    })

    this.despachosService.getDespachosDisponibles().subscribe( resp => {
      this.despachos = resp;
      console.log(resp)
      return this.despachos
    })


   };

   
get detalle(){
  return this.form.controls["detalle"] as UntypedFormArray;
}



AgregarIngrediente(){
  console.log(this.almacenarID)
  const detalleForm = this.fb.group({
    pedido_id:[this.almacenarID, Validators.required],
    despacho_id:['', Validators.required],
    producto_id:['', Validators.required],
    cantidad:['', Validators.required],
  });
  this.detalle.push(detalleForm);
}

QuitarIngrediente(i: number){
  this.detalle.removeAt(i)
}

cargarPedido(id: number){
  this.pedidosService.getPedidoID(id).subscribe(
    (pedido:Pedido) => {



      const {fecha_pedido,destino,estado,cliente_id} = pedido;
      // console.log(rut, nombre,email,cargo_id)
      this.formC.
      setValue({fecha_pedido,destino,estado,cliente_id});
     this.pedidoSeleccioanda = pedido;
    }
  )
}

goBack() {
  this.router.navigate(['./dashboard/pedidos']);
  
}

crearDetalle(){
  this.formSubmitted = true;
  console.log(this.form.value.detalle,"que sucede aqui");

  if (this.form.invalid){
    return;
  }else{
    let detalleLength = this.form.value.detalle.length
   
    this.form.value.detalle.forEach(ingrediente => {
      if (ingrediente != this.form.value.detalle[detalleLength - 1]){
        this.detallePedidoService.CrearDetalle(ingrediente).subscribe( resp => {
          console.log('Detalle creado')
          console.log(resp)
 
          return this.goBack();
        }, (err) => {
          // return this.goBack();
            if (err){
              this.error = (err);
          
            }
          }
        )
        
      }else{
        this.detallePedidoService.CrearDetalle(ingrediente).subscribe( resp => {
          console.log('Detalle creado')
          console.log(resp)
          Swal.fire('Completado','Detalle creado con éxito.', 'success');
          return this.goBack();
        }, (err) => {
          // return this.goBack();
            if (err.error.pedido_id){
              this.error = (err.error.pedido_id);
              Swal.fire('Error', this.error.toString(), 'error');
            
            }
          }
        )
      }
      

    });

  }
}




}

import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Cliente } from 'src/app/models/cliente.model';
import { BusquedasService } from 'src/app/services/busquedas.service';
import { ClientesService } from 'src/app/services/clientes.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.component.html',
  styles: [
  ]
})
export class ClientesComponent implements OnInit {

  data: Cliente[];
  public cargando: boolean =true;
  current_cliente: Cliente;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;


  constructor(private clientesService: ClientesService,
              private busquedasService: BusquedasService) { this.data; }
    public totalClientes: number= 0;
    public clientes:     Cliente[] = [];
    public clientesTemp: Cliente[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.clientesService.getClientes().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.clientes = this.data;
      this.clientesTemp = this.data;
      this.totalClientes = this.data.length;
      this.cargando = false;
      
      console.log(this.clientes, 'traigo usuarios');
      console.log(this.totalClientes,'traigo la cantidad')
        
    })
  }
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.clientes = this.clientesTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('clientes', termino).subscribe( resp => 
        {
          this.clientes = resp;
        }
      )
  }

  eliminarCliente( cliente: Cliente){
    
    // if(cargo.id === this.usuarioService.iduser){
    //   return Swal.fire('Error', 'No puedes eliminarte a ti mismo', 'error');
    // }
    Swal.fire({
      title: '¿Estás seguro?',
      text: `Estás a punto de ${cliente.deleted_at ? 'activar' : 'desactivar' } a ${ cliente.nombre } ${ cliente.apellido }`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'Cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.clientesService.eliminarCliente(cliente).subscribe(
          resp => {
            if (resp.status == 0){ 
              this.ngOnInit();
              Swal.fire('Cliente Activado',
              ` ${cliente.nombre} ${cliente.apellido} fue activado correctamente.`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Cliente Desactivado',
              `${cliente.nombre} ${cliente.apellido} fue desactivado correctamente.`,
              'warning'
              );
            }

          }        
        );
      }(err) => {
        console.log(err)
      }
    })
  }

  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }
}

import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Proveedor } from 'src/app/models/proveedor.model';
import { BusquedasService } from 'src/app/services/busquedas.service';
import { ProveedoresService } from 'src/app/services/proveedores.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-proveedores',
  templateUrl: './proveedores.component.html',
  styles: [
  ]
})
export class ProveedoresComponent implements OnInit {
  data: Proveedor[];
  public cargando: boolean =true;
  current_proveedore: Proveedor;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;


  constructor(private proveedoresService: ProveedoresService,
              private busquedasService: BusquedasService) { this.data; }
    public totalProveedores: number= 0;
    public proveedores: Proveedor[] = [];
    public proveedoresTemp: Proveedor[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.proveedoresService.getProveedores().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.proveedores = this.data;
      this.proveedoresTemp = this.data;
      this.totalProveedores = this.data.length;
      this.cargando = false;
      
      console.log(this.proveedores, 'traigo usuarios');
      console.log(this.totalProveedores,'traigo la cantidad')
        
    })
  };

  buscar( termino:string)
  {
    if(termino.length === 0){
      return this.proveedores = this.proveedoresTemp;
    }
    console.log(termino)
    this.busquedasService.buscar('proveedores', termino).subscribe( resp => 
      {
        this.proveedores = resp;
      }
    )
  };


  eliminarProveedor( proveedor: Proveedor){
    

    Swal.fire({
      title: 'Estás seguro?',
      text: `Estas a punto de${proveedor.deleted_at ? 'activar' : 'desactivar' } a ${ proveedor.nombre }`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No, cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.proveedoresService.eliminarProveedor(proveedor).subscribe(
          resp => {
            if (resp.status == 0){
              this.ngOnInit();
              Swal.fire('Cargo Activado',
              `El proveedor: ${proveedor.nombre} fue activado correctamente`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Proveedor Desactivado',
              `${proveedor.nombre} fue desactivado correctamente.`,
              'warning'
              );
            }

          }        
        );
      }(err) => {console.log(err)}
    })
  };

  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }
  
}

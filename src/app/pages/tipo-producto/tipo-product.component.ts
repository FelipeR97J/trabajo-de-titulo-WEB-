import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { TipoProducto } from 'src/app/models/tipo-producto.model';
import { BusquedasService } from 'src/app/services/busquedas.service';
import { TipoproductoService } from 'src/app/services/tipoproducto.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-tipo-product',
  templateUrl: './tipo-product.component.html',
  styles: [
  ]
})
export class TipoProductComponent implements OnInit {
  
  data: TipoProducto[];
  public cargando: boolean =true;
  current_tipoPorducto: TipoProducto;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;


  constructor(private tipoproductoService: TipoproductoService,
              private busquedasService: BusquedasService) { this.data; }
    public totalTipoProducto: number= 0;
    public tipoProductos: TipoProducto[] = [];
    public tipoProductosTemp: TipoProducto[] = [];


  ngOnInit(): void {
    this.cargando = true;

    this.tipoproductoService.getTipoProducto().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.tipoProductos = this.data;
      this.tipoProductosTemp = this.data;
      this.totalTipoProducto = this.data.length;
      this.cargando = false;
      
      console.log(this.tipoProductosTemp, 'traigo tipo producto');
      console.log(this.totalTipoProducto,'traigo la cantidad')
        
    })
  }


  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.tipoProductos = this.tipoProductosTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('tipoproductos', termino).subscribe( resp => 
        {
          this.tipoProductos = resp;
        }
        )
    };





    eliminarTipoProducto( tipoProducto: TipoProducto){
    

    Swal.fire({
      title: 'Estás seguro?',
      text: `Estas a punto de ${tipoProducto.deleted_at ? 'activar' : 'desactivar' } el : ${ tipoProducto.nombre }`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No, cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.tipoproductoService.eliminarTipoProducto(tipoProducto).subscribe(
          resp => {
            if (resp.status == 0){ 
              this.ngOnInit();
              Swal.fire('Tipo producto Activado',
              `El cargo: ${tipoProducto.nombre} fue activado correctamente`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Tipo producto Desactivado',
              `${tipoProducto.nombre} fue desactivado correctamente.`,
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

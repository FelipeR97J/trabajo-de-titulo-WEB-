import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Producto } from 'src/app/models/producto.model';
import { BusquedasService } from 'src/app/services/busquedas.service';
import { ProductosService } from 'src/app/services/productos.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-productos',
  templateUrl: './productos.component.html',
  styles: [
  ]
})
export class ProductosComponent implements OnInit {
  data: Producto[];
  public cargando: boolean =true;
  current_producto: Producto;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;


  constructor(private productosService: ProductosService,
              private busquedasService: BusquedasService) { this.data; }
    public totalProductos: number= 0;
    public productos: Producto[] = [];
    public productosTemp: Producto[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.productosService.getProductos().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.productos = this.data;
      this.productosTemp = this.data;
      this.totalProductos = this.data.length;
      this.cargando = false;
      
      console.log(this.productos, 'traigo usuarios');
      console.log(this.totalProductos,'traigo la cantidad')
        
    })
  };
  
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.productos = this.productosTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('productos', termino).subscribe( resp => 
        {
          this.productos = resp;
        }
        )
    };

  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  };

  
  eliminarProducto( producto: Producto){
    

    Swal.fire({
      title: 'Estás seguro?',
      text: `Estas a punto de${producto.deleted_at ? 'activar' : 'desactivar' } el ${ producto.nom_producto }`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No, cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.productosService.eliminarProducto(producto).subscribe(
          resp => {
            if (resp.status == 0){
              this.ngOnInit();
              Swal.fire('Producto Activado',
              `El proveedor: ${producto.nom_producto} fue activado correctamente`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Producto Desactivado',
              `${producto.nom_producto} fue desactivado correctamente.`,
              'warning'
              );
            }

          }        
        );
      }(err) => {console.log(err)}
    })
  };
}

import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Factura } from 'src/app/models/factura.model';
import { BusquedasService } from 'src/app/services/busquedas.service';
import { FacturasService } from 'src/app/services/facturas.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-facturas',
  templateUrl: './facturas.component.html',
  styles: [
  ]
})
export class FacturasComponent implements OnInit {

  data: Factura[];
  public cargando: boolean =true;
  current_factura: Factura;
  crud_operation = {is_new:false, is_visible: false}

  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;


  constructor(private facturasService: FacturasService,
              private busquedasService: BusquedasService) { this.data; }
    public totalFacturas: number= 0;
    public facturas:     Factura[] = [];
    public facturasTemp: Factura[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.facturasService.getFacturas().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.facturas = this.data;
      this.facturasTemp = this.data;
      this.totalFacturas = this.data.length;
      this.cargando = false;
      
      console.log(this.facturas, 'traigo usuarios');
      console.log(this.totalFacturas,'traigo la cantidad')
        
    })
  }
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.facturas = this.facturasTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('facturas', termino).subscribe( resp => 
        {
          this.facturas = resp;
        }
      )
    }
    
  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }

  
  eliminarFactura( factura: Factura){
    

    Swal.fire({
      title: 'Estás seguro?',
      text: `Estas a punto de ${factura.deleted_at ? 'activar' : 'desactivar' } la factura con folio: #${ factura.folio } asociada al proveedor "${factura.proveedor.nombre}"`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No, cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.facturasService.eliminarFactura(factura).subscribe(
          resp => {
            if (resp.status == 0){ 
              this.ngOnInit();
              Swal.fire('Factura Activada',
              `Factura con folio #${factura.folio}  fue activado correctamente`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Factura Desactivada',
              `Factura con folio #${factura.folio} fue desactivado correctamente.`,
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

}

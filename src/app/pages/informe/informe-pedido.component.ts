import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Pedido } from '../../models/pedido.model';
import { PageEvent } from '@angular/material/paginator';
import { BusquedasService } from '../../services/busquedas.service';
import { PedidosService } from '../../services/pedidos.service';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { textShadow } from 'html2canvas/dist/types/css/property-descriptors/text-shadow';

@Component({
  selector: 'app-informe-pedido',
  templateUrl: './informe-pedido.component.html',
  styles: [
  ]
})
export class InformePedidoComponent implements OnInit {

  data: Pedido[];
  public cargando: boolean =true;
  current_pedido: Pedido;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 20;
  desde:number = 0;
  hasta:number = 20;


  constructor(private pedidosService: PedidosService,
              private busquedasService: BusquedasService) { this.data; }
    public totalPedidos: number= 0;
    public pedidos: Pedido[] = [];
    public PedidosTemp: Pedido[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.pedidosService.getInformePedido().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.pedidos = this.data;
      this.PedidosTemp = this.data;
      this.totalPedidos = this.data.length;
      this.cargando = false;
      
      console.log(this.pedidos, 'traigo usuarios');
      console.log(this.totalPedidos,'traigo la cantidad')
        
    })
  }
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.pedidos = this.PedidosTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('pedidos', termino).subscribe( resp => 
        {
          this.pedidos = resp;
        }
        )
    }


    public downloadPDF() {
      // Extraemos el
      const DATA = document.getElementById('tblInformePedidos');
      const doc = new jsPDF('p', 'pt', 'a4');
      doc.setFontType("bolditalic");
      doc.setTextColor(50);
      doc.text('Informe de Pedidos', 210, 25);
      const options = {
        background: 'white',
        scale: 3
      };
      html2canvas(DATA, options).then((canvas) => {
  
        const img = canvas.toDataURL('image/PNG');
  
        // Add image Canvas to PDF
        const bufferX = 15;
        const bufferY = 40;
        const imgProps = (doc as any).getImageProperties(img);
        const pdfWidth = doc.internal.pageSize.getWidth() - 2 * bufferX;
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        doc.addImage(img, 'PNG', bufferX, bufferY, pdfWidth, pdfHeight, undefined, 'FAST');
        return doc;
      }).then((docResult) => {
        docResult.save(`${new Date().toISOString()}_pedidos.pdf`);
      });
    }
}

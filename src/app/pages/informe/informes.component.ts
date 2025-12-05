import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Producto } from '../../models/producto.model';
import { PageEvent } from '@angular/material/paginator';
import { ProductosService } from '../../services/productos.service';
import { BusquedasService } from '../../services/busquedas.service';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-informes',
  templateUrl: './informes.component.html',
  styles: [
  ]
})
export class InformesComponent implements OnInit {

  data: Producto[];
  public cargando: boolean =true;
  current_producto: Producto;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 10;
  desde:number = 0;
  hasta:number = 20;


  constructor(private productosService: ProductosService,
              private busquedasService: BusquedasService) { this.data; }
    public totalProductos: number= 0;
    public productos: Producto[] = [];
    public productosTemp: Producto[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.productosService.getInformeProducto().subscribe( resp => {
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

    public downloadPDF() {
      // Extraemos el
      const DATA = document.getElementById('tblInformeProductos');
      const doc = new jsPDF('p', 'pt', 'a4');
      doc.setFontType("bolditalic");
      doc.setTextColor(50);
      doc.text('Informe de Productos', 210, 25);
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
        docResult.save(`${new Date().toISOString()}_productos.pdf`);
      });
    }
}

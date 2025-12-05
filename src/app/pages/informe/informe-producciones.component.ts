import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Produccion } from '../../models/produccion.model';
import { PageEvent } from '@angular/material/paginator';
import { ProduccionService } from '../../services/produccion.service';
import { BusquedasService } from '../../services/busquedas.service';
import { DatePipe } from '@angular/common';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-informe-producciones',
  templateUrl: './informe-producciones.component.html',
  styles: [
  ]
})
export class InformeProduccionesComponent implements OnInit {

  data: Produccion[];
  public cargando: boolean =true;
  current_produccion: Produccion;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;


  constructor(private produccionService: ProduccionService,
              private busquedasService: BusquedasService) { this.data; }
    public totalProduccion : number= 0;
    public producciones:     Produccion[] = [];
    public ProduccionTemp: Produccion[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.produccionService.getInformeProduccion().subscribe( resp => {
      this.data = resp

      this.producciones = this.data;
      this.ProduccionTemp = this.data;
      this.totalProduccion = this.data.length;
      this.cargando = false;
      

        
    })
  }
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.producciones = this.ProduccionTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('producciones', termino).subscribe( resp => 
        {
          this.producciones = resp;
        }
      )
    }

    public downloadPDF() {
      // Extraemos el
      const DATA = document.getElementById('tblInformeProducciones');
      const doc = new jsPDF('p', 'pt', 'a4');
      doc.setFontType("bolditalic");
      doc.setTextColor(50);
      doc.text('Informe de Producciones', 210, 25);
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
        docResult.save(`${new Date().toISOString()}_producciones.pdf`);
      });
    }

}

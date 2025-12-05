import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Swal from 'sweetalert2';
import { Insumo } from '../../models/insumo.model';
import { BusquedasService } from '../../services/busquedas.service';
import { InsumosService } from '../../services/insumos.service';

@Component({
  selector: 'app-informe-insumo',
  templateUrl: './informe-insumo.component.html',
  styles: [
  ]
})
export class InformeInsumoComponent implements OnInit {

  data: Insumo[];
  public cargando: boolean =true;
  current_insumo: Insumo;
  crud_operation = {is_new:false, is_visible: false}

  pageSize = 20;
  desde:number = 0;
  hasta:number = 20;

  constructor(private insumosService: InsumosService,
              private busquedasService: BusquedasService) { this.data; }
    public totalInsumos: number= 0;
    public insumos: Insumo[] = [];
    public insumosTemp: Insumo[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.insumosService.getInformeInsumo().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.insumos = this.data;
      this.insumosTemp = this.data;
      this.totalInsumos = this.data.length;
      this.cargando = false;
      
      console.log(this.insumos, 'traigo usuarios');
      console.log(this.totalInsumos,'traigo la cantidad')
        
    })
  }
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.insumos = this.insumosTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('insumos', termino).subscribe( resp => 
        {
          this.insumos = resp;
        }
        )
  }
  public downloadPDF() {
    // Extraemos el
    const DATA = document.getElementById('tblInformeInsumos');
    const doc = new jsPDF('p', 'pt', 'a4');
    doc.setFontType("bolditalic");
    doc.setTextColor(50);
    doc.text('Informe de Insumos', 210, 25);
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
      docResult.save(`${new Date().toISOString()}_insumos.pdf`);
    });
  }
  
}

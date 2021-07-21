import { Component, OnInit } from '@angular/core';
import { ModalFacturaService } from '../../services/modal-factura.service';

@Component({
  selector: 'app-modal-factura',
  templateUrl: './modal-factura.component.html',
  styles: [
  ]
})
export class ModalFacturaComponent implements OnInit {



  constructor(public modalFacturaService: ModalFacturaService ) { }

  ngOnInit(): void {
  }

  cerrarModal(){
    this.modalFacturaService.cerrarModal();
  }
}

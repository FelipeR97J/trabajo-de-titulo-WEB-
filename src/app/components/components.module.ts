import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'

// import { ChartsModule } from 'ng2-charts';
import { NgChartsModule } from 'ng2-charts';
import { IncrementadorComponent } from './incrementador/incrementador.component';
import { DonaComponent } from './dona/dona.component';
import { ModalFacturaComponent } from './modal-factura/modal-factura.component';

import {  ReactiveFormsModule } from '@angular/forms';
import { ModalRecetaComponent } from './modal-receta/modal-receta.component';
import { ModalPedidoComponent } from './modal-pedido/modal-pedido.component';

@NgModule({
  declarations: [
    IncrementadorComponent,
    DonaComponent,
    ModalFacturaComponent,
    ModalRecetaComponent,
    ModalPedidoComponent
  ],
  exports: [
    IncrementadorComponent,
    DonaComponent,
    ModalFacturaComponent,
    ModalRecetaComponent,
    ModalPedidoComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    NgChartsModule,
    ReactiveFormsModule
  ]
})
export class ComponentsModule { }

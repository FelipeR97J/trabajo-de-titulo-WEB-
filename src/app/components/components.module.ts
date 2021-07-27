import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'

import { ChartsModule } from 'ng2-charts';

import { IncrementadorComponent } from './incrementador/incrementador.component';
import { DonaComponent } from './dona/dona.component';
import { ModalFacturaComponent } from './modal-factura/modal-factura.component';

import {  ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    IncrementadorComponent,
    DonaComponent,
    ModalFacturaComponent
  ],
  exports: [
    IncrementadorComponent,
    DonaComponent,
    ModalFacturaComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ChartsModule,
    ReactiveFormsModule
  ]
})
export class ComponentsModule { }

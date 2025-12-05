import { Component } from '@angular/core';
import { ChartData } from 'chart.js';

@Component({
  selector: 'app-grafica1',
  templateUrl: './grafica1.component.html',
  styles: []
})
export class Grafica1Component {

  public data1: ChartData<'doughnut'> = {
    labels: ['Pan', 'Refresco', 'Tacos'],
    datasets: [
      {
        data: [10, 15, 40],
        backgroundColor: ['#6857E6', '#009FEE', '#F02059']
      }
    ]
  };

}

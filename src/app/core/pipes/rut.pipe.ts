// import { Pipe, PipeTransform } from '@angular/core';

// @Pipe({
//   name: 'rut'
// })
// export class RutPipe implements PipeTransform {

//   transform(val: string): string {
//     if (val !== undefined && val !== null) {
//       let rut = val.replace(/[.-]/g, '')
//       .replace(/^(\d{1,2})(\d{3})(\d{3})(\w{1})$/, '$1.$2.$3-$4');
//       return rut;
//     } else {
//       return '';
//     }
//   }
// }
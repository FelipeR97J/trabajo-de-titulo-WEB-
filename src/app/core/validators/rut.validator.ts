import { AbstractControl, FormGroup } from "@angular/forms";
export function ValidateRut(control: AbstractControl) {
  let rut = control.value;
  var x_rut = rut.split('.').join('');
  x_rut = x_rut.split('-').join('');
  x_rut = x_rut.split(',').join('');
  x_rut = x_rut.split('/').join('');
  x_rut = x_rut.split('_').join('');
  x_rut = x_rut.split('—').join('');
  x_rut = [x_rut.slice(0, x_rut.length - 1), '-', x_rut.slice(x_rut.length - 1)].join('');
  var rut_split = x_rut.split('-');
  var k = 2;
  var total = 0;
  for (let i = rut_split[0].length - 1; i >= 0; i--) {
    if (k > 7) {
      k = 2;
    }
    total += (k * rut_split[0][i]);
    k += 1;
  }
  var resto = total % 11;
  var verificador = 11 - resto;
  var x_verificador = verificador == 10 ? 'K' : verificador == 11 ? 0 : verificador;
  let parsVerificador = isNaN(rut_split[1]) ? rut_split[1].toUpperCase() : rut_split[1] 
  if (parsVerificador == x_verificador) {
    return null;
  } else {
    return { validateRut: true };
  }
  return null;
}
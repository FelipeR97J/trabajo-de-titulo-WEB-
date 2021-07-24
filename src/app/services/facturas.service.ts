import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FacturaForm } from '../interfaces/factura-form.interface';
import { environment } from '../../environments/environment';
import { Factura } from '../models/factura.model';
const base_url = environment.base_url;
@Injectable({
  providedIn: 'root'
})
export class FacturasService {

  constructor(private http: HttpClient,
    private router: Router ) {}

  getFacturas(){
    return this.http.get<any>(`${base_url}/facturas`)
  }

  CrearFactura(formData: FacturaForm){
    return this.http.post<any>(`${base_url}/facturas`,formData)
  }

  getFacturaID( id: number ){
    return this.http.get<any>(`${base_url}/facturas/${id}`
    )
  };

  eliminarFactura(Factura: Factura){
    return this.http.delete<any>(`${base_url}/facturas/${Factura.id}`) 
  }

  actualizarFactura( factura: Factura){
    return this.http.put(`${base_url}/facturas/${factura.id}`,factura
    );
  };
}

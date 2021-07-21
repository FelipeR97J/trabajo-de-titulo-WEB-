import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';



const base_url = environment.base_url;

import { DetalleFForm } from '../interfaces/detalleF-form.interface';
import { FacturaDetalle } from '../models/factura-detalle.moda';

@Injectable({
  providedIn: 'root'
})
export class DetalleFacturaService {

  constructor(private http: HttpClient,
    private router: Router ) {}



  
  CrearDetalle(formData: DetalleFForm){
    return this.http.post<any>(`${base_url}/detallefacturas`,formData)
  }

  getDetalleFacturaID( id: number ){
    return this.http.get<any>(`${base_url}/detallefacturas/${id}`
    )
  };

  eliminarDetalleFactura(facturaDetalle: FacturaDetalle){
    return this.http.delete<any>(`${base_url}/detallefacturas/${facturaDetalle.factura_id}/${facturaDetalle.insumo_id}`)
    
  }


  actualizarDetalle( facturaDetalle: FacturaDetalle){
    
    return this.http.put(`${base_url}/detallefacturas/${facturaDetalle.factura_id}/${facturaDetalle.insumo_id}`,facturaDetalle
    );
  };
}

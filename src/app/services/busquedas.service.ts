import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';
import { tap, map, catchError } from 'rxjs/operators'; 

const base_url = environment.base_url;


@Injectable({
  providedIn: 'root'
})
export class BusquedasService {

  constructor(private http: HttpClient) { }


  get token(): string {
    return localStorage.getItem('token') ||  '';
  }

  buscar(
    tipo:'usuarios'|'cargos'|'producciones'|'proveedores'|
        'insumos'|'recetas'|'productos'|
        'almacenajes'|'clientes'|'facturas'|'pedidos'|'vehiculos'|
        'despachos'|'unidades'|'categorias'|'producciones'|'tipoproductos',
    termino:string
  ){
    return this.http.get<any[]>(`${base_url}/${tipo}/search/${termino}`).pipe(map( (resp: any) => resp))
   }

   
  seguimiento(
    tipo:'seguimiento',
    termino:number
  ){
    return this.http.get<any[]>(`${base_url}/${tipo}/${termino}`).pipe(map( (resp: any) => resp))
   }
}

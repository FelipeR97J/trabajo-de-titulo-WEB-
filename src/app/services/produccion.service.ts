import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
const base_url = environment.base_url;


@Injectable({
  providedIn: 'root'
})
export class ProduccionService {
  constructor(private http: HttpClient,
    private router: Router ) {}

  getProducciones(){
    return this.http.get<any>(`${base_url}/producciones`)
  }
}

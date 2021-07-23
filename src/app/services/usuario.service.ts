import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RegisterForm } from '../interfaces/register-form.interface';

import { environment } from 'src/environments/environment';

import { tap, map, catchError } from 'rxjs/operators'; 
import { Observable, of } from 'rxjs';
import { Router } from '@angular/router';

import { LoginForm } from '../interfaces/login-form.interface';
import { Usuario } from '../models/usuario.model';

const base_url = environment.base_url;

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  constructor( private http: HttpClient,
               private router: Router) { 
    
  }
  // public usuario: Usuario;
  public userid;
  public idUsuario;
  get token(): string {
    return localStorage.getItem('token') ||  '';
  }

  get iduser(): BigInteger {     
    let user = JSON.parse(localStorage.getItem('user'));
    this.userid = user.id
    return this.userid
  }

  

  validarToken(): Observable<boolean> {


    return this.http.post(`${base_url}/usuarios/login`,{
      headers:{
        'access_token': this.token
      }
    }).pipe(
      tap( (resp:any )=>{
      //  localStorage.setItem('token', resp.access_token);
        }),
        map(resp => true),
        catchError(error => of(false))
      );
  }

  crearUsuario(formData: RegisterForm){
     return   this.http.post(`${base_url}/usuarios`,formData);
      
  }

  ActualizarPerfil(data:{ email: string, nombre: string, cargo_id: BigInteger, direccion:string, sexo: string, fecha_nacimiento: Date}){
    return   this.http.put(`${base_url}/usuarios/${this.iduser}`,data ,{
      headers:{
        'Content-type': 'application/json; charset=utf-8',
        }  
      }
    );
  }

  login(formData: LoginForm){
    return   this.http.post(`${base_url}/usuarios/login`,formData).pipe(
      tap( (resp:any )=>{
        localStorage.setItem('token', resp.access_token);
        localStorage.setItem('user', resp.user);
        }
      )
    )
  }

 logout(){
  //  localStorage.removeItem('token');
    localStorage.clear();
    this.router.navigateByUrl('/login');
  }


 cargarUsuarios(){
  return this.http.get<any>(`${base_url}/usuarios`)
  }


  eliminarUsuario(usuario:Usuario){
    return this.http.delete<any>(`${base_url}/usuarios/${usuario.id}`)
    console.log('eliminando...')
  }

  actualizarUsuario( usuario: Usuario){
    console.log(usuario,'usuario recibido')
    // return   this.http.put(`${base_url}/usuarios/${usuario.id}?name=${usuario.name}&password=${usuario.password}&email=${usuario.email}&sexo=${usuario.sexo}&cargo_id=${usuario.cargo_id}&fecha_nacimiento=${usuario.fecha_nacimiento}&direccion=${usuario.direccion}`,{
    //   headers:{
    //     'Content-type': 'application/json; charset=utf-8',
    //     }  
    //   }
    // );
    return this.http.put(`${base_url}/usuarios/${usuario.id}`,usuario
    // ,     {headers: this.getHeaders()
      // {'Content-type': 'application/json; charset=utf-8','codigo':'patricio'}
    );
  }
  
  // getHeaders(){
  //   return {'Content-type': 'application/json; charset=utf-8'}
  // }


  obtenerUsuarioPorId( id: number ){
    return this.http.get<any>(`${base_url}/usuarios/${id}`
    )
  }



  cargarCargos(){
    return this.http.get<any>(`${base_url}/cargos-disponibles`)
  }


  getUsuariosDisponibles (){
    return this.http.get<any>(`${base_url}/usuarios-disponibles`)
  }
}

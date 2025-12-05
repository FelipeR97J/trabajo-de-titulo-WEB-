import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { tap } from 'rxjs/operators';

import { UsuarioService } from '../services/usuario.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard  {
  
  constructor(private usuarioService: UsuarioService,
              private router: Router) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot) {

    if (localStorage.getItem('user')){
      return this.usuarioService.validarToken()
      .pipe( 
        tap( estaAutenticado => {
          if (!estaAutenticado){
            this.router.navigate(['/login'])
          }
         } 
      ));
    }else {
      this.router.navigate(['/login'])
      // console.log('sorry no puedes')
    }

  }
  
}

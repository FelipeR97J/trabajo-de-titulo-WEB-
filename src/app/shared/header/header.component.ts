import { Component } from '@angular/core';
import { Cargo } from 'src/app/models/cargo.model';
import { CargosService } from 'src/app/services/cargos.service';
import { UsuarioService } from 'src/app/services/usuario.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styles: [
  ]
})
export class HeaderComponent   {
  public usuario;
  data1: Cargo[];
  nombreCargo: string;
  public cargo: Cargo[] = [];

  constructor(private usuarioService:UsuarioService,
              private cargosService:CargosService) { 

    let user = JSON.parse(localStorage.getItem('user')) 
    this.usuario = user;
    // console.log(this.usuario.cargo_id)

    this.cargosService.getCargos().subscribe( (resp:any) => {

      this.data1 = resp
      // console.log(this.data1,'data1')

      this.data1.forEach(cargo => {
        if (this.usuario.cargo_id === cargo['id']){
          // console.log(cargo)
          // console.log(cargo['nom_cargo'])
          this.nombreCargo = cargo['nom_cargo']
          return this.nombreCargo 
        }
        
      });
      return this.cargo
    })
  }

  logout(){
    this.usuarioService.logout();
  }

}

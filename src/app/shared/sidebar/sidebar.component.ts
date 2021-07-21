import { Component, OnInit } from '@angular/core';
import { Cargo } from 'src/app/models/cargo.model';
import { UsuarioService } from 'src/app/services/usuario.service';
import { SidebarService } from '../../services/sidebar.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styles: [
  ]
})
export class SidebarComponent implements OnInit {


  public usuario;


  menuItems: any[];
  menuItems2: any[];
  menuItems3: any[];
  menuItems4: any[];
  menuItems5: any[];
  menuItems6: any[];
  menuItems7: any[];

  
  
  constructor(  private sidebarService: SidebarService,
                private usuarioService:UsuarioService ) {
    this.menuItems = sidebarService.menu;
    this.menuItems2 = sidebarService.menu2;
    this.menuItems3 = sidebarService.menu3;
    this.menuItems4 = sidebarService.menu4;
    this.menuItems5 = sidebarService.menu5;
    this.menuItems6 = sidebarService.menu6;
    // this.menuItems7 = sidebarService.menu7;
    // console.log(this.menuItems)

    
    let user = JSON.parse(localStorage.getItem('user')) 
    this.usuario = user;



    

    
  }
  
  
  ngOnInit(): void {
    
    
  }

}

import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Usuario } from 'src/app/models/usuario.model';
import { UsuarioService } from 'src/app/services/usuario.service';
import { BusquedasService } from 'src/app/services/busquedas.service';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styles: [
  ]
})
export class UsuariosComponent implements OnInit {

  data: Usuario[];
  public cargando: boolean =true;
  current_user: Usuario;
  crud_operation = {is_new:false, is_visible: false}

  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;


  constructor( private usuarioService: UsuarioService,
               private busquedasService: BusquedasService ) {
    this.data;
    // this.data_cargo;

   }

   public totalUsuarios: number= 0;
   public usuarios: Usuario[] = [];
   public usuariosTemp: Usuario[] = [];
  //  public cargo:[];


  ngOnInit(): void {
    this.cargando = true;

    this.usuarioService.cargarUsuarios().subscribe( (resp:any) => {
      this.data = resp
      console.log(resp[0].cargo.nom_cargo,'uta')
      console.log(resp[0].cargo,'pa ver')
      console.log(this.data)
     

      this.usuarios = this.data;
      this.usuariosTemp = this.data;
      this.totalUsuarios = this.data.length;
      this.cargando = false;
      
      console.log(this.usuarios, 'traigo usuarios');
      console.log(this.totalUsuarios,'traigo la cantidad')

    })
    




  }
  buscar( termino:string
  ){
    if(termino.length === 0){
      return this.usuarios = this.usuariosTemp;
    }
    console.log(termino,'termino')
    this.busquedasService.buscar('usuarios', termino).subscribe( resp => 
      {
        this.usuarios = resp;
        console.log(this.usuarios,'estoy buscando')
      }
    )
  }


  eliminarUsuario( usuario: Usuario){
    
    if(usuario.id === this.usuarioService.iduser){
      return Swal.fire('Error', 'No puedes cambiar tu estado', 'error');
    }
    Swal.fire({
      title: '¿Estás seguro?',
      text: `Estás a punto de ${usuario.deleted_at ? 'activar' : 'desactivar' } a ${ usuario.nombre } ${ usuario.apellido }`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'Cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.usuarioService.eliminarUsuario(usuario).subscribe(
          resp => {
            if (resp.status == 0){
              this.ngOnInit();
              Swal.fire('Usuario Activado',
              `El usuario: ${usuario.nombre} fue activado correctamente.`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Usuario Desactivado',
              `${usuario.nombre} fue desactivado correctamente.`,
              'warning'
              );
            }
           
          }   
        );
      }
    })
  }


  editarUsuario(usuario: Usuario){
    console.log(usuario)
  }

  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }


}

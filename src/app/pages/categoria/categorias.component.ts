import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Categoria } from 'src/app/models/categoria.model';

import { BusquedasService } from 'src/app/services/busquedas.service';
import { CategoriaService } from 'src/app/services/categoria.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.component.html',
  styles: [
  ]
})
export class CategoriasComponent implements OnInit {

  data: Categoria[];
  public cargando: boolean =true;
  current_categoria: Categoria;
  crud_operation = {is_new:false, is_visible: false}
  pageSize = 10;
  desde:number = 0;
  hasta:number = 10;


  constructor(private categoriaService: CategoriaService,
              private busquedasService: BusquedasService) { this.data; }
    public totalCategorias: number= 0;
    public categorias: Categoria[] = [];
    public CategoriasTemp: Categoria[] = [];

  ngOnInit(): void {
    this.cargando = true;
 
    
    this.categoriaService.cargarCategoria().subscribe( resp => {
      this.data = resp
      console.log(this.data)
      this.categorias = this.data;
      this.CategoriasTemp = this.data;
      this.totalCategorias = this.data.length;
      this.cargando = false;
      
      console.log(this.categorias, 'traigo usuarios');
      console.log(this.totalCategorias,'traigo la cantidad')
        
    })
  }
  buscar( termino:string
    ){
      if(termino.length === 0){
        return this.categorias = this.CategoriasTemp;
      }
      console.log(termino)
      this.busquedasService.buscar('categorias', termino).subscribe( resp => 
        {
          this.categorias = resp;
        }
        )
  }

  eliminarCategoria( categoria: Categoria){
    

    Swal.fire({
      title: '¿Estás seguro?',
      text: `Estás a punto de ${categoria.deleted_at ? 'activar' : 'desactivar' } la categoría ${ categoria.nom_categoria }`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'Cancelar',
      confirmButtonText: 'Aceptar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.categoriaService.eliminarCategoria(categoria).subscribe(
          resp => {
            if (resp.status == 0){ 
              this.ngOnInit();
              Swal.fire('Categoria Activada',
              `La categoria ${categoria.nom_categoria} fue activada correctamente.`,
              'success'
              );
              console.log(resp)
            }else{
              console.log(resp)
              this.ngOnInit();
              Swal.fire('Categoria Desactivada',
              `La categoria ${categoria.nom_categoria} fue desactivada correctamente.`,
              'warning'
              );
            }

          }        
        );
      }(err) => {
        console.log(err)
      }
    })
  }

  cambiarPagina(e:PageEvent){
    console.log(e);
    this.desde = e.pageIndex * e.pageSize;
    this.hasta = this.desde + e.pageSize;
  }
}

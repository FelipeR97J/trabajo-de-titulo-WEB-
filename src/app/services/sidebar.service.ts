import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SidebarService {

  // menu: any[] = [
  //   {
  //     titulo: 'Dashboard',
  //     icono: 'mdi mdi-gauge',
  //     submenu: [
  //       { titulo: 'Main', url: '/' },
  //       { titulo: 'Gráficas', url: 'grafica1' },
  //       { titulo: 'rxjs', url: 'rxjs' },
  //       { titulo: 'Promesas', url: 'promesas' },
  //       { titulo: 'ProgressBar', url: 'progress' },
  //     ]
  //   },
  // ];
  menu: any[] = [
    {
      titulo: 'Sistema',
      icono: 'mdi mdi-gauge',
      submenu: [
        { titulo: 'Usuarios', url: 'usuarios' },
        { titulo: 'Cargos', url: 'cargo' },
      ]
    },
  ];
  menu2: any[] = [
    {
      titulo: 'Producción',
      icono: 'mdi mdi-gauge',
      submenu: [
        { titulo: 'Insumos', url: 'insumo' },
        { titulo: 'Recetas', url: 'receta' },
        { titulo: 'Producciones', url: 'produccion' },
        { titulo: 'Productos', url: 'producto' },
        { titulo: 'Almacenaje', url: 'almacenaje' },
        { titulo: 'Tipo producto', url: 'tipoProducto' },
      ]
    },
  ]; 
  menu3: any[] = [
    {
      titulo: 'Compras',
      icono: 'mdi mdi-gauge',
      submenu: [
        { titulo: 'Proveedores', url: 'proveedor' },
        { titulo: 'Facturas', url: 'factura' },
      ]
    },
  ];



  menu4: any[] = [
    {
      titulo: 'Despachos',
      icono: 'mdi mdi-gauge',
      submenu: [
        { titulo: 'Pedidos', url: 'pedidos' },
        { titulo: 'Clientes', url: 'cliente' },
        { titulo: 'Vehículos', url: 'vehiculos' },
        { titulo: 'Despachos', url: 'despachos' },
      ]
    },
  ];

  menu5: any[] = [
    {
      titulo: 'Configuraciones',
      icono: 'mdi mdi-gauge',
      submenu: [
        { titulo: 'Unidades de medida', url: 'unidad' },
        { titulo: 'Categorías', url: 'categoria' },
      ]
    },
  ]; 
  menu6: any[] = [
    {
      titulo: 'Informes',
      icono: 'mdi mdi-gauge',
      submenu: [
        { titulo: 'Informe Insumo', url: 'informeInsumo' },
        { titulo: 'Informe Pedido', url: 'informePedido' },
        { titulo: 'Informes Productos', url: 'informe' },
        { titulo: 'Informe Producción', url: 'informeProduccion' },
      ]
    },
  ];


  

  constructor() { }
}

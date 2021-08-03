import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'

// Modulos
import { SharedModule } from '../shared/shared.module';
import { ComponentsModule } from '../components/components.module';
import {MatPaginatorModule} from '@angular/material/paginator'
import {MatDatepickerModule} from '@angular/material/datepicker';

import { DashboardComponent } from './dashboard/dashboard.component';
import { ProgressComponent } from './progress/progress.component';
import { Grafica1Component } from './grafica1/grafica1.component';
import { PagesComponent } from './pages.component';
import { AccountSettingsComponent } from './account-settings/account-settings.component';
import { PromesasComponent } from './promesas/promesas.component';
import { RxjsComponent } from './rxjs/rxjs.component';
import { UsuariosComponent } from './usuario/usuarios.component';
import { PerfilComponent } from './perfil/perfil.component';
import { CargosComponent } from './cargo/cargos.component';
import { CrearcargosComponent } from './cargo/crearcargos.component';
import { CrearUsuarioComponent } from './usuario/crear-usuario.component';
import { InsumosComponent } from './insumo/insumos.component';
import { RecetasComponent } from './receta/recetas.component';
import { ProductosComponent } from './producto/productos.component';
import { AlmacenajesComponent } from './almacenaje/almacenajes.component';
import { ProduccionesComponent } from './produccion/producciones.component';
import { ClientesComponent } from './cliente/clientes.component';
import { ProveedoresComponent } from './proveedor/proveedores.component';
import { FacturasComponent } from './factura/facturas.component';
import { EditarUsuarioComponent } from './usuario/editar-usuario.component';
import { EditarCargoComponent } from './cargo/editar-cargo.component';
import { CrearProveedorComponent } from './proveedor/crear-proveedor.component';
import { EditarProveedorComponent } from './proveedor/editar-proveedor.component';
import { CrearRecetasComponent } from './receta/crear-recetas.component';
import { CrearInsumosComponent } from './insumo/crear-insumos.component';
import { EditarInsumoComponent } from './insumo/editar-insumo.component';
import { PedidosComponent } from './pedido/pedidos.component';
import { VehiculosComponent } from './vehiculo/vehiculos.component';
import { DespachosComponent } from './despacho/despachos.component';
import { UnidadesComponent } from './unidad/unidades.component';
import { CategoriasComponent } from './categoria/categorias.component';
import { InformesComponent } from './informe/informes.component';
import { CrearProductoComponent } from './producto/crear-producto.component';
import { EditarProductoComponent } from './producto/editar-producto.component';
import { CrearAlmacenajeComponent } from './almacenaje/crear-almacenaje.component';
import { EditarAlmacenajeComponent } from './almacenaje/editar-almacenaje.component';
import { EditarVehiculoComponent } from './vehiculo/editar-vehiculo.component';
import { CrearVehiculoComponent } from './vehiculo/crear-vehiculo.component';
import { CrearUnidadComponent } from './unidad/crear-unidad.component';
import { EditarUnidadComponent } from './unidad/editar-unidad.component';
import { EditarCategoriaComponent } from './categoria/editar-categoria.component';
import { CrearCategoriaComponent } from './categoria/crear-categoria.component';
import { CrearClienteComponent } from './cliente/crear-cliente.component';
import { EditarClienteComponent } from './cliente/editar-cliente.component';
import { TipoProductComponent } from './tipo-producto/tipo-product.component';
import { CrearProductComponent } from './tipo-producto/crear-product.component';
import { EditarProductComponent } from './tipo-producto/editar-product.component';
import { CrearDetalleComponent } from './receta/crear-detalle.component';
import { VerDetalleComponent } from './receta/ver-detalle.component';
import { CrearFacturaComponent } from './factura/crear-factura.component';
import { VerDetalleFComponent } from './factura/ver-detalle.component';
import { CrearDetalleFacturaComponent } from './factura/crear-detalle-factura.component';
import { CrearDespachoComponent } from './despacho/crear-despacho.component';
import { EditarDespachoComponent } from './despacho/editar-despacho.component';
import { CrearPedidoComponent } from './pedido/crear-pedido.component';
import { VerDetallePedidoComponent } from './pedido/ver-detalle-pedido.component';
import { CrearDetallePedidoComponent } from './pedido/crear-detalle-pedido.component';
import { CrearProduccionComponent } from './produccion/crear-produccion.component';
import { EditarProduccionComponent } from './produccion/editar-produccion.component';
import { InformeInsumoComponent } from './informe/informe-insumo.component';
import { InformePedidoComponent } from './informe/informe-pedido.component';
import { InformeProduccionesComponent } from './informe/informe-producciones.component';






@NgModule({
  declarations: [
    DashboardComponent,
    ProgressComponent,
    Grafica1Component,
    PagesComponent,
    AccountSettingsComponent,
    PromesasComponent,
    RxjsComponent,
    UsuariosComponent,
    PerfilComponent,
    CargosComponent,
    CrearcargosComponent,
    CrearUsuarioComponent,
    InsumosComponent,
    RecetasComponent,
    ProductosComponent,
    AlmacenajesComponent,
    ProduccionesComponent,
    ClientesComponent,
    ProveedoresComponent,
    FacturasComponent,
    EditarUsuarioComponent,
    EditarCargoComponent,
    CrearProveedorComponent,
    EditarProveedorComponent,
    CrearRecetasComponent,
    CrearInsumosComponent,
    EditarInsumoComponent,
    PedidosComponent,
    VehiculosComponent,
    DespachosComponent,
    UnidadesComponent,
    CategoriasComponent,
    InformesComponent,
    CrearProductoComponent,
    EditarProductoComponent,
    CrearAlmacenajeComponent,
    EditarAlmacenajeComponent,
    EditarVehiculoComponent,
    CrearVehiculoComponent,
    CrearUnidadComponent,
    EditarUnidadComponent,
    EditarCategoriaComponent,
    CrearCategoriaComponent,
    CrearClienteComponent,
    EditarClienteComponent,
    TipoProductComponent,
    CrearProductComponent,
    EditarProductComponent,
    CrearDetalleComponent,
    VerDetalleComponent,
    CrearFacturaComponent,

    VerDetalleFComponent,
    CrearDetalleFacturaComponent,
    CrearDespachoComponent,
    EditarDespachoComponent,
    CrearPedidoComponent,
    VerDetallePedidoComponent,
    CrearDetallePedidoComponent,
    CrearProduccionComponent,
    EditarProduccionComponent,
    InformeInsumoComponent,
    InformePedidoComponent,
    InformeProduccionesComponent,

  ],
  exports: [
    DashboardComponent,
    ProgressComponent,
    Grafica1Component,
    PagesComponent,
    AccountSettingsComponent,

  ],
  imports: [ 
    CommonModule,
    FormsModule,
    SharedModule,
    RouterModule,
    ComponentsModule,
    ReactiveFormsModule,
    MatPaginatorModule,
    MatDatepickerModule,
  ]
})
export class PagesModule { }

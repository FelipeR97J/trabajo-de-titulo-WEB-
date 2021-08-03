import { Routes, RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';

import { AuthGuard } from '../guards/auth.guard';

import { PagesComponent } from './pages.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProgressComponent } from './progress/progress.component';
import { Grafica1Component } from './grafica1/grafica1.component';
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
import { CrearClienteComponent } from './cliente/crear-cliente.component';
import { EditarClienteComponent } from './cliente/editar-cliente.component';

import { ProveedoresComponent } from './proveedor/proveedores.component';
import { FacturasComponent } from './factura/facturas.component';
import { EditarUsuarioComponent } from './usuario/editar-usuario.component';
import { EditarCargoComponent } from './cargo/editar-cargo.component';
import { CrearProveedorComponent } from './proveedor/crear-proveedor.component';
import { EditarProveedorComponent } from './proveedor/editar-proveedor.component';
import { CrearInsumosComponent } from './insumo/crear-insumos.component';
import { EditarInsumoComponent } from './insumo/editar-insumo.component';
import { VehiculosComponent } from './vehiculo/vehiculos.component';
import { DespachosComponent } from './despacho/despachos.component';
import { PedidosComponent } from './pedido/pedidos.component';

import { UnidadesComponent } from './unidad/unidades.component';
import { EditarUnidadComponent } from './unidad/editar-unidad.component';
import { CrearUnidadComponent } from './unidad/crear-unidad.component';

import { CategoriasComponent } from './categoria/categorias.component';

import { InformesComponent } from './informe/informes.component';

import { CrearProductoComponent } from './producto/crear-producto.component';
import { EditarProductoComponent } from './producto/editar-producto.component';

import { CrearAlmacenajeComponent } from './almacenaje/crear-almacenaje.component';
import { EditarAlmacenajeComponent } from './almacenaje/editar-almacenaje.component';

import { CrearVehiculoComponent } from './vehiculo/crear-vehiculo.component';
import { EditarVehiculoComponent } from './vehiculo/editar-vehiculo.component';

import { CrearCategoriaComponent } from './categoria/crear-categoria.component';
import { EditarCategoriaComponent } from './categoria/editar-categoria.component';
import { TipoProductComponent } from './tipo-producto/tipo-product.component';
import { EditarProductComponent } from './tipo-producto/editar-product.component';
import { CrearProductComponent } from './tipo-producto/crear-product.component';
import { CrearRecetasComponent } from './receta/crear-recetas.component';
import { CrearDetalleComponent } from './receta/crear-detalle.component';
import { VerDetalleComponent } from './receta/ver-detalle.component';
import { CrearFacturaComponent } from './factura/crear-factura.component';
import { CrearDetalleFacturaComponent } from './factura/crear-detalle-factura.component';
import { VerDetalleFComponent } from './factura/ver-detalle.component';
import { CrearDespachoComponent } from './despacho/crear-despacho.component';
import { EditarDespachoComponent } from './despacho/editar-despacho.component';
import { CrearPedidoComponent } from './pedido/crear-pedido.component';
import { CrearDetallePedidoComponent } from './pedido/crear-detalle-pedido.component';
import { VerDetallePedidoComponent } from './pedido/ver-detalle-pedido.component';
import { CrearProduccionComponent } from './produccion/crear-produccion.component';
import { EditarProduccionComponent } from './produccion/editar-produccion.component';

import { InformeInsumoComponent } from './informe/informe-insumo.component';
import { InformePedidoComponent } from './informe/informe-pedido.component';
import { InformeProduccionesComponent } from './informe/informe-producciones.component';


const routes: Routes = [
    { 
        path: 'dashboard', 
        component: PagesComponent,
        canActivate:[AuthGuard],
        children: [
            { path: '', component: DashboardComponent, data: { titulo: 'Dashboard' } },
            { path: 'progress', component: ProgressComponent, data: { titulo: 'ProgressBar' }},
            { path: 'grafica1', component: Grafica1Component, data: { titulo: 'Gráfica #1' }},
            { path: 'account-settings', component: AccountSettingsComponent, data: { titulo: 'Ajustes de cuenta' }},
            { path: 'promesas', component: PromesasComponent, data: { titulo: 'Promesas' }},
            { path: 'rxjs', component: RxjsComponent, data: { titulo: 'RxJs' }},
            
            { path: 'usuarios', component:UsuariosComponent, data: {titulo: 'Usuarios'}},
            { path: 'crearusuario', component:CrearUsuarioComponent, data: {titulo: 'Crear Usuario'}},
            { path: 'editarusuario/:id', component:EditarUsuarioComponent, data: {titulo: 'Editar usuario'}},
           

            { path: 'perfil', component:PerfilComponent, data: {titulo: 'Perfil de usuario'}},

            { path: 'cargo', component:CargosComponent, data: {titulo: 'Cargos'}},
            { path: 'crearcargos', component:CrearcargosComponent, data: {titulo: 'Crear cargo'}},
            { path: 'editarcargo/:id', component:EditarCargoComponent, data: {titulo: 'Editar cargo'}},

            { path: 'insumo', component:InsumosComponent, data: {titulo: 'Insumos'}},
            { path: 'crearinsumo', component:CrearInsumosComponent, data: {titulo: 'Crear insumo'}},
            { path: 'editarinsumo/:id', component:EditarInsumoComponent, data: {titulo: 'Editar insumo'}},

            { path: 'receta', component:RecetasComponent, data: {titulo: 'Recetas'}},
            { path: 'crearreceta', component:CrearRecetasComponent, data: {titulo: 'Crear receta'}},

            { path: 'crear-detalle-receta/:id', component:CrearDetalleComponent, data: {titulo: 'Agregar detalle'}},
            { path: 'verdetalle/:id', component:VerDetalleComponent, data: {titulo: 'Ver detalle'}},

            { path: 'producto', component:ProductosComponent, data: {titulo: 'Productos'}},
            { path: 'crearproducto', component:CrearProductoComponent, data: {titulo: 'Crear Productos'}},
            { path: 'editarproducto/:id', component:EditarProductoComponent, data: {titulo: 'Editar Productos'}},

            { path: 'tipoProducto', component:TipoProductComponent, data: {titulo: 'Tipos de productos'}},
            { path: 'crearTipoProducto', component:CrearProductComponent, data: {titulo: 'Crear tipo de producto'}},
            { path: 'editarTipoProducto/:id', component:EditarProductComponent, data: {titulo: 'Editar tipo de producto'}},

            { path: 'produccion', component:ProduccionesComponent, data: {titulo: 'Producciones'}},
            { path: 'crearProduccion', component:CrearProduccionComponent, data: {titulo: 'Crear producción'}},
            { path: 'editarProduccion/:id', component:EditarProduccionComponent, data: {titulo: 'Editar producción'}},
            
            { path: 'almacenaje', component:AlmacenajesComponent, data: {titulo: 'Almacenajes'}},
            { path: 'crearalmacenaje', component:CrearAlmacenajeComponent, data: {titulo: 'Crear Almacenaje'}},
            { path: 'editaralmacenaje/:id', component:EditarAlmacenajeComponent, data: {titulo: 'Editar Almacenaje'}},



            { path: 'cliente', component:ClientesComponent, data: {titulo: 'Clientes'}},
            { path: 'crearcliente', component:CrearClienteComponent, data: {titulo: 'Crear cliente'}},
            { path: 'editarcliente/:id', component:EditarClienteComponent, data: {titulo: 'Editar cliente'}},

            { path: 'proveedor', component:ProveedoresComponent, data: {titulo: 'Proveedores'}},
            { path: 'crearproveedor', component:CrearProveedorComponent, data: {titulo: 'Crear Proveedor'}},
            { path: 'editarproveedor/:id', component:EditarProveedorComponent, data: {titulo: 'Editar Proveedor'}},


            { path: 'factura', component:FacturasComponent, data: {titulo: 'Facturas'}},
            { path: 'crearFactura', component:CrearFacturaComponent, data: {titulo: 'Crear factura'}},
            { path: 'crear-detalle-factura/:id', component:CrearDetalleFacturaComponent, data: {titulo: 'Agregar detalle'}},
            { path: 'verdetalleF/:id', component:VerDetalleFComponent, data: {titulo: 'Ver detalle'}},

            { path: 'despachos', component:DespachosComponent, data: {titulo: 'Despachos'}},
            { path: 'crearDespacho', component:CrearDespachoComponent, data: {titulo: 'Crear despacho'}},
            { path: 'editarDespacho/:id', component:EditarDespachoComponent, data: {titulo: 'Editar Despacho'}},
            

            { path: 'vehiculos', component:VehiculosComponent, data: {titulo: 'Vehiculos'}},
            { path: 'crearvehiculo', component:CrearVehiculoComponent, data: {titulo: 'Crear vehiculo'}},
            { path: 'editarvehiculo/:id', component:EditarVehiculoComponent, data: {titulo: 'Editar vehiculo'}},


            { path: 'pedidos', component:PedidosComponent, data: {titulo: 'Pedidos'}},
            { path: 'crearPedidos', component:CrearPedidoComponent, data: {titulo: 'Crear pedido'}},
            { path: 'crear-detalle-pedido/:id', component:CrearDetallePedidoComponent, data: {titulo: 'Agregar detalle'}},
            { path: 'verdetalleP/:id', component:VerDetallePedidoComponent, data: {titulo: 'Ver detalle'}},

            { path: 'categoria', component:CategoriasComponent, data: {titulo: 'Categorias'}},
            { path: 'crearcategoria', component:CrearCategoriaComponent, data: {titulo: 'Crear categoria'}},
            { path: 'editarcategoria/:id', component:EditarCategoriaComponent, data: {titulo: 'Editar categoria'}},


            { path: 'unidad', component:UnidadesComponent, data: {titulo: 'Unidades de medida'}},
            { path: 'crearunidad', component:CrearUnidadComponent, data: {titulo: 'Crear unidad de medida'}},
            { path: 'editarunidad/:id', component:EditarUnidadComponent, data: {titulo: 'Editar unidad de medida'}},



            
            { path: 'informe', component:InformesComponent, data: {titulo: 'Informes de productos'}},
            { path: 'informeInsumo', component:InformeInsumoComponent, data: {titulo: 'Informes de insumos'}},
            { path: 'informePedido', component:InformePedidoComponent, data: {titulo: 'Informes de pedidos'}},
            { path: 'informeProduccion', component:InformeProduccionesComponent, data: {titulo: 'Informes de producción'}},
        ]
    },

];




@NgModule({
    imports: [ RouterModule.forChild(routes) ],
    exports: [ RouterModule ]
})
export class PagesRoutingModule {}



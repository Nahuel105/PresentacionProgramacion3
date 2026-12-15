import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../../Reutilizable/shared/shared-module';

import { DashBoard } from './Pages/dash-board/dash-board';
import { HistorialVenta } from './Pages/historial-venta/historial-venta';
import { Producto } from './Pages/producto/producto';
import { Reporte } from './Pages/reporte/reporte';
import { Usuario } from './Pages/usuario/usuario';
import { Venta } from './Pages/venta/venta';


import { LayoutRoutingModule } from './layout-routing-module';

@NgModule({
  declarations: [

    DashBoard,
    HistorialVenta,
    Producto,
    Reporte,
    Usuario,
    Venta

  ],
  imports: [CommonModule, LayoutRoutingModule, SharedModule],
})
export class LayoutModule {}

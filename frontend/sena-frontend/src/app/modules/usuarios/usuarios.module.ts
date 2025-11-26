import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- NECESARIO PARA ngModel

import { UsuariosRoutingModule } from './usuarios-routing.module';
import { UsuariosComponent } from './usuarios.component';
import { AgregarUsuarioComponent } from './agregar-usuario/agregar-usuario.component';
import { CargarExcelComponent } from './cargar-excel/cargar-excel.component';

@NgModule({
  declarations: [
    UsuariosComponent,
    AgregarUsuarioComponent,
    CargarExcelComponent
  ],
  imports: [
    CommonModule,
    FormsModule,        // <-- IMPORTANTE para formularios
    UsuariosRoutingModule
  ]
})
export class UsuariosModule {}

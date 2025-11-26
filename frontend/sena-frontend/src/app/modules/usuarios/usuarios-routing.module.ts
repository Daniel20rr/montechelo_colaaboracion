// ✅ Importaciones necesarias
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// ✅ Componente principal (lista de usuarios)
import { UsuariosComponent } from './usuarios.component';

// ✅ Componente para crear usuario
import { AgregarUsuarioComponent } from './agregar-usuario/agregar-usuario.component';

// ✅ NUEVO: Componente para cargar Excel
import { CargarExcelComponent } from './cargar-excel/cargar-excel.component';

// ✅ Definición de rutas del módulo Usuarios
const routes: Routes = [
  {
    path: '',
    component: UsuariosComponent   // 👉 localhost:4200/usuarios
  },
  {
    path: 'crear',                 // 👉 localhost:4200/usuarios/crear
    component: AgregarUsuarioComponent
  },
  {
    path: 'cargar-excel',          // 👉 localhost:4200/usuarios/cargar-excel
    component: CargarExcelComponent
  }
];

// ✅ Exportamos el router del módulo para que Angular lo use
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsuariosRoutingModule {}

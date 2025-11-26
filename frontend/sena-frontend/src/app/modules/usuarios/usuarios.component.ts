// src/app/modules/usuarios/usuarios.component.ts
import { Component, OnInit } from '@angular/core';
import { UsuariosService } from '../../services/usuarios.service';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.scss']
})
export class UsuariosComponent implements OnInit {
  // Propiedad usada por el template para iterar
  usuarios: any[] = [];
  cargando = false;
  errorMsg: string | null = null;

  constructor(private usuariosService: UsuariosService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  // Llama al servicio y maneja la respuesta
  cargarUsuarios(): void {
    this.cargando = true;
    this.errorMsg = null;
    this.usuariosService.getUsuarios().subscribe({
      next: (data) => {
        // Esperamos un array; guardarlo para que el template lo muestre
        this.usuarios = Array.isArray(data) ? data : [];
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al obtener usuarios:', err);
        this.errorMsg = 'No fue posible cargar los usuarios. Revisa la consola.';
        this.cargando = false;
      }
    });
  }

  // Eliminar y refrescar la lista
  eliminarUsuario(id: number): void {
    if (!confirm('¿Seguro que quieres eliminar este usuario?')) return;
    this.usuariosService.deleteUsuario(id).subscribe({
      next: () => this.cargarUsuarios(),
      error: (err: any) => {

        console.error('Error al eliminar usuario:', err);
        alert('Error al eliminar. Mira la consola.');
      }
    });
  }
}

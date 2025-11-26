// Angular core
import { Component } from '@angular/core';
import { Router } from '@angular/router';

// Formularios (si usas [(ngModel)] en el HTML)
import { NgForm } from '@angular/forms';

// Service que conecta con el backend
import { UsuariosService } from '../../../services/usuarios.service';

@Component({
  selector: 'app-agregar-usuario',
  templateUrl: './agregar-usuario.component.html',
  styleUrls: ['./agregar-usuario.component.css'] // opcional si tienes estilos
})
export class AgregarUsuarioComponent {

  // ✅ Modelo que coincide con lo que espera el backend (nombre, email, password)
  usuario = {
    name: '',
  email: ''
  };

  constructor(
    private usuariosService: UsuariosService,
    private router: Router
  ) {}

  /**
   * ✅ Envía el formulario al backend para crear usuario
   * @param form formulario recibido (opcional si lo necesitas validar)
   */
  guardarUsuario(form?: NgForm): void {
    
    // (Opcional) Validar formulario antes de enviar
    if (form && form.invalid) {
      alert('⚠️ Completa todos los campos correctamente');
      return;
    }

    // Llamada al servicio para crear usuario
    this.usuariosService.crearUsuario(this.usuario).subscribe({
      next: (res) => {
        console.log("✅ Respuesta API:", res);
        alert('✅ Usuario creado exitosamente');
        this.router.navigate(['/usuarios']); // Redirige a la lista
      },
      error: (err: any) => {
        console.error('❌ Error creando usuario:', err);
        alert('No se pudo crear el usuario');
      }
    });
  }
}

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from "../../services/auth";
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginComponent  {

  private authservice = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  email = '';
  password = '';

  onSubmit() {
    // Validación previa
    if (!this.email.trim() || !this.password.trim()) {
      this.snackBar.open('Por favor, completa todos los campos', 'Cerrar', {
        duration: 2000,
        panelClass: ['warn-snackbar']
      });
      return;
    }

    this.authservice.login(this.email, this.password).subscribe({
      next: () => {
        this.snackBar.open('Login exitoso', 'Cerrar', {
          duration: 2000,
          panelClass: ['success-snackbar']
        });
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.snackBar.open(err.error?.message || 'Credenciales inválidas', 'Cerrar', {
          duration: 2000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }
}

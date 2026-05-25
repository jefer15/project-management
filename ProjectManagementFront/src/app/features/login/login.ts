import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Auth } from '../../core/services/auth/auth';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatProgressSpinnerModule, MatIconModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly hidePassword = signal(true);

  readonly form = this.fb.group({
    email: ['usuario@test.com', [Validators.required, Validators.email]],
    password: ['Admin1234!', [Validators.required, Validators.minLength(6)]],
  });

  onSubmit(): void {
    if (this.form.invalid || this.isLoading()) return;

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const { email, password } = this.form.value;

    this.auth.login({ email: email!, password: password! }).subscribe({
      next: () => {
        const userName = this.auth.user()?.fullName;
        this.snackBar.open(`Bienvenido, ${userName}`, 'Close', {
          duration: 3000,
          panelClass: 'success-snack',
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
        this.router.navigate(['/workspace']);
      },
      error: err => {
        this.errorMessage.set(
          err.status === 401
            ? 'Credenciales inválidas. Por favor, verifique su correo y contraseña.'
            : 'Error de conexión. Asegúrese de que el servidor esté en funcionamiento.'
        );
        this.isLoading.set(false);
      },
    });
  }

  togglePassword(): void {
    this.hidePassword.update(v => !v);
  }
}

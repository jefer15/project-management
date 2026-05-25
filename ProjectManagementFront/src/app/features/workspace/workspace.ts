import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Auth } from '../../core/services/auth/auth';
import { WorkspaceDto } from '../../core/models/auth/auth.models';
@Component({
  selector: 'app-workspace',
  imports: [
    MatCardModule, MatButtonModule, MatIconModule,
    MatProgressSpinnerModule, MatToolbarModule, MatTooltipModule,
  ],
  templateUrl: './workspace.html',
  styleUrl: './workspace.css',
})
export class Workspace {
  private readonly _auth = inject(Auth);
  private readonly router = inject(Router);

  readonly user = this._auth.user;
  readonly workspaces = this._auth.workspaces;

  readonly isLoading = signal(false);
  readonly loadingWorkspaceId = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);

  select(workspace: WorkspaceDto): void {
    this.loadingWorkspaceId.set(workspace.workspaceId);
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this._auth.exchangeToken(workspace.workspaceId).subscribe({
      next: () => this.router.navigate(['/projects']),
      error: () => {
        this.errorMessage.set('No se pudo acceder al espacio de trabajo. Por favor, inténtalo de nuevo.');
        this.isLoading.set(false);
        this.loadingWorkspaceId.set(null);
      },
    });
  }

  getRoleColorClass(role: string): string {
    const map: Record<string, string> = {
      Admin: 'bg-red-100 text-red-700 border border-red-200',
      Editor: 'bg-green-100 text-green-700 border border-green-200',
      Reader: 'bg-blue-100 text-blue-700 border border-blue-200',
    };
    return map[role] ?? 'bg-gray-100 text-gray-600';
  }

  getRoleIcon(role: string): string {
    const icons: Record<string, string> = {
      Admin: 'admin_panel_settings',
      Editor: 'edit_note',
      Reader: 'visibility',
    };
    return icons[role] ?? 'person';
  }

  getRoleLabel(role: string): string {
    const labels: Record<string, string> = {
      Admin: 'Administrador - Acceso total',
      Editor: 'Editor - Crear y editar proyectos',
      Reader: 'Lector - Acceso de solo lectura',
    };
    return labels[role] ?? role;
  }

  logout(): void {
    this._auth.logout();
  }
}

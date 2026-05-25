import { Component, inject, signal, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { Auth } from '../../core/services/auth/auth';
import { Project } from '../../core/services/project/project';
import { ProjectDto } from '../../core/models/project/project.models';
import { ProjectForm } from './project-form/project-form';

@Component({
  selector: 'app-projects',
  imports: [
    MatToolbarModule, MatButtonModule, MatIconModule, MatCardModule,
    MatProgressSpinnerModule, MatTooltipModule, MatDividerModule, MatChipsModule,
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  private readonly auth = inject(Auth);
  private readonly project = inject(Project);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  readonly user = this.auth.user;
  readonly role = this.auth.role;
  readonly workspaceName = this.auth.workspaceName;
  readonly canCreate = this.auth.canCreate;

  readonly projects = signal<ProjectDto[]>([]);
  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.project.getProjects().subscribe({
      next: data => {
        this.projects.set(data);
        this.isLoading.set(false);
      },
      error: err => {
        if (err.status === 401) {
          this.auth.logout();
        } else {
          this.errorMessage.set('Error al cargar los proyectos. Por favor, inténtalo de nuevo más tarde.');
        }
        this.isLoading.set(false);
      },
    });
  }

  openCreateDialog(): void {
    const ref = this.dialog.open(ProjectForm, {
      width: '480px',
      disableClose: true,
      panelClass: 'create-dialog',
    });

    ref.afterClosed().subscribe(result => {
      if (!result) return;

      this.project.createProject(result).subscribe({
        next: newProject => {
          this.projects.update(prev => [newProject, ...prev]);
          this.snackBar.open(`Projecto "${newProject.name}" creado correctamente`, 'Close', {
            duration: 3500,
            panelClass: 'success-snack',
          });
        },
        error: err => {
          const msg = err.status === 403
            ? 'No tienes permisos para crear proyectos en este espacio de trabajo.'
            : 'Error al crear el proyecto. Por favor, inténtalo de nuevo.';
          this.snackBar.open(msg, 'Close', { duration: 4000 });
        },
      });
    });
  }

  changeWorkspace(): void {
    localStorage.removeItem('pm_access_token');
    localStorage.removeItem('pm_role');
    localStorage.removeItem('pm_workspace_id');
    localStorage.removeItem('pm_workspace_name');
    this.router.navigate(['/workspace']);
  }

  logout(): void {
    this.auth.logout();
  }

  getRoleColorClass(role: string | null): string {
    const map: Record<string, string> = {
      Admin: 'bg-red-100 text-red-700',
      Editor: 'bg-green-100 text-green-700',
      Reader: 'bg-blue-100 text-blue-700',
    };
    return map[role ?? ''] ?? 'bg-gray-100 text-gray-600';
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-US', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
  }
}

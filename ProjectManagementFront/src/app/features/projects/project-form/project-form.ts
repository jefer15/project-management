import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-project-form',
  imports: [
    ReactiveFormsModule,
    MatDialogModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule
  ],
  templateUrl: './project-form.html',
  styleUrl: './project-form.css',
})
export class ProjectForm {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<ProjectForm>);

  readonly isSubmitting = signal(false);

  readonly form = this.fb.group({
    name: [
      '',
      [Validators.required, Validators.maxLength(255), Validators.minLength(3)]
    ],
    description: ['', Validators.maxLength(1000)],
  });

  get nameLength(): number { return this.form.value.name?.length ?? 0; }
  get descLength(): number { return this.form.value.description?.length ?? 0; }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.dialogRef.close({
      name: this.form.value.name!.trim(),
      description: this.form.value.description?.trim() || null,
    });
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}

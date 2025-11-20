import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-form-textarea',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatInputModule],
  template: `
    <mat-form-field appearance="fill" class="full-width">
      <mat-label>{{ label }}</mat-label>
      <textarea matInput [formControl]="control"></textarea>

      
      <mat-error *ngIf="control?.hasError('required')">
        {{ errorMessages.required }}
      </mat-error>
      <mat-error *ngIf="control?.hasError('minlength')">
        {{ errorMessages.minlength.replace('{min}', control.errors?.['minlength'].requiredLength) }}
      </mat-error>
    </mat-form-field>
  `,
  styleUrls: ['./form-textarea.component.scss']
})
export class FormTextareaComponent {
  @Input() label!: string;
  @Input() control!: FormControl;


  errorMessages = {
    required: 'To pole jest wymagane',
    minlength: 'Wiadomość musi mieć co najmniej {min} znaków'
  };
}


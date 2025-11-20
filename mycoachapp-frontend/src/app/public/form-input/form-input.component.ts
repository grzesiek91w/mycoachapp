import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-form-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatInputModule],
  template: `
    <mat-form-field appearance="fill" class="full-width">
      <mat-label>{{ label }}</mat-label>
      <input matInput [formControl]="control" />

      
      <mat-error *ngIf="control.hasError('required')">
        {{ errorMessages.required }}
      </mat-error>
      <mat-error *ngIf="control.hasError('email') && control.value">
        {{ errorMessages.email }}
      </mat-error>
    </mat-form-field>
  `,
  styleUrls: ['./form-input.component.scss']
})
export class FormInputComponent {
  @Input() label!: string;
  @Input() control!: FormControl;


  errorMessages = {
    required: 'To pole jest wymagane',
    email: 'Podaj poprawny adres email'
  };
}



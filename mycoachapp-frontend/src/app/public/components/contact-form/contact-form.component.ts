import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { FormInputComponent } from '../../form-input/form-input.component';
import { FormTextareaComponent } from '../../form-textarea/form-textarea.component';


@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    FormInputComponent,
    FormTextareaComponent
  ],
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss']
})
export class ContactFormComponent {
  contactForm!: FormGroup;
  submitting = false;
  successMessage = '';
  errorMessage = '';

  labels = {
    name: 'Imię i Nazwisko',
    email: 'Email',
    message: 'Wiadomość',
    send: 'Wyślij',
    sending: 'Wysyłanie...'
  };

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  get nameControl(): FormControl {
    return this.contactForm.get('name') as FormControl;
  }

  get emailControl(): FormControl {
    return this.contactForm.get('email') as FormControl;
  }

  get messageControl(): FormControl {
    return this.contactForm.get('message') as FormControl;
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.errorMessage = 'Proszę wypełnić wszystkie pola poprawnie.';
      this.successMessage = '';
      this.contactForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    setTimeout(() => {
      this.successMessage = 'Wiadomość została wysłana!';
      this.contactForm.reset();
      this.submitting = false;
    }, 1000);
  }
}

import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-book-training',
  standalone: true,
  imports: [
    MatDatepickerModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatNativeDateModule,
    ReactiveFormsModule
  ],
  templateUrl: './book-training.component.html',
  styleUrl: './book-training.component.scss',
})
export class BookTrainingComponent implements OnInit {

  bookingForm!: FormGroup;
  availableTimes = ['08:00', '09:00', '10:00', '11:00', '12:00', '16:00', '17:00', '18:00'];
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder) { }


  futureDateValidator = (allowToday = false) => {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) return null;

      const selected = new Date(value);
      const today = new Date();


      selected.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);

      if (allowToday) {
        return selected >= today ? null : { pastDate: true };
      }

      return selected > today ? null : { pastDate: true };
    };
  };


  ngOnInit(): void {
    this.bookingForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [
        Validators.required,
        Validators.pattern(/^[0-9\-\+\s]{6,15}$/)
      ]],
      date: ['', [Validators.required, this.futureDateValidator(false)]],
      time: ['', Validators.required]
    });
  }

  get f() {
    return this.bookingForm.controls;
  }

  submitBooking() {
    if (this.bookingForm.valid) {
      console.log(this.bookingForm.value);
      this.successMessage = 'Rezerwacja została wysłana!';
      this.errorMessage = '';
      this.bookingForm.reset();
    } else {
      this.errorMessage = 'Wypełnij wszystkie wymagane pola.';
      this.successMessage = '';
      this.bookingForm.markAllAsTouched();
    }
  }
}

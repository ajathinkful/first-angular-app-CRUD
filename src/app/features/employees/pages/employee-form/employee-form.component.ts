import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, Validators, FormBuilder } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee/employee.service' ; // <-- Add this
import { v4 as uuidv4 } from 'uuid'; // We'll use this to generate unique IDs
import { Router } from '@angular/router';


@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css'],
})
export class EmployeeFormComponent {
  form!: FormGroup;  // initialized in constructor

  constructor(private fb: FormBuilder, private employeeService: EmployeeService, private router: Router ) {
    this.form = this.fb.nonNullable.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      role: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      startDate: ['', [Validators.required]],
    });
  }

  submit() {
    if (this.form.invalid) return;

    const newEmployee = {
      id: uuidv4(),                // ✅ create unique id
      ...this.form.getRawValue()   // ✅ get form values
    };

    this.employeeService.add(newEmployee); // ✅ actually save it
    this.form.reset(); // reset form after saving
    this.router.navigate(['/employees']);
  }

  get f() { return this.form.controls as any; }
}

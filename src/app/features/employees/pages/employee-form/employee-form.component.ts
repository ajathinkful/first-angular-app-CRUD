import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, Validators, FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee/employee.service';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css'],
})
export class EmployeeFormComponent {
  form!: FormGroup;
  isEdit = false;
  currentId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.nonNullable.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      role: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      startDate: ['', [Validators.required]],
    });

    // Detect edit mode
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.currentId = id;

      const existing = this.employeeService.getById(id);
      if (!existing) {
        // If someone typed a bad URL, go back to list
        this.router.navigate(['/employees']);
        return;
      }
      // Prefill form with existing values
      this.form.patchValue({
        name: existing.name,
        role: existing.role,
        email: existing.email,
        startDate: existing.startDate,
      });
    }
  }

  submit() {
    if (this.form.invalid) return;

    if (this.isEdit && this.currentId) {
      this.employeeService.update({
        id: this.currentId,
        ...this.form.getRawValue(),
      });
    } else {
      this.employeeService.add({
        id: uuidv4(),
        ...this.form.getRawValue(),
      });
    }

    this.form.reset();
    this.router.navigate(['/employees']);
  }

  get f() { return this.form.controls as any; }
}

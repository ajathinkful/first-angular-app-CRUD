import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmployeeService, Employee } from '../../services/employee/employee.service';

@Component({
  selector: 'app-employees-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employees-list.component.html',
  styleUrls: ['./employees-list.component.css'],
})
export class EmployeesListComponent {

  // ✅ employees is now reactive — UI updates automatically
  employees = computed(() => this.employeeService.employees());

  constructor(private employeeService: EmployeeService) {}

  delete(e: Employee) {
    if (!confirm(`Delete ${e.name}?`)) return;
    this.employeeService.remove(e.id);
  }
}

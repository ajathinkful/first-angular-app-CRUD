import { Routes } from '@angular/router';
import { EmployeesListComponent } from './features/employees/pages/employees-list/employees-list.component';
import { EmployeeFormComponent } from './features/employees/pages/employee-form/employee-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'employees', pathMatch: 'full' },
  { path: 'employees', component: EmployeesListComponent, title: 'Employee CRUD App' },
  { path: 'employees/new', component: EmployeeFormComponent, title: 'Add Employee' },
  { path: 'employees/:id/edit', component: EmployeeFormComponent, title: 'Edit Employee' },
  { path: '**', redirectTo: 'employees' },
];

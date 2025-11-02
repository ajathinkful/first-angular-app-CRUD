import { Injectable, signal } from '@angular/core';

export type Employee = {
  id: string;
  name: string;
  role: string;
  email: string;
  startDate: string;
};

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private storageKey = 'employees';

  // ✅ Load initial employees into a signal
  employees = signal<Employee[]>(this.loadEmployees());

  private loadEmployees(): Employee[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  private saveEmployees(employees: Employee[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(employees));
  }

  getAll(): Employee[] {
    return this.employees();
  }

  add(employee: Employee): void {
    const updated = [...this.employees(), employee];
    this.employees.set(updated);
    this.saveEmployees(updated);
  }

  update(updatedEmployee: Employee): void {
    const updated = this.employees().map(e =>
      e.id === updatedEmployee.id ? updatedEmployee : e
    );
    this.employees.set(updated);
    this.saveEmployees(updated);
  }

  remove(id: string): void {
    const updated = this.employees().filter(e => e.id !== id);
    this.employees.set(updated);
    this.saveEmployees(updated);
  }

  getById(id: string): Employee | null {
    return this.employees().find(e => e.id === id) || null;
  }
}

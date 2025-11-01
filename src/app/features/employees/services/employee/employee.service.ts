import { Injectable } from '@angular/core';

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

  private loadEmployees(): Employee[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  private saveEmployees(employees: Employee[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(employees));
  }

  getAll(): Employee[] {
    return this.loadEmployees();
  }

  add(employee: Employee): void {
    const employees = this.loadEmployees();
    employees.push(employee);
    this.saveEmployees(employees);
  }

  remove(id: string): void {
  const employees = this.getAll().filter(e => e.id !== id);
  this.saveEmployees(employees);
  }

}

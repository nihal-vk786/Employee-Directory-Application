export interface Department {
  id: string;
  name: string;
  floor: number;
}

export interface Employee {
  id: string;
  name: string;
  position: string;
  department: Department;
  salary: any;
}

export interface EmployeeListItem {
  id: string;
  name: string;
  position: string;
}

export interface AddEmployeeInput {
  name: string;
  position: string;
  department: string;
  salary: any ;
}

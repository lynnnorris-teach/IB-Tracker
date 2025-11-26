export enum Role {
  TEACHER = 'Teacher',
  COORDINATOR = 'Coordinator',
  TUTOR = 'Tutor'
}

export interface Student {
  id: string;
  name: string;
  email: string;
  parentEmail: string;
  absences: string[]; // ISO Date strings (YYYY-MM-DD)
}

export interface TermConfig {
  name: string;
  totalClasses: number;
  startDate: string;
  endDate: string;
}

export interface Staff {
  id: string;
  name: string;
  role: Role;
  email: string;
  subject?: string;
}

export enum ThresholdStatus {
  OK = 'OK',
  WARNING_STUDENT = 'WARNING_STUDENT', // > 5%
  WARNING_PARENT = 'WARNING_PARENT',   // > 10%
  CRITICAL_STAFF = 'CRITICAL_STAFF'    // > 15%
}
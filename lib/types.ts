export type StudentStatus = "Active" | "Inactive" | "Graduated";

export interface Student {
  id: string;
  name: string;
  email: string;
  age: number;
  course: string;
  status: StudentStatus;
  enrollmentDate: string;
}

export interface StudentFormData {
  name: string;
  email: string;
  age: number | string;
  course: string;
  status: StudentStatus;
}

export interface PaginatedResponse {
  students: Student[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const COURSES = [
  "Computer Science",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Engineering",
  "Business Administration",
  "Psychology",
  "English Literature",
  "Data Science",
] as const;

export const STATUSES: StudentStatus[] = ["Active", "Inactive", "Graduated"];

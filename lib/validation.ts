import { COURSES, STATUSES } from "./types";

interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateStudent(data: Record<string, unknown>): ValidationResult {
  const errors: Record<string, string> = {};

  // Name validation
  if (!data.name || typeof data.name !== "string" || data.name.trim().length === 0) {
    errors.name = "Name is required";
  } else if (data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  } else if (data.name.trim().length > 100) {
    errors.name = "Name must be at most 100 characters";
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || typeof data.email !== "string" || data.email.trim().length === 0) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = "Please enter a valid email address";
  }

  // Age validation
  const age = Number(data.age);
  if (data.age === undefined || data.age === null || data.age === "") {
    errors.age = "Age is required";
  } else if (isNaN(age) || !Number.isInteger(age)) {
    errors.age = "Age must be a whole number";
  } else if (age < 16) {
    errors.age = "Student must be at least 16 years old";
  } else if (age > 100) {
    errors.age = "Age must be 100 or less";
  }

  // Course validation
  if (!data.course || typeof data.course !== "string") {
    errors.course = "Course is required";
  } else if (!COURSES.includes(data.course as (typeof COURSES)[number])) {
    errors.course = "Please select a valid course";
  }

  // Status validation
  if (!data.status || typeof data.status !== "string") {
    errors.status = "Status is required";
  } else if (!STATUSES.includes(data.status as (typeof STATUSES)[number])) {
    errors.status = "Please select a valid status";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

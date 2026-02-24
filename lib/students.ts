import { Student, StudentFormData } from "./types";

let students: Student[] = [
  {
    id: "s001",
    name: "Alice Johnson",
    email: "alice.johnson@university.edu",
    age: 21,
    course: "Computer Science",
    status: "Active",
    enrollmentDate: "2024-09-01",
  },
  {
    id: "s002",
    name: "Bob Williams",
    email: "bob.williams@university.edu",
    age: 23,
    course: "Mathematics",
    status: "Active",
    enrollmentDate: "2023-09-01",
  },
  {
    id: "s003",
    name: "Carol Davis",
    email: "carol.davis@university.edu",
    age: 22,
    course: "Physics",
    status: "Graduated",
    enrollmentDate: "2021-09-01",
  },
  {
    id: "s004",
    name: "David Martinez",
    email: "david.martinez@university.edu",
    age: 20,
    course: "Engineering",
    status: "Active",
    enrollmentDate: "2025-01-15",
  },
  {
    id: "s005",
    name: "Eva Chen",
    email: "eva.chen@university.edu",
    age: 24,
    course: "Data Science",
    status: "Active",
    enrollmentDate: "2024-01-10",
  },
  {
    id: "s006",
    name: "Frank Thompson",
    email: "frank.thompson@university.edu",
    age: 19,
    course: "Business Administration",
    status: "Inactive",
    enrollmentDate: "2024-09-01",
  },
  {
    id: "s007",
    name: "Grace Kim",
    email: "grace.kim@university.edu",
    age: 22,
    course: "Psychology",
    status: "Active",
    enrollmentDate: "2023-09-01",
  },
  {
    id: "s008",
    name: "Henry Lee",
    email: "henry.lee@university.edu",
    age: 25,
    course: "English Literature",
    status: "Graduated",
    enrollmentDate: "2020-09-01",
  },
  {
    id: "s009",
    name: "Isabella Garcia",
    email: "isabella.garcia@university.edu",
    age: 21,
    course: "Chemistry",
    status: "Active",
    enrollmentDate: "2024-09-01",
  },
  {
    id: "s010",
    name: "Jack Robinson",
    email: "jack.robinson@university.edu",
    age: 20,
    course: "Biology",
    status: "Active",
    enrollmentDate: "2025-01-15",
  },
  {
    id: "s011",
    name: "Karen Patel",
    email: "karen.patel@university.edu",
    age: 23,
    course: "Computer Science",
    status: "Graduated",
    enrollmentDate: "2021-09-01",
  },
  {
    id: "s012",
    name: "Liam O'Brien",
    email: "liam.obrien@university.edu",
    age: 18,
    course: "Mathematics",
    status: "Active",
    enrollmentDate: "2025-09-01",
  },
  {
    id: "s013",
    name: "Mia Nguyen",
    email: "mia.nguyen@university.edu",
    age: 22,
    course: "Data Science",
    status: "Inactive",
    enrollmentDate: "2023-01-10",
  },
  {
    id: "s014",
    name: "Noah Wilson",
    email: "noah.wilson@university.edu",
    age: 26,
    course: "Engineering",
    status: "Graduated",
    enrollmentDate: "2020-01-15",
  },
  {
    id: "s015",
    name: "Olivia Brown",
    email: "olivia.brown@university.edu",
    age: 19,
    course: "Psychology",
    status: "Active",
    enrollmentDate: "2025-09-01",
  },
  {
    id: "s016",
    name: "Peter Zhang",
    email: "peter.zhang@university.edu",
    age: 21,
    course: "Physics",
    status: "Active",
    enrollmentDate: "2024-01-10",
  },
  {
    id: "s017",
    name: "Quinn Adams",
    email: "quinn.adams@university.edu",
    age: 24,
    course: "Business Administration",
    status: "Inactive",
    enrollmentDate: "2022-09-01",
  },
  {
    id: "s018",
    name: "Rachel Scott",
    email: "rachel.scott@university.edu",
    age: 20,
    course: "Chemistry",
    status: "Active",
    enrollmentDate: "2025-01-15",
  },
];

export function getAllStudents(): Student[] {
  return [...students];
}

export function getStudentById(id: string): Student | undefined {
  return students.find((s) => s.id === id);
}

export function addStudent(data: StudentFormData): Student {
  const newStudent: Student = {
    id: crypto.randomUUID(),
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    age: Number(data.age),
    course: data.course,
    status: data.status,
    enrollmentDate: new Date().toISOString().split("T")[0],
  };
  students.push(newStudent);
  return newStudent;
}

export function deleteStudent(id: string): boolean {
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) return false;
  students.splice(index, 1);
  return true;
}

import { NextRequest, NextResponse } from "next/server";
import { getAllStudents, addStudent } from "@/lib/students";
import { validateStudent } from "@/lib/validation";
import { StudentStatus } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.toLowerCase() || "";
  const course = searchParams.get("course") || "";
  const status = searchParams.get("status") || "";
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
  const limit = Math.max(1, Math.min(50, parseInt(searchParams.get("limit") || "8", 10)));

  let filtered = getAllStudents();

  if (search) {
    filtered = filtered.filter(
      (s) =>
        s.name.toLowerCase().includes(search) ||
        s.email.toLowerCase().includes(search)
    );
  }

  if (course) {
    filtered = filtered.filter((s) => s.course === course);
  }

  if (status) {
    filtered = filtered.filter((s) => s.status === status);
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const paginatedStudents = filtered.slice(start, start + limit);

  return NextResponse.json({
    students: paginatedStudents,
    total,
    page,
    limit,
    totalPages,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = validateStudent(body);

    if (!validation.valid) {
      return NextResponse.json({ errors: validation.errors }, { status: 400 });
    }

    const student = addStudent({
      name: body.name,
      email: body.email,
      age: body.age,
      course: body.course,
      status: body.status as StudentStatus,
    });

    return NextResponse.json(student, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}

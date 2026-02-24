"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Student } from "@/lib/types";
import StatusBadge from "@/components/StatusBadge";
import Toast from "@/components/Toast";

export default function StudentDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  useEffect(() => {
    async function fetchStudent() {
      try {
        const res = await fetch(`/api/students/${params.id}`);
        if (res.status === 404) {
          setNotFound(true);
          return;
        }
        const data: Student = await res.json();
        setStudent(data);
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    fetchStudent();
  }, [params.id]);

  const handleCloseToast = useCallback(() => setToast(null), []);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/students/${params.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        setToast({ message: data.error || "Failed to delete student", type: "error" });
        setDeleting(false);
        return;
      }
      setToast({ message: "Student deleted successfully!", type: "success" });
      setTimeout(() => router.push("/students"), 1200);
    } catch {
      setToast({ message: "Something went wrong. Please try again.", type: "error" });
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <div className="w-16 h-16 bg-gray-200 rounded-full animate-pulse-subtle mb-6" />
          <div className="w-48 h-6 bg-gray-200 rounded animate-pulse-subtle mb-3" />
          <div className="w-64 h-4 bg-gray-100 rounded animate-pulse-subtle mb-8" />
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-24 h-4 bg-gray-100 rounded animate-pulse-subtle" />
                <div className="w-40 h-4 bg-gray-200 rounded animate-pulse-subtle" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Student Not Found</h2>
        <p className="text-gray-500 mb-6">The student you&apos;re looking for doesn&apos;t exist or has been removed.</p>
        <Link
          href="/students"
          className="inline-block px-6 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors"
        >
          Back to Students
        </Link>
      </div>
    );
  }

  if (!student) return null;

  const details = [
    { label: "Email", value: student.email },
    { label: "Age", value: student.age.toString() },
    { label: "Course", value: student.course },
    { label: "Enrollment Date", value: new Date(student.enrollmentDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) },
    { label: "Student ID", value: student.id },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {toast && <Toast message={toast.message} type={toast.type} onClose={handleCloseToast} />}

      {/* Back link */}
      <Link
        href="/students"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-6 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Students
      </Link>

      {/* Student card */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 h-32 sm:h-36" />
        <div className="px-6 sm:px-8 pb-8">
          {/* Avatar overlapping the banner */}
          <div className="-mt-12 mb-6">
            <div className="w-24 h-24 bg-white border-4 border-white rounded-full flex items-center justify-center shadow-md">
              <span className="text-slate-700 font-bold text-2xl">
                {student.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
                  .slice(0, 2)}
              </span>
            </div>
          </div>
          {/* Name, course, and badge in a clean row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{student.name}</h1>
              <p className="text-gray-500 text-sm mt-1">{student.course}</p>
            </div>
            <StatusBadge status={student.status} />
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {details.map((d) => (
              <div key={d.label} className="bg-gray-50 rounded-lg px-4 py-3">
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{d.label}</p>
                <p className="text-sm text-gray-900 mt-1 break-all">{d.value}</p>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="border-t border-gray-200 pt-6">
            {!confirmDelete ? (
              <button
                onClick={() => setConfirmDelete(true)}
                className="px-5 py-2.5 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
              >
                Delete Student
              </button>
            ) : (
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <p className="text-sm text-gray-700">Are you sure? This action cannot be undone.</p>
                <div className="flex gap-2">
                  <button
                    onClick={handleDelete}
                    disabled={deleting}
                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
                  >
                    {deleting ? "Deleting..." : "Yes, Delete"}
                  </button>
                  <button
                    onClick={() => setConfirmDelete(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

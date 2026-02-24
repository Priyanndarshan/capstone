"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Student, PaginatedResponse } from "@/lib/types";
import StudentCard from "@/components/StudentCard";
import SearchFilter from "@/components/SearchFilter";
import Pagination from "@/components/Pagination";

export default function StudentsListPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (course) params.set("course", course);
      if (status) params.set("status", status);
      params.set("page", page.toString());
      params.set("limit", "8");

      const res = await fetch(`/api/students?${params.toString()}`);
      const data: PaginatedResponse = await res.json();

      setStudents(data.students);
      setTotalPages(data.totalPages);
      setTotal(data.total);
    } catch (err) {
      console.error("Failed to fetch students:", err);
    } finally {
      setLoading(false);
    }
  }, [search, course, status, page]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  useEffect(() => {
    setPage(1);
  }, [search, course, status]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Students</h1>
          <p className="text-sm text-gray-500 mt-1">
            {total} student{total !== 1 ? "s" : ""} found
          </p>
        </div>
        <Link
          href="/students/new"
          className="w-full sm:w-auto px-5 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors text-center"
        >
          + Add Student
        </Link>
      </div>

      {/* Search & Filters */}
      <div className="mb-6">
        <SearchFilter
          search={search}
          course={course}
          status={status}
          onSearchChange={setSearch}
          onCourseChange={setCourse}
          onStatusChange={setStatus}
        />
      </div>

      {/* Student Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse-subtle" />
                <div className="w-16 h-6 bg-gray-200 rounded-full animate-pulse-subtle" />
              </div>
              <div className="w-3/4 h-5 bg-gray-200 rounded animate-pulse-subtle mb-2" />
              <div className="w-full h-4 bg-gray-100 rounded animate-pulse-subtle" />
              <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between">
                <div className="w-24 h-4 bg-gray-100 rounded animate-pulse-subtle" />
                <div className="w-12 h-4 bg-gray-100 rounded animate-pulse-subtle" />
              </div>
            </div>
          ))}
        </div>
      ) : students.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">No students found</h3>
          <p className="text-gray-500 text-sm">Try adjusting your search or filter criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {students.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  );
}

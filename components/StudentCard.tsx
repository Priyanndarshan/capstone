import Link from "next/link";
import { Student } from "@/lib/types";
import StatusBadge from "./StatusBadge";

export default function StudentCard({ student }: { student: Student }) {
  return (
    <Link
      href={`/students/${student.id}`}
      className="block bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md hover:border-slate-300 transition-all duration-200 group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
          <span className="text-slate-600 font-semibold text-sm">
            {student.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
              .slice(0, 2)}
          </span>
        </div>
        <StatusBadge status={student.status} />
      </div>

      <h3 className="font-semibold text-slate-900 group-hover:text-teal-600 transition-colors">
        {student.name}
      </h3>
      <p className="text-sm text-slate-500 mt-0.5">{student.email}</p>

      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-sm">
        <span className="text-slate-600">{student.course}</span>
        <span className="text-slate-400">Age {student.age}</span>
      </div>
    </Link>
  );
}

import { StudentStatus } from "@/lib/types";

const statusConfig: Record<StudentStatus, { bg: string; text: string; dot: string }> = {
  Active: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  Inactive: { bg: "bg-red-50", text: "text-red-700", dot: "bg-red-500" },
  Graduated: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-500" },
};

export default function StatusBadge({ status }: { status: StudentStatus }) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {status}
    </span>
  );
}

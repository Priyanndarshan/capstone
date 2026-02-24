"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
import Toast from "@/components/Toast";

type RawRow = Record<string, unknown>;

function detectColumn(keys: string[], patterns: RegExp[]) {
  for (const p of patterns) {
    const found = keys.find((k) => p.test(k));
    if (found) return found;
  }
  return null;
}

export default function ImportPage() {
  const router = useRouter();
  const [fileName, setFileName] = useState<string | null>(null);
  const [preview, setPreview] = useState<any[]>([]);
  const [errors, setErrors] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFile = async (file: File | null) => {
    setErrors(null);
    setPreview([]);
    setFileName(null);
    if (!file) return;
    setFileName(file.name);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows: RawRow[] = XLSX.utils.sheet_to_json(sheet, { defval: "" });

      if (!rows || rows.length === 0) {
        setErrors("No rows found in the spreadsheet.");
        return;
      }

      const keys = Object.keys(rows[0]);
      const nameKey = detectColumn(keys, [/^name$/i, /full.*name/i, /student.*name/i]);
      const emailKey = detectColumn(keys, [/email/i]);
      const ageKey = detectColumn(keys, [/age/i]);
      const courseKey = detectColumn(keys, [/course/i]);
      const statusKey = detectColumn(keys, [/status/i]);

      if (!nameKey || !emailKey || !ageKey || !courseKey || !statusKey) {
        setErrors(
          "Couldn't auto-detect required columns. Ensure your sheet has columns: Name, Email, Age, Course, Status (headers can vary)."
        );
        return;
      }

      const mapped = rows.map((r, idx) => ({
        _row: idx + 1,
        name: String(r[nameKey] ?? "").trim(),
        email: String(r[emailKey] ?? "").trim(),
        age: r[ageKey] === "" ? "" : Number(r[ageKey]),
        course: String(r[courseKey] ?? "").trim(),
        status: String(r[statusKey] ?? "").trim(),
      }));

      setPreview(mapped.slice(0, 20));
      setToast({ message: `Parsed ${mapped.length} rows. Preview ready.`, type: "success" });
    } catch (e) {
      setErrors("Failed to parse the file. Ensure it's a valid Excel or CSV file.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors(null);
    try {
      const input = document.getElementById("file-input") as HTMLInputElement | null;
      const file = input?.files?.[0];
      if (!file) {
        setErrors("No file selected.");
        setLoading(false);
        return;
      }
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows: RawRow[] = XLSX.utils.sheet_to_json(sheet, { defval: "" });
      const keys = Object.keys(rows[0]);
      const nameKey = detectColumn(keys, [/^name$/i, /full.*name/i, /student.*name/i]);
      const emailKey = detectColumn(keys, [/email/i]);
      const ageKey = detectColumn(keys, [/age/i]);
      const courseKey = detectColumn(keys, [/course/i]);
      const statusKey = detectColumn(keys, [/status/i]);
      const mapped = rows.map((r, idx) => ({
        name: String(r[nameKey] ?? "").trim(),
        email: String(r[emailKey] ?? "").trim(),
        age: r[ageKey] === "" ? "" : Number(r[ageKey]),
        course: String(r[courseKey] ?? "").trim(),
        status: String(r[statusKey] ?? "").trim(),
      }));

      const res = await fetch("/api/students/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ students: mapped }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrors(data.error || "Import failed");
        setLoading(false);
        return;
      }
      const added = data.added?.length ?? 0;
      const failed = data.errors?.length ?? 0;
      setToast({ message: `Import complete: ${added} added, ${failed} failed. Redirecting...`, type: "success" });
      setTimeout(() => router.push("/students"), 1000);
      setLoading(false);
    } catch (e) {
      setErrors("Import failed due to an unexpected error.");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <h1 className="text-2xl font-bold text-slate-900 mb-2">Import Students</h1>
      <p className="text-sm text-slate-500 mb-6">Upload an Excel or CSV file with columns: Name, Email, Age, Course, Status.</p>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Spreadsheet file</label>
          <input id="file-input" type="file" accept=".xlsx,.xls,.csv" onChange={(e) => handleFile(e.target.files?.[0] ?? null)} />
          {fileName && <p className="text-xs text-slate-500 mt-2">Selected: {fileName}</p>}
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={loading} className="px-4 py-2 bg-slate-900 text-white rounded-md">
            {loading ? "Importing..." : "Import"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPreview([]);
              setErrors(null);
              setFileName(null);
              const input = document.getElementById("file-input") as HTMLInputElement | null;
              if (input) input.value = "";
            }}
            className="px-4 py-2 bg-white border rounded-md"
          >
            Reset
          </button>
        </div>

        {errors && <p className="text-sm text-red-600">{errors}</p>}

        {preview.length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-slate-900 mb-2">Preview (first {preview.length} rows)</h3>
            <div className="overflow-auto">
              <table className="min-w-full text-sm text-left">
                <thead>
                  <tr>
                    <th className="px-3 py-2">#</th>
                    <th className="px-3 py-2">Name</th>
                    <th className="px-3 py-2">Email</th>
                    <th className="px-3 py-2">Age</th>
                    <th className="px-3 py-2">Course</th>
                    <th className="px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {preview.map((r, i) => (
                    <tr key={i} className="border-t">
                      <td className="px-3 py-2 align-top">{r._row}</td>
                      <td className="px-3 py-2 align-top">{r.name}</td>
                      <td className="px-3 py-2 align-top">{r.email}</td>
                      <td className="px-3 py-2 align-top">{String(r.age)}</td>
                      <td className="px-3 py-2 align-top">{r.course}</td>
                      <td className="px-3 py-2 align-top">{r.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}


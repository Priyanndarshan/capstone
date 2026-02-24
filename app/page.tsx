import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero */}
      <section className="relative bg-slate-900 text-white overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-slate-800 opacity-60" />
          <div className="absolute bottom-[-30%] left-[-5%] w-[400px] h-[400px] rounded-full bg-slate-800 opacity-40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 w-full">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-medium text-slate-400 uppercase tracking-widest mb-4">
              Student Management System
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Organize. Track.
              <br />
              <span className="text-teal-400">Succeed.</span>
            </h1>

            <p className="mt-6 text-lg text-slate-300 max-w-none leading-relaxed">
              A streamlined platform for managing student records, enrollment,
              and academic tracking — built for clarity and speed.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/students"
                className="inline-flex items-center justify-center px-7 py-3 bg-teal-500 text-white font-semibold rounded-lg hover:bg-teal-600 transition-colors text-sm"
              >
                View Students
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/students/new"
                className="inline-flex items-center justify-center px-7 py-3 bg-white/10 text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-colors text-sm"
              >
                Add Student
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features removed as requested */}

      {/* CTA */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Ready to get started?</h2>
              <p className="text-slate-500 mt-1 text-sm">
                Explore the directory, enroll students, or import from a spreadsheet.
              </p>
            </div>
            <div className="flex gap-3 w-full sm:w-auto">
              <Link
                href="/students"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center px-6 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors"
              >
                Open Dashboard
              </Link>
              <Link
                href="/students/import"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center px-6 py-2.5 bg-white text-slate-700 text-sm font-medium rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors"
              >
                Import Excel
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

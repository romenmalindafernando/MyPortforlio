import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  X,
  GraduationCap,
  BookOpen,
  Award,
} from "lucide-react";

export default function AcademicResultsModal({
  school,
  onClose,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  const exams = [...(school.examinations || [])].sort(
    (a, b) => Number(b.year) - Number(a.year)
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="academic-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="project-modal-scroll fixed inset-0 m-auto
        max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl
        overflow-y-auto rounded-3xl border border-white/10
        bg-[#101e30] p-0 text-white shadow-2xl
        backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="p-5 sm:p-10"
      >

        {/* Header */}

        <div className="flex items-start justify-between gap-3">

          <div className="flex items-center gap-4">

            <img
              src={school.logo}
              alt={`${school.institution} logo`}
              className="h-14 w-14 shrink-0 object-contain
                sm:h-20 sm:w-20"
            />

            <div>
              <p className="text-xs font-semibold uppercase
                tracking-widest text-teal-400">
                Academic Record
              </p>

              <h2
                id="academic-modal-title"
                className="mt-2 text-xl font-bold sm:text-3xl"
              >
                {school.institution}
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Grade 1 - Grade 13 | 2008 - 2022
              </p>
            </div>

          </div>

          <button
            type="button"
            aria-label="Close academic results"
            onClick={onClose}
            className="shrink-0 rounded-full border
              border-white/10 p-2 text-slate-400
              transition hover:bg-white/10 hover:text-white"
          >
            <X size={22} />
          </button>

        </div>

        {/* A/L and O/L Examinations */}

        {exams.map((exam, index) => {
          const isAdvancedLevel = exam.year === "2022";

          const Icon = isAdvancedLevel
            ? GraduationCap
            : BookOpen;

          const subjectOrder = isAdvancedLevel
            ? [
                "Combined Mathematics",
                "Physics",
                "Chemistry",
                "General English",
              ]
            : [
                "Mathematics",
                "Science",
                "English",
                "Sinhala",
                "Buddhism",
                "History",
                "Accounting and Business Studies",
                "Western Music",
                "Health Sciences",
              ];

          const rank = (subject) => {
            const position = subjectOrder.indexOf(subject);
            return position === -1 ? 999 : position;
          };

          const results = [...exam.results].sort(
            (a, b) => rank(a.subject) - rank(b.subject)
          );

          return (
            <section
              key={exam.title}
              className="mt-9 border-t border-white/10 pt-8"
            >

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0
                  items-center justify-center rounded-xl
                  bg-teal-500/10 text-teal-400">
                  <Icon size={24} />
                </div>

                <div>
                  <p className="text-xs font-semibold
                    tracking-widest text-teal-400">
                    {String(index + 1).padStart(2, "0")}
                    {" / "}
                    {exam.year}
                  </p>

                  <h3 className="mt-2 text-lg font-bold
                    leading-7 sm:text-xl">
                    {exam.title}
                  </h3>

                  {exam.stream && (
                    <p className="mt-2 text-sm text-slate-400">
                      {exam.stream}
                    </p>
                  )}

                </div>
              </div>

              {/* Results summary */}

              <div className="mt-6 grid grid-cols-2 gap-3">

                {exam.summary.map((result) => (
                  <div
                    key={result.label}
                    className="rounded-xl border border-white/5
                      bg-[#08111f] p-4"
                  >
                    <p className="text-left text-2xl
                      font-bold text-teal-300">
                      {result.value}
                    </p>

                    <p className="mt-2 text-left text-xs
                      text-slate-400">
                      {result.label}
                    </p>
                  </div>
                ))}

              </div>

              {isAdvancedLevel && (
                <p className="mt-3 text-left text-xs
                  text-slate-400">
                  Results summary includes General English.
                </p>
              )}

              {/* Subject results table */}

              <div className="mt-6 overflow-hidden
                rounded-xl border border-white/10">

                <div className="flex justify-between
                  bg-white/5 px-4 py-3 text-xs font-semibold
                  uppercase tracking-widest text-slate-400">
                  <span>Subject</span>
                  <span>Grade</span>
                </div>

                {results.map((result) => (
                  <div
                    key={result.subject}
                    className="flex items-center justify-between
                      gap-4 border-t border-white/5 px-4 py-3
                      transition hover:bg-teal-500/5"
                  >

                    <span className="text-sm leading-6
                      text-slate-300">
                      {result.subject}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0
                        items-center justify-center rounded-lg
                        text-sm font-bold ${
                          result.grade === "A"
                            ? "bg-teal-500/15 text-teal-300"
                            : result.grade === "B"
                            ? "bg-cyan-500/10 text-cyan-300"
                            : "bg-white/5 text-slate-300"
                        }`}
                    >
                      {result.grade}
                    </span>

                  </div>
                ))}

              </div>

            </section>
          );
        })}

        {/* Grade 5 Scholarship Examination */}

        {school.scholarship && (
          <section className="mt-9 border-t border-white/10 pt-8">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0
                items-center justify-center rounded-xl
                bg-teal-500/10 text-teal-400">
                <Award size={24} />
              </div>

              <div>
                <p className="text-xs font-semibold
                  tracking-widest text-teal-400">
                  03 / {school.scholarship.year}
                </p>

                <h3 className="mt-2 text-lg font-bold
                  leading-7 sm:text-xl">
                  Grade 5 Scholarship Examination
                </h3>
              </div>

            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">

              {[
                {
                  value: school.scholarship.marks,
                  label: "Marks obtained",
                },
                {
                  value: school.scholarship.cutoff,
                  label: "Cut-off mark",
                },
                {
                  value: "+" + (
                    school.scholarship.marks -
                    school.scholarship.cutoff
                  ),
                  label: "Above cut-off",
                },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/5
                    bg-[#08111f] p-4"
                >
                  <p className="text-left text-2xl
                    font-bold text-teal-300">
                    {metric.value}
                  </p>

                  <p className="mt-2 text-left text-xs
                    text-slate-400">
                    {metric.label}
                  </p>
                </div>
              ))}

            </div>

            <p className="mt-5 text-justify text-sm
              leading-7 text-slate-400">
              Successfully exceeded the required scholarship
              examination cut-off mark by{" "}
              {school.scholarship.marks -
                school.scholarship.cutoff} marks.
            </p>

          </section>
        )}

        {/* Footer */}

        <div className="mt-10 flex justify-end
          border-t border-white/10 pt-6">

          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-teal-600 px-6 py-3
              text-sm font-semibold text-white
              transition hover:bg-teal-500"
          >
            Close Academic Record
          </button>

        </div>

      </motion.div>
    </dialog>
  );
}

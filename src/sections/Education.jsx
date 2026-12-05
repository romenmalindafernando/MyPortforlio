import {
  ChartNoAxesCombined as StatisticsIcon,
  CodeXml as ComputerScienceIcon,
  Sigma as MathematicsIcon,
} from "lucide-react";

import { useState } from "react";
import AcademicResultsModal from "../components/AcademicResultsModal";
import { motion } from "framer-motion";
import {
  GraduationCap,
  School,
  MapPin,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    institution: "University of Kelaniya",
    logo: "/kln-logo.png",
    institutionUrl: "https://www.kln.ac.lk/",
    department: "Department of Statistics and Computer Science",
    departmentUrl: "https://dscs.kln.ac.lk/",
    qualification: "BSc in Statistics and Computer Science",
    faculty: "Faculty of Science",
    location: "Sri Lanka",
    status: "Undergraduate",
    description:
      "Pursuing a Bachelor of Science degree in Statistics and Computer Science at the University of Kelaniya, with an interdisciplinary academic background encompassing Statistics, Computer Science and Pure Mathematics. My undergraduate studies have developed a strong foundation in quantitative reasoning, statistical modelling, computational problem-solving and mathematical analysis, enabling me to apply analytical and computational techniques to real-world research and business challenges.",
    disciplines: [
      {
        title: "Statistics",
        description:
          "Statistical inference, probability distributions, regression, correlation, hypothesis testing, ANOVA and time-series analysis.",
      },
      {
        title: "Computer Science",
        description:
          "Programming, database management, software development and computational problem-solving.",
      },
      {
        title: "Pure Mathematics",
        description:
          "Mathematical reasoning, abstract thinking, logical analysis and quantitative problem-solving.",
      },
    ],
    subjects: [
      "Data Analytics",
      "Statistical Modelling",
      "Business Intelligence",
      "Time-Series Analysis",
      "Data Visualization",
      "Research Methodology",
      "Database Management",
      "Mathematical Analysis",
    ],
  },
  {
    icon: School,
    institution: "Prince of Wales College",
    institutionUrl: "https://princeofwales.edu.lk/",
    logo: "/pwc-logo.webp",
    qualification: "Primary and Secondary Education",
    location: "Moratuwa, Sri Lanka",
    status: "2008 - 2022",
    description:
      "Completed my primary and secondary education from Grade 1 to Grade 13 at Prince of Wales College, Moratuwa, between 2008 and 2022. Throughout my school education, I developed a strong academic foundation in mathematics, physical sciences, languages and business studies. My subsequent studies in the Physical Science stream strengthened my quantitative reasoning, scientific understanding and analytical problem-solving skills, providing a foundation for my undergraduate studies in Statistics and Computer Science.",

    scholarship: {
      year: "2012",
      marks: 164,
      cutoff: 152,
    },

    examinations: [
      {
        title: "G.C.E. Ordinary Level Examination",
        year: "2018",
        summary: [
          { value: "8 A's", label: "Distinction passes" },
          { value: "1 C", label: "Credit pass" },
        ],
        results: [
          { subject: "Mathematics", grade: "A" },
          { subject: "Science", grade: "A" },
          { subject: "Sinhala", grade: "A" },
          { subject: "Buddhism", grade: "A" },
          { subject: "English", grade: "A" },
          { subject: "Western Music", grade: "A" },
          { subject: "Health Sciences", grade: "A" },
          {
            subject: "Accounting and Business Studies",
            grade: "A",
          },
          { subject: "History", grade: "C" },
        ],
      },
      {
        title: "G.C.E. Advanced Level Examination",
        year: "2022",
        stream: "Physical Science Stream",
        summary: [
          { value: "2 B's", label: "Very good passes" },
          { value: "2 C's", label: "Credit passes" },
        ],
        results: [
          { subject: "Physics", grade: "B" },
          { subject: "Chemistry", grade: "C" },
          { subject: "Combined Mathematics", grade: "C" },
          { subject: "General English", grade: "B" },
        ],
      },
    ],

    subjects: [
      "Mathematics",
      "Physical Sciences",
      "Scientific Reasoning",
      "English Language",
      "Business Studies",
      "Analytical Thinking",
    ],
  },
];

export default function Education() {
  const [selectedSchool, setSelectedSchool] = useState(null);
  return (
    <section
      id="education"
      className="relative overflow-hidden border-t
        border-white/5 bg-[#08111f] py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute
        -right-40 top-10 h-96 w-96 rounded-full
        bg-teal-500/5 blur-[120px]" />

      <div className="container-main relative">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase
            tracking-[0.25em] text-teal-400">
            06 / Education
          </p>

          <h2 className="mt-5 text-4xl font-bold
            tracking-tight text-white sm:text-5xl">
            Academic
            <span className="text-teal-400"> foundation.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8
            text-slate-400">
            Building a strong foundation in statistics,
            computing and analytical problem-solving.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">

          {education.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.institution}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                }}
                className="group relative overflow-hidden
                  rounded-2xl border border-white/10
                  bg-[#142B49]/30 p-7 transition
                  duration-300 hover:-translate-y-1
                  hover:border-teal-500/40 sm:p-9"
              >
                <div className="pointer-events-none
                  absolute right-0 top-0 h-32 w-32
                  rounded-full bg-teal-500/5 blur-3xl" />

                <div className="relative">

                  <div className="flex items-center
                    justify-between gap-3">

                    <div className={
  item.logo
    ? "academic-premium-logo relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl sm:h-28 sm:w-28"
    : "flex h-14 w-14 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400"
}>

                      {item.logo ? (
  <img
    src={item.logo}
    alt={`${item.institution} logo`}
    className="h-full w-full object-contain p-1"
  />
) : (
  <Icon size={28} />
)}

                    </div>

                    {item.status && (
                      <span className="rounded-full
                        border border-teal-500/20
                        bg-teal-500/10 px-3 py-1
                        text-xs text-teal-300">
                        {item.status}
                      </span>
                    )}

                  </div>

                  <h3 className="mt-7 text-2xl font-bold text-white">
  {item.institutionUrl ? (
    <a
      href={item.institutionUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group/institution inline-flex items-center
        gap-2 transition-colors duration-300
        hover:text-teal-300"
      title={`Visit ${item.institution}`}
    >
      <span className="underline-offset-4
        group-hover/institution:underline">
        {item.institution}
      </span>

      <ArrowUpRight
        size={19}
        aria-hidden="true"
        className="shrink-0 text-teal-400
          transition-transform duration-300
          group-hover/institution:-translate-y-0.5
          group-hover/institution:translate-x-0.5"
      />
    </a>
  ) : (
    item.institution
  )}
</h3>

                  <p className="mt-3 font-medium
                    leading-7 text-teal-300">
                    {item.qualification}
                  </p>

                  {item.department && (
  <div className="mt-3">
    <a
      href={item.departmentUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={`Visit ${item.department}`}
      className="group/department inline-flex items-center
        gap-2 text-sm font-medium leading-6
        text-teal-400 transition-colors duration-300
        hover:text-teal-200"
    >
      <span className="underline-offset-4
        group-hover/department:underline">
        {item.department}
      </span>

      <ArrowUpRight
        size={15}
        aria-hidden="true"
        className="shrink-0 transition-transform
          duration-300
          group-hover/department:-translate-y-0.5
          group-hover/department:translate-x-0.5"
      />
    </a>
  </div>
)}

{item.faculty && (
                    <p className="mt-2 text-sm text-slate-400">
                      {item.faculty}
                    </p>
                  )}

                  <div className="mt-4 flex items-center
                    gap-2 text-sm text-slate-500">

                    <MapPin size={15} />
                    {item.location}

                  </div>

                  <p className="mt-5 text-sm
                    leading-7 text-slate-400">
                    {item.description}
                  </p>

                  {item.disciplines?.length > 0 && (
  <div className="mt-7 border-t border-white/10 pt-6">

    <h4 className="text-sm font-semibold uppercase
      tracking-widest text-teal-400">
      Academic Disciplines
    </h4>

    <div className="mt-5 space-y-4">

      {item.disciplines.map((discipline) => (
        <div
          key={discipline.title}
          className="flex items-start gap-4 rounded-xl
            border border-white/5 bg-[#08111f]/50 p-4
            transition hover:border-teal-500/30"
        >
          <div className="academic-discipline-icon
            flex h-12 w-12 shrink-0
            items-center justify-center rounded-xl
            border border-teal-500/20
            bg-teal-500/10 text-teal-400">

            {discipline.title === "Statistics" ? (
              <StatisticsIcon size={24} />
            ) : discipline.title === "Computer Science" ? (
              <ComputerScienceIcon size={24} />
            ) : discipline.title === "Pure Mathematics" ? (
              <MathematicsIcon size={24} />
            ) : (
              <BookOpen size={24} />
            )}

          </div>

          <div>
            <h5 className="font-semibold text-white">
              {discipline.title}
            </h5>

            <p className="mt-2 text-sm leading-6
              text-slate-400">

              {discipline.description}

            </p>
          </div>
        </div>
      ))}

    </div>
  </div>
)}

{/* National Examinations */}

{item.examinations?.length > 0 && (
  <div className="mt-7 border-t border-white/10 pt-6">

    <h4 className="text-sm font-semibold uppercase
      tracking-widest text-teal-400">
      National Examinations
    </h4>

    <ul className="mt-5 space-y-5">

      {[
        ...item.examinations,
        ...(item.scholarship
          ? [{
              title: "Grade 5 Scholarship Examination",
              year: item.scholarship.year,
            }]
          : []),
      ]
        .sort((a, b) => Number(b.year) - Number(a.year))
        .map((exam) => (
          <li
            key={exam.title}
            className="flex items-start gap-3"
          >

            <span className="mt-2 h-1.5 w-1.5
              shrink-0 rounded-full bg-teal-400" />

            <div className="min-w-0 flex-1">

              <p className="text-left text-sm font-medium
                leading-6 text-slate-300">
                {exam.title}
              </p>

              {exam.stream && (
                <p className="mt-1 text-left text-xs
                  leading-5 text-slate-400">
                  {exam.stream}
                </p>
              )}

            </div>

            <span className="shrink-0 rounded-md
              bg-teal-500/10 px-2 py-1
              text-xs font-semibold text-teal-300">
              {exam.year}
            </span>

          </li>
        ))}

    </ul>

    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => setSelectedSchool(item)}
      className="group/results mt-7 inline-flex
        items-center gap-2 rounded-xl
        border border-teal-500/30
        bg-teal-500/10 px-5 py-3
        text-sm font-semibold text-teal-300
        transition duration-300
        hover:border-teal-400/60
        hover:bg-teal-500/20
        hover:text-teal-200"
    >

      See More - Academic Results

      <ArrowUpRight
        size={17}
        aria-hidden="true"
        className="transition-transform duration-300
          group-hover/results:-translate-y-0.5
          group-hover/results:translate-x-0.5"
      />

    </button>

  </div>
)}

{item.subjects.length > 0 && (
                    <div className="mt-7 border-t
                      border-white/10 pt-6">

                      <div className="flex items-center
                        gap-2 text-sm text-slate-300">

                        <BookOpen size={16} />
                        Applied Academic Focus

                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">

                        {item.subjects.map((subject) => (
                          <span
                            key={subject}
                            className="rounded-lg border
                              border-white/10 bg-white/[0.04]
                              px-3 py-2 text-xs text-slate-300"
                          >
                            {subject}
                          </span>
                        ))}

                      </div>
                    </div>
                  )}

                </div>
              </motion.article>
            );
          })}

        </div>
      </div>
          {selectedSchool && (
        <AcademicResultsModal
          school={selectedSchool}
          onClose={() => setSelectedSchool(null)}
        />
      )}

    </section>
  );
}









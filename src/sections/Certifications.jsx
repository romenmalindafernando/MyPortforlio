import { useState } from "react";

import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
} from "lucide-react";



const certifications = [
  {
    id: 1,
    title: "Data Science Professional Certificate",
    issuer: "IBM",
    logo: "/certifications/ibm.webp",
    category: "Data Science & Analytics",
    skills: [
      "Python",
      "Data Science",
      "Data Analysis",
    ],
  },
  {
    id: 2,
    title: "Data Analysis Professional Certificate",
    issuer: "Google",
    logo: "/certifications/google.webp",
    category: "Data Science & Analytics",
    skills: [
      "Data Analysis",
      "Data Cleaning",
      "Data Visualization",
    ],
  },
  {
    id: 3,
    title: "Microsoft Data Analysis with SQL, Excel & Power BI Specialization",
    issuer: "Microsoft",
    logo: "/certifications/microsoft.webp",
    category: "Data Science & Analytics",
    skills: [
      "Microsoft Excel",
      "SQL",
      "Power BI",
    ],
  },
  {
    id: 4,
    title: "Business Statistics and Analysis Specialization",
    issuer: "Rice University",
    logo: "/certifications/rice.webp",
    category: "Business & Statistics",
    skills: [
      "Business Statistics",
      "Statistical Analysis",
      "Decision Support",
    ],
  },
  {
    id: 5,
    title: "Data Science Specialization",
    issuer: "Johns Hopkins University",
    logo: "/certifications/johnhopkins.webp",
    category: "Data Science & Analytics",
    skills: [
      "Data Science",
      "Statistical Computing",
      "Research",
    ],
  },
  {
    id: 6,
    title: "Business Analyst Professional Certificate",
    issuer: "IBM",
    logo: "/certifications/ibm.webp",
    category: "Business & Statistics",
    skills: [
      "Business Analysis",
      "Requirements Analysis",
      "Business Processes",
    ],
  },
  {
    id: 7,
    title: "SAP Business Analyst Professional Certificate",
    issuer: "SAP Career Certificates",
    logo: "/certifications/sap.webp",
    category: "Business & Statistics",
    skills: [
      "SAP",
      "Business Analysis",
      "Enterprise Systems",
    ],
  },
  {
    id: 8,
    title: "Advanced SPSS Data Analytics & Modeling Specialization",
    issuer: "EDUCBA",
    logo: "/certifications/educba.webp",
    category: "Data Science & Analytics",
    skills: [
      "SPSS",
      "Statistical Modelling",
      "Data Analytics",
    ],
  },
  {
    id: 9,
    title: "SPSS: Wrangling, Visualizing, and Modeling Data",
    issuer: "LinkedIn Learning",
    logo: "/certifications/linkedinlearning.webp",
    category: "Data Science & Analytics",
    courseUrl: "https://www.linkedin.com/learning/spss-wrangling-visualizing-and-modeling-data",
    skills: [
      "SPSS",
      "Data Wrangling",
      "Data Visualization",
      "Statistical Modelling",
    ],
  },
  {
    id: 10,
    title: "R Programming",
    issuer: "Johns Hopkins University",
    logo: "/certifications/johnhopkins.webp",
    category: "Data Science & Analytics",
    skills: [
      "R Programming",
      "Statistical Computing",
      "Data Processing",
    ],
  },
  {
    id: 11,
    title: "Full Stack Software Developer Professional Certificate",
    issuer: "IBM",
    logo: "/certifications/ibm.webp",
    category: "Software Development",
    skills: [
      "Web Development",
      "Full Stack Development",
      "Software Engineering",
    ],
  },
  {
    id: 12,
    title: "English Language & Skills for Employees",
    issuer: "University of Moratuwa",
    logo: "/certifications/University_of_Moratuwa_logo.webp",
    category: "Professional Skills",
    skills: [
      "English Language",
      "Communication",
      "Workplace Skills",
    ],
  },
];



export default function Certifications() {

  

  

  

  const [showAll, setShowAll] = useState(false);

  const visibleCertificates = showAll
    ? certifications
    : certifications.slice(0, 4);

  

  

  return (
    <section
      id="certifications"
      className="relative overflow-hidden border-t
        border-white/5 bg-[#08111f] py-24 sm:py-28"
    >

      <div className="pointer-events-none absolute
        -left-40 top-20 h-96 w-96 rounded-full
        bg-teal-500/5 blur-[120px]" />

      <div className="container-main relative">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <p className="text-left text-sm font-semibold
            uppercase tracking-[0.25em] text-teal-400">
            07 / Certifications
          </p>

          <h2 className="mt-5 text-4xl font-bold
            tracking-tight text-white sm:text-5xl">

            Continuous professional

            <span className="text-teal-400">
              {" "}development.
            </span>

          </h2>

          <p className="mt-5 max-w-3xl text-sm
            leading-8 text-slate-400 sm:text-base">

            Complementing my academic background with
            professional training across data science,
            business analytics, statistical computing,
            enterprise systems and software development.
            These qualifications reflect my commitment to
            continuous learning and the practical application
            of analytical and technical knowledge to
            real-world business challenges.

          </p>

        </motion.div>

        {/* Certification Cards */}

        <motion.div
          layout
          className="mt-14 grid gap-4 sm:grid-cols-2
            lg:grid-cols-2"
        >

          <AnimatePresence mode="popLayout">

            {visibleCertificates.map((certificate, index) => (

              <motion.article
                layout
                key={certificate.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.035,
                }}
                className="group relative flex h-full
                  flex-col overflow-hidden rounded-2xl
                  border border-white/10 bg-[#142B49]/30
                  p-4 sm:p-5 transition-colors duration-300
                  hover:border-teal-500/40"
              >

                <div className="pointer-events-none
                  absolute -right-8 -top-8 h-24 w-24
                  rounded-full bg-teal-500/5
                  blur-2xl transition duration-300
                  group-hover:bg-teal-500/10" />

                {/* Institution Logo and Name */}

<div className="relative flex items-center gap-3">

  <div className="flex h-10 w-16 shrink-0
    items-center justify-center overflow-hidden
    rounded-md bg-white p-1">

    <img
      src={certificate.logo}
      alt={`${certificate.issuer} logo`}
      loading="lazy"
      className="h-full w-full object-contain"
    />

  </div>

  <span className="text-sm font-semibold
    leading-6 text-teal-300">
    {certificate.issuer}
  </span>

</div>

<h3 className="mt-3 text-lg font-semibold
                  leading-7 text-white">

                  {certificate.title}

                </h3>

                <span className="mt-2 text-xs
                  leading-5 text-slate-500">

                  {certificate.category}

                </span>

                {/* Skills */}

                <div className="mt-auto pt-3">

                  <div className="flex flex-wrap gap-2">

                    {certificate.skills.map((skill) => (

                      <span
                        key={skill}
                        className="rounded-md border
                          border-white/10 bg-white/[0.03]
                          px-2 py-1 text-[11px]
                          text-slate-400"
                      >

                        {skill}

                      </span>

                    ))}

                  </div>

                  {/* Optional Credential Link */}

                  {(certificate.credentialUrl || certificate.courseUrl) && (

                    <a
                      href={certificate.credentialUrl || certificate.courseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center
                        gap-2 text-sm font-medium text-teal-400
                        transition hover:text-teal-200"
                    >

                      {certificate.credentialUrl ? "View Credential" : "View Course"}
                      <ArrowUpRight size={16} />

                    </a>

                  )}

                </div>

              </motion.article>

            ))}

          </AnimatePresence>

        </motion.div>

                {/* See More / Show Less */}

        <div className="mt-8 flex justify-center">

          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((previous) => !previous)}
            className="inline-flex items-center justify-center
              gap-3 rounded-full border border-teal-500/30
              bg-teal-500/10 px-7 py-3
              text-sm font-semibold text-teal-300
              transition duration-300
              hover:border-teal-400/60
              hover:bg-teal-500/20"
          >

            {showAll
              ? "Show Less"
              : "See More Certifications"}

            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className={`transition-transform duration-300 ${
                showAll ? "rotate-180" : ""
              }`}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>

          </button>

        </div>

</div>

    </section>
  );
}







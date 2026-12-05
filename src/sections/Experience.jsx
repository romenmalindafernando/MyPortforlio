import { motion } from "framer-motion";
import {
  Globe,
  BarChart3,
  Users,
  Landmark,
  Calendar,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const experiences = [
  {
    icon: Globe,
    role: "Client Relations & Data Analysis Officer",
    company: "The Job Helpers",
    logo: "/job-helpers-logo.jpg",
    url: "https://www.linkedin.com/company/the-job-helpers/posts/?feedView=all",
    location: "USA-based Company | Remote",
    period: "Feb 2026 - Aug 2026",
    description:
      "Collected, organized and validated client information, maintained application tracking records and prepared structured progress reports to support operational visibility.",
    skills: [
      "Data Validation",
      "Business Reporting",
      "Data Management",
    ],
  },
  {
    icon: BarChart3,
    role: "Business Intelligence & Data Analysis",
    company: "Gamage Transport (Pvt) Ltd",
    logo: "/gamage-transport-logo.jpeg",
    location: "Sri Lanka",
    period: "Jan 2026 - Jun 2026",
    description:
      "Developed interactive Power BI dashboards covering revenue, income, container lorry hires and warehouse delivery performance to support management decision-making.",
    skills: [
      "Power BI",
      "KPI Monitoring",
      "Financial Analytics",
      "Data Visualization",
    ],
  },
  {
    icon: Users,
    role: "Data Validation & Census Officer",
    company: "Department of Census and Statistics",
    logo: "/dcs-logo.jpg",
    url: "https://www.linkedin.com/company/department-of-census-and-statistics/posts/?feedView=all",
    location: "Sri Lanka",
    period: "Oct 2024 - Jun 2025",
    description:
      "Collected and verified demographic and household information from more than 300 households, ensuring accuracy, completeness and confidentiality.",
    skills: [
      "Data Collection",
      "Data Verification",
      "Quality Assurance",
    ],
  },
  {
    icon: Landmark,
    role: "Trainee Staff Assistant",
    company: "Bank of Ceylon - Head Office",
    logo: "/boc-logo.jpg",
    url: "https://www.boc.lk/",
    location: "Credit Card Department",
    period: "Dec 2023 - May 2024",
    description:
      "Monitored more than 1,500 client accounts monthly, reviewed outstanding balances and supported financial data management and debt-recovery operations.",
    skills: [
      "Financial Data Management",
      "Account Monitoring",
      "Banking Operations",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t
        border-white/5 bg-[#08111f] py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute
        -left-40 top-20 h-96 w-96 rounded-full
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
            05 / Professional Experience
          </p>

          <h2 className="mt-5 text-4xl font-bold
            tracking-tight text-white sm:text-5xl">
            My professional
            <span className="text-teal-400"> journey.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8
            text-slate-400">
            Building practical expertise across data analytics,
            business intelligence, financial operations
            and data quality management.
          </p>
        </motion.div>

        <div className="relative mt-16 space-y-8">

          {/* Timeline line */}

          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-5
              w-px bg-gradient-to-b from-teal-500/60
              via-teal-500/20 to-transparent
              sm:left-7"
          />

          {experiences.map((experience, index) => {
            const Icon = experience.icon;

            return (
              <motion.article
                key={experience.company}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                className="relative flex items-start
                  gap-4 sm:gap-8"
              >

                {/* Timeline icon */}

                {experience.logo ? (

                  <div className="academic-premium-logo
                    relative flex h-12 w-12 shrink-0
                    items-center justify-center
                    overflow-hidden rounded-xl
                    bg-[#08111f]
                    sm:h-20 sm:w-20">

                    <img
                      src={experience.logo}
                      alt={`${experience.company} logo`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />

                  </div>

                ) : (

                  <div className="flex h-10
                    w-10 shrink-0 items-center justify-center
                    rounded-full border border-teal-500/30
                    bg-[#0c2430] text-teal-400
                    sm:h-14 sm:w-14">

                    <Icon size={23} />

                  </div>

                )}

                {/* Experience card */}

                <div className="group min-w-0 flex-1
                  rounded-2xl border border-white/10
                  bg-[#142B49]/30 p-5 transition
                  duration-300 hover:border-teal-500/40
                  sm:p-8">

                  <div className="flex flex-wrap
                    items-center gap-2 text-xs
                    font-medium text-teal-400">

                    <Calendar size={14} />
                    {experience.period}

                  </div>

                  <h3 className="mt-4 text-xl
                    font-bold leading-snug text-white
                    sm:text-2xl">

                    {experience.role}

                  </h3>

                  <div className="mt-2">
  {experience.url ? (
    <a
      href={experience.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group/company inline-flex items-center
        gap-2 font-medium text-teal-300
        transition-colors duration-300
        hover:text-teal-100
        focus-visible:outline-2
        focus-visible:outline-teal-400"
      title={`Visit ${experience.company}`}
    >
      <span className="underline-offset-4
        group-hover/company:underline">
        {experience.company}
      </span>

      <ArrowUpRight
        size={16}
        aria-hidden="true"
        className="shrink-0 transition-transform
          duration-300
          group-hover/company:-translate-y-0.5
          group-hover/company:translate-x-0.5"
      />
    </a>
  ) : (
    <p className="font-medium text-teal-300">
      {experience.company}
    </p>
  )}
</div>

                  <div className="mt-3 flex items-center
                    gap-2 text-xs text-slate-500">

                    <MapPin size={14} />
                    {experience.location}

                  </div>

                  <p className="mt-5 max-w-3xl text-sm
                    leading-7 text-slate-400">

                    {experience.description}

                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">

                    {experience.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border
                          border-white/10 bg-white/[0.04]
                          px-3 py-2 text-xs text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}

                  </div>
                </div>
              </motion.article>
            );
          })}

        </div>
      </div>
    </section>
  );
}






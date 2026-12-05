
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Truck,
  TrendingUp,
} from "lucide-react";
import ProjectModal from "../components/ProjectModal";

const projects = [
  {
    number: "01",
    category: "Full-Stack Development",
    title: "SL-EWRIS",
    details:
      "A full-stack economic intelligence platform designed to monitor Sri Lanka's economic indicators, inflation trends, wage indices and purchasing power. The application integrates interactive analytical dashboards with a FastAPI backend and PostgreSQL database. It includes economic risk analysis, historical trend exploration and data quality monitoring to support informed economic analysis.",
    subtitle: "Economic Intelligence & Risk Analysis",
    metrics: [
      { value: "React", label: "Interactive frontend" },
      { value: "FastAPI", label: "REST API backend" },
      { value: "PostgreSQL", label: "Database management" },
      { value: "Python", label: "Data analysis" },
    ],
    description:
      "A data-driven platform designed to monitor Sri Lanka's economic conditions and assess inflation-related risks affecting real income and purchasing power.",
    technologies: [
      "React",
      "FastAPI",
      "PostgreSQL",
      "Python",
      "Statistical Analysis",
    ],
    highlights: [
      "Economic indicator monitoring",
      "Salary and purchasing power analysis",
      "Economic risk assessment",
    ],
    status: "Developed Prototype",
    featured: true,
  },
  {
    number: "02",
    category: "Business Intelligence",
    title: "LogiTrack BI",
    details:
      "A business intelligence project using the Brazilian Olist e-commerce dataset to investigate logistics performance, delivery efficiency and customer behaviour. The project includes data cleaning, validation, exploratory data analysis and operational KPI development. The Power BI dashboard is currently under development.",
    subtitle: "E-Commerce Logistics Analytics",
    metrics: [
      { value: "99,441", label: "Order records" },
      { value: "112,650", label: "Order item records" },
      { value: "89.46%", label: "On-time delivery" },
      { value: "96,096", label: "Unique customers" },
    ],
    description:
      "A logistics analytics project using order-level data to explore delivery performance, operational patterns and potential business insights.",
    technologies: [
      "Power BI",
      "Microsoft Excel",
      "Power Query",
      "DAX",
      "Data Analysis",
    ],
    highlights: [
      "Order and delivery analysis",
      "Data quality assessment",
      "Operational KPI development",
    ],
    status: "In Progress",
    featured: false,
  },
  {
    number: "03",
    category: "Statistical Research",
    title: "Inflation Impact Analysis",
    details:
      "A corporate statistical research project examining how inflation affects the real income and purchasing power of a single earner in Sri Lanka. The main analysis uses 84 monthly observations from January 2019 to December 2025. The research explores CCPI, food and non-food inflation, nominal wages and real income using CBSL and DCS data. An ARIMA(0,1,3) model was evaluated with a recorded MAE of 2.53 and RMSE of 3.00.",
    metrics: [
      { value: "84", label: "Monthly observations" },
      { value: "ARIMA(0,1,3)", label: "Forecasting model" },
      { value: "2.53", label: "Mean Absolute Error" },
      { value: "3.00", label: "Root Mean Square Error" },
    ],
    subtitle: "Sri Lanka | 2015–2025",
    description:
      "A time-series research project investigating how inflation affects the real income and purchasing power of a single earner in Sri Lanka, using CBSL and DCS data.",
    technologies: [
      "R",
      "Python",
      "Time Series Analysis",
      "CBSL Data",
      "DCS Data",
    ],
    highlights: [
      "CCPI inflation analysis",
      "Real income and purchasing power",
      "ARIMA forecasting",
    ],
    status: "Research Project",
    featured: false,
  },
];

const projectIcons = {
  "01": BarChart3,
  "02": Truck,
  "03": TrendingUp,
};

function ProjectCard({ project, index, onSelect }) {
  const Icon = projectIcons[project.number] || BarChart3;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
      className="group relative flex h-full flex-col
        overflow-hidden rounded-2xl border border-white/10
        bg-[#142B49]/30 p-7 transition duration-300
        hover:-translate-y-1 hover:border-teal-500/40"
    >
      <div className="pointer-events-none absolute right-0
        top-0 h-32 w-32 rounded-full bg-teal-500/5
        blur-3xl transition group-hover:bg-teal-500/10" />

      <div className="relative flex h-full flex-col">

        <div className="flex items-center justify-between gap-3">
          <div className="flex h-14 w-14 items-center
            justify-center rounded-xl bg-teal-500/10
            text-teal-400">
            <Icon size={27} />
          </div>

          <span className="rounded-full border border-white/10
            bg-white/5 px-3 py-1 text-xs text-slate-400">
            {project.status}
          </span>
        </div>

        <p className="mt-7 text-xs font-semibold uppercase
          tracking-widest text-teal-400">
          {project.category}
        </p>

        <h3 className="mt-3 text-2xl font-bold text-white
          transition group-hover:text-teal-300">
          {project.title}
        </h3>

        <p className="mt-4 flex-1 text-sm leading-7
          text-slate-400">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.slice(0, 3).map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-white/10
                bg-white/[0.04] px-3 py-2 text-xs text-slate-300"
            >
              {technology}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-haspopup="dialog"
          aria-label={`See more about ${project.title}`}
          className="mt-7 inline-flex w-fit items-center
            gap-2 font-semibold text-teal-400
            transition hover:text-teal-200"
        >
          See More
          <ArrowUpRight
            size={18}
            className="transition group-hover:-translate-y-1
              group-hover:translate-x-1"
          />
        </button>

      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  return (
    <section
      id="projects"
      className="border-t border-white/5 bg-[#08111f] py-28"
    >
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-400">
            03 / Selected Work
          </p>

          <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-xl text-4xl font-bold text-white sm:text-5xl">
              Projects that turn
              <span className="text-teal-400"> data into insight.</span>
            </h2>

            <p className="max-w-md leading-7 text-slate-400">
              A selection of academic and practical projects
              demonstrating my experience in analytics,
              statistical research and application development.
            </p>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={project.number}
              className="h-full"
            >
              <ProjectCard
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            </div>
          ))}
        </div>
      </div>
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}



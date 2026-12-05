import { motion } from "framer-motion";
import {
  Terminal,
  LayoutDashboard,
  ChartNoAxesCombined,
  Database,
} from "lucide-react";

const skillGroups = [
  {
    id: "programming",
    title: "Programming & Data",
    icon: Terminal,
    color: "#60A5FA",
    rgb: "96, 165, 250",
    description:
      "Leveraging programming languages to process, clean and analyze datasets, automate repetitive tasks and develop efficient analytical workflows.",
    skills: [
      "Python",
      "R Programming",
      "SQL",
      "Java",
      "JavaScript",
    ],
  },
  {
    id: "business-intelligence",
    title: "Business Intelligence",
    icon: LayoutDashboard,
    color: "#FBBF24",
    rgb: "251, 191, 36",
    description:
      "Transforming complex business data into interactive dashboards, meaningful KPIs and visual reports that support operational and strategic decision-making.",
    skills: [
      "Power BI",
      "DAX",
      "Microsoft Excel",
      "Power Query",
    ],
  },
  {
    id: "statistics",
    title: "Statistical Analysis",
    icon: ChartNoAxesCombined,
    color: "#C084FC",
    rgb: "192, 132, 252",
    description:
      "Applying statistical techniques to explore relationships, test hypotheses, identify trends and develop evidence-based analytical insights.",
    skills: [
      "Regression",
      "Correlation",
      "Hypothesis Testing",
      "ANOVA",
      "EDA",
      "Time Series Analysis",
    ],
  },
  {
    id: "development",
    title: "Development & Databases",
    icon: Database,
    color: "#2DD4BF",
    rgb: "45, 212, 191",
    description:
      "Building data-driven applications, developing responsive interfaces and managing structured databases to support reliable information processing.",
    skills: [
      "React",
      "FastAPI",
      "MySQL",
      "PostgreSQL",
      "HTML",
      "CSS",
    ],
  },
];

function SkillGraphic({ type, color }) {
  return (
    <svg
      viewBox="0 0 120 65"
      className="h-14 w-24 opacity-60
        transition-opacity duration-500
        group-hover:opacity-100"
      aria-hidden="true"
      fill="none"
    >
      {type === "programming" && (
        <>
          {[0, 1, 2, 3, 4].map((row) => (
            <g key={row}>
              <rect
                x={8 + (row % 2) * 10}
                y={8 + row * 12}
                width={row % 2 === 0 ? 35 : 24}
                height="3"
                rx="1.5"
                fill={color}
                opacity=".6"
              />

              <rect
                x="65"
                y={8 + row * 12}
                width={row % 2 === 0 ? 28 : 42}
                height="3"
                rx="1.5"
                fill={color}
                opacity=".25"
              />
            </g>
          ))}
        </>
      )}

      {type === "business-intelligence" && (
        <>
          <path
            d="M5 60 H115"
            stroke={color}
            opacity=".25"
          />

          {[18, 29, 24, 42, 53].map((height, i) => (
            <rect
              key={i}
              x={12 + i * 21}
              y={59 - height}
              width="12"
              height={height}
              rx="3"
              fill={color}
              opacity={0.35 + i * 0.12}
            />
          ))}
        </>
      )}

      {type === "statistics" && (
        <>
          <path
            d="M4 57 C25 57 30 8 60 8 S95 57 116 57"
            stroke={color}
            strokeWidth="2.5"
          />

          <path
            d="M4 57 C25 57 30 8 60 8 S95 57 116 57 Z"
            fill={color}
            opacity=".08"
          />

          <path
            d="M60 8 V57"
            stroke={color}
            strokeDasharray="4 4"
            opacity=".5"
          />

          <path
            d="M4 57 H116"
            stroke={color}
            opacity=".35"
          />
        </>
      )}

      {type === "development" && (
        <>
          {[12, 30, 48].map((y) => (
            <ellipse
              key={y}
              cx="60"
              cy={y}
              rx="38"
              ry="11"
              stroke={color}
              strokeWidth="1.6"
              opacity=".65"
            />
          ))}

          <path
            d="M22 12 V48 M98 12 V48"
            stroke={color}
            strokeWidth="1.6"
            opacity=".65"
          />

          <path
            d="M60 59 V65"
            stroke={color}
            opacity=".5"
          />
        </>
      )}
    </svg>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-white/5
        bg-[#0b1728] py-28"
    >
      <div className="container-main">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold
            uppercase tracking-[0.25em] text-teal-400">
            02 / Technical Expertise
          </p>

          <div className="mt-5 flex flex-col
            justify-between gap-5 md:flex-row
            md:items-end">

            <h2 className="max-w-xl text-4xl
              font-bold text-white sm:text-5xl">
              Skills &{" "}
              <span className="text-teal-400">
                Technologies.
              </span>
            </h2>

            <p className="max-w-md text-left
              leading-7 text-slate-400">
              Combining statistical expertise,
              analytical tools and software
              development technologies to deliver
              practical data-driven solutions.
            </p>

          </div>
        </motion.div>

        {/* Skill Category Cards */}

        <div className="mt-14 grid gap-5 md:grid-cols-2">

          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                style={{
                  "--skill-accent": group.color,
                  "--skill-rgb": group.rgb,
                }}
                className="premium-skill-card group
                  relative flex h-full flex-col
                  overflow-hidden rounded-2xl
                  border p-6 sm:p-7"
              >

                {/* Decorative Background */}

                <div
                  aria-hidden="true"
                  className="premium-skill-background
                    pointer-events-none absolute
                    inset-0"
                />

                <div className="relative flex
                  h-full flex-col">

                  {/* Category Icon */}

                  <div className="flex items-center
                    justify-between gap-4">

                    <div
                      className="premium-skill-icon
                        flex h-14 w-14 shrink-0
                        items-center justify-center
                        rounded-xl"
                    >
                      <Icon size={27} />
                    </div>

                    <SkillGraphic
                      type={group.id}
                      color={group.color}
                    />

                  </div>

                  {/* Category Title */}

                  <h3
                    style={{ color: group.color }}
                    className="mt-5 text-xl
                      font-semibold sm:text-2xl"
                  >
                    {group.title}
                  </h3>

                  <div
                    aria-hidden="true"
                    className="premium-skill-line
                      mt-3 h-0.5 w-10 rounded-full"
                  />

                  {/* Category Description */}

                  <p className="mt-4 text-left
                    text-sm leading-7 text-slate-400">
                    {group.description}
                  </p>

                  {/* Technologies */}

                  <div className="mt-auto flex
                    flex-wrap gap-2 pt-6">

                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="premium-skill-tag
                          rounded-lg px-3 py-2
                          text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}

                  </div>

                </div>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

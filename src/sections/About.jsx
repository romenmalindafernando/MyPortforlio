
import { motion } from "framer-motion";

const highlights = [
  {
    title: "Statistical Thinking",
    text: "Applying statistical methods and quantitative reasoning to identify meaningful patterns, evaluate relationships, measure uncertainty and draw reliable conclusions from complex datasets.",
  },
  {
    title: "Data Analytics",
    text: "Transforming raw datasets into reliable, structured information through data cleaning, validation, exploration and interpretation to uncover actionable business insights.",
  },
  {
    title: "Business Intelligence",
    text: "Developing interactive dashboards, monitoring key performance indicators and presenting complex business information through clear visual reports to support informed decision-making.",
  },
  {
    title: "Problem Solving",
    text: "Combining analytical reasoning, statistical knowledge and technology to identify root causes, evaluate alternative solutions and address practical business and operational challenges.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative border-t border-white/5 py-28">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-400">
            01 / About Me
          </p>

          <div className="mt-5 grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
                Analytical by nature.
                <span className="text-teal-400"> Curious by design.</span>
              </h2>

              <p className="mt-7 leading-8 text-slate-400">
                I am a Statistics and Computer Science undergraduate
                with a strong interest in data analytics, statistical
                analysis and business intelligence.
              </p>

              <p className="mt-5 leading-8 text-slate-400">
                My academic background and practical project experience
                have helped me develop skills in data exploration,
                statistical modelling, visualization and analytical
                problem-solving. I enjoy transforming complex datasets
                into clear insights that help people make better decisions.
              </p>

              <p className="mt-5 leading-8 text-slate-400">
                I am continuously expanding my technical knowledge
                through practical projects involving economic analysis,
                business intelligence and data-driven applications.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2 text-sm text-teal-300">
                  Data Analytics
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                  Statistics
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                  Business Intelligence
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-white/10 bg-[#142B49]/40 p-6 transition hover:-translate-y-1 hover:border-teal-500/40"
                >
                  <h3 className="flex items-center gap-3
                    text-lg font-semibold text-white">

                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0
                        rounded-full bg-teal-400
                        shadow-[0_0_10px_rgba(45,212,191,0.4)]"
                    />

                    {item.title}

                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


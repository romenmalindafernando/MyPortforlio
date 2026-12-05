import { motion } from "framer-motion";
import {
  Landmark,
  Users,
  BarChart3,
  TrendingUp,
} from "lucide-react";

const achievements = [
  {
    icon: Landmark,
    value: "1,500+",
    title: "Client Accounts",
    description:
      "Monthly financial account monitoring at Bank of Ceylon.",
  },
  {
    icon: Users,
    value: "300+",
    title: "Households",
    description:
      "National census data collection and verification.",
  },
  {
    icon: BarChart3,
    value: "Power BI",
    title: "Business Intelligence",
    description:
      "Interactive financial and logistics dashboards.",
  },
  {
    icon: TrendingUp,
    value: "84",
    title: "Monthly Observations",
    description:
      "Inflation and purchasing power time-series research.",
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden border-t
        border-white/5 bg-[#08111f] py-24 sm:py-28"
    >
      {/* Ambient background effect */}

      <div className="pointer-events-none absolute
        -right-32 top-0 h-96 w-96 rounded-full
        bg-teal-500/5 blur-[120px]" />

      <div className="container-main relative">

        {/* Section heading */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase
            tracking-[0.25em] text-teal-400">
            04 / Career Highlights
          </p>

          <h2 className="mt-5 max-w-3xl text-4xl
            font-bold tracking-tight text-white
            sm:text-5xl">
            Experience backed by
            <span className="text-teal-400"> results.</span>
          </h2>

          <p className="mt-5 max-w-2xl
            leading-8 text-slate-400">
            Real-world experience across data analytics,
            business intelligence, financial operations
            and statistical research.
          </p>
        </motion.div>

        {/* Achievement cards */}

        <div className="mt-14 grid gap-5
          sm:grid-cols-2 xl:grid-cols-4">

          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;

            return (
              <motion.article
                key={achievement.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden
                  rounded-2xl border border-white/10
                  bg-[#142B49]/30 p-7 transition
                  duration-300 hover:border-teal-500/40"
              >

                {/* Card glow */}

                <div className="pointer-events-none
                  absolute right-0 top-0 h-32 w-32
                  rounded-full bg-teal-500/5 blur-3xl
                  transition group-hover:bg-teal-500/10" />

                <div className="relative">

                  {/* Icon */}

                  <div className="flex h-12 w-12
                    items-center justify-center rounded-xl
                    bg-teal-500/10 text-teal-400">

                    <Icon size={25} />

                  </div>

                  {/* Achievement value */}

                  <p className="mt-7 text-4xl font-bold
                    tracking-tight text-teal-300">

                    {achievement.value}

                  </p>

                  {/* Achievement title */}

                  <h3 className="mt-3 text-lg
                    font-semibold text-white">

                    {achievement.title}

                  </h3>

                  {/* Description */}

                  <p className="mt-3 text-sm leading-7
                    text-slate-400">

                    {achievement.description}

                  </p>

                </div>
              </motion.article>
            );
          })}

        </div>
      </div>
    </section>
  );
}

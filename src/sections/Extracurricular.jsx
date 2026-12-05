import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Drum,
  ShieldCheck,
  Dumbbell,
  Footprints,
  Activity,
  Shield,
  Music,
  Trophy,
  Award,
  Flag,
  MapPin,
  ArrowRight,
  X,
} from "lucide-react";

const activities = [
  {
    id: "western-cadet-band",
    title: "Western Cadet Band",
    role: "Cadet Band Member - National Cadet Corps (NCC)",
    institution: "Prince of Wales' College, Moratuwa",
    logo: "/pwc-logo.webp",
    nccLogo: "/ncc-logo.jpg",
    icon: Drum,
    description:
      "Represented the college in national-level cadet band competitions and ceremonial performances, demonstrating discipline, teamwork and commitment.",
    overview:
      "Served as a member of the Western Cadet Band at Prince of Wales' College, Moratuwa, participating in structured cadet training conducted under the National Cadet Corps (NCC), Sri Lanka, at its training centre in Rantambe. The training programme encompassed Physical Training (PT), foot drill, weapon drill, obstacle course training, ceremonial parade training, cadet band display performances and orchestral music performances. These experiences strengthened my physical endurance, mental resilience, self-discipline, precision, teamwork and ability to perform effectively under pressure.",
    training: "National Cadet Corps Training Centre, Rantambe, Sri Lanka",
    cadetTraining: [
      {
        icon: Dumbbell,
        title: "Physical Training (PT)",
        description:
          "Participated in structured physical fitness and endurance training.",
      },
      {
        icon: Footprints,
        title: "Foot Drill & Parade Training",
        description:
          "Developed discipline, precision and synchronized team coordination through drill and ceremonial parade training.",
      },
      {
        icon: Shield,
        title: "Weapon Drill Training",
        description:
          "Participated in supervised cadet weapon drill training, emphasizing discipline, responsibility and precision.",
      },
      {
        icon: Activity,
        title: "Obstacle Course Training",
        description:
          "Completed physical obstacle course activities requiring endurance, agility, adaptability and mental resilience.",
      },
      {
        icon: Drum,
        title: "Cadet Band Display Performances",
        description:
          "Participated in coordinated marching band displays combining musical performance and disciplined formations.",
      },
      {
        icon: Music,
        title: "Orchestral Music Performances",
        description:
          "Participated in ensemble musical performances requiring coordination, active listening and teamwork.",
      },
    ],
    achievements: [
      {
        year: "2018",
        title: "70th National Independence Day Parade",
        shortTitle: "70th Independence Day Parade",
        icon: Flag,
        description:
          "Following the band's outstanding performance in the 2017 All-Island competition, our cadet platoon earned the opportunity to participate as one of the victory bands at Sri Lanka's 70th National Independence Day Parade, representing the college on a national platform.",
      },
      {
        year: "2017",
        title: "All-Island Runners-up",
        shortTitle: "All-Island Runners-up - 2017",
        icon: Trophy,
        description:
          "Achieved runners-up as a member of the college band in the annual All-Island Western Cadet Band Competition organized by the National Cadet Corps, Sri Lanka.",
      },
      {
        year: "2016",
        title: "All-Island 4th Place",
        shortTitle: "All-Island 4th Place - 2016",
        icon: Award,
        description:
          "Secured fourth place as part of the college band in the annual All-Island Western Cadet Band Competition organized by the National Cadet Corps, Sri Lanka.",
      },
    ],
    skills: [
      "Discipline",
      "Teamwork",
      "Resilience",
      "Coordination",
      "Time Management",
      "Performing Under Pressure",
      "Physical Endurance",
      "Mental Resilience",
      "Precision",
      "Adaptability",
      "Commitment",
    ],
  },
];

function ActivityModal({ activity, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;

    if (!dialog.open) dialog.showModal();

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog.open) dialog.close();
    };
  }, []);

  const ActivityIcon = activity.icon;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="activity-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh]
        w-[calc(100%-2rem)] max-w-3xl overflow-hidden
        rounded-2xl border border-white/10 bg-[#08111f]
        p-0 text-white shadow-2xl
        backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className="flex max-h-[90dvh] flex-col">

        {/* Modal Header */}

        <header className="flex items-start gap-4
          border-b border-white/10 p-5 sm:p-7">

          <div className="flex h-14 w-14 shrink-0
            items-center justify-center rounded-xl
            bg-teal-500/10 text-teal-400">

            <ActivityIcon size={27} />

          </div>

          <div className="min-w-0 flex-1">

            <h3
              id="activity-modal-title"
              className="text-xl font-bold
                text-white sm:text-2xl"
            >
              {activity.title}
            </h3>

            <p className="mt-1 text-left text-sm
              font-medium text-teal-400">
              {activity.role}
            </p>

            <p className="mt-1 text-left text-xs
              text-slate-400 sm:text-sm">
              {activity.institution}
            </p>

          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close activity details"
            className="rounded-lg p-2 text-slate-400
              transition hover:bg-white/10
              hover:text-white"
          >
            <X size={22} />
          </button>

        </header>

        {/* Modal Body */}

        <div className="project-modal-scroll min-h-0
          flex-1 space-y-7 overflow-y-auto p-5 sm:p-7">

          <div>
            <h4 className="text-lg font-semibold text-white">
              Overview
            </h4>

            <p className="mt-3 text-sm leading-7
              text-slate-400">
              {activity.overview}
            </p>
          </div>

          {activity.training && (
            <div className="flex items-start gap-3
              rounded-xl border border-teal-500/15
              bg-teal-500/5 p-4">

              <MapPin
                size={21}
                className="mt-1 shrink-0 text-teal-400"
              />

              <div>
                <h4 className="text-sm font-semibold
                  text-white">
                  Training & Development
                </h4>

                <p className="mt-1 text-left text-sm
                  leading-6 text-slate-400">
                  {activity.training}
                </p>
              </div>

            </div>
          )}

          {activity.cadetTraining && (
            <div>

              <h4 className="text-lg font-semibold
                text-white">
                National Cadet Corps Training
              </h4>

              <p className="mt-3 text-sm leading-7
                text-slate-400">
                Participated in a structured range of
                physical, ceremonial and musical training
                activities under the National Cadet Corps.
              </p>

              <div className="mt-4 grid gap-3
                sm:grid-cols-2">

                {activity.cadetTraining.map((item) => {
                  const TrainingIcon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border
                        border-white/10 bg-[#142B49]/40 p-4"
                    >

                      <TrainingIcon
                        size={24}
                        className="text-teal-400"
                      />

                      <h5 className="mt-3 text-sm
                        font-semibold text-white">
                        {item.title}
                      </h5>

                      <p className="mt-2 text-xs
                        leading-6 text-slate-400">
                        {item.description}
                      </p>

                    </div>
                  );
                })}

              </div>

            </div>
          )}

          {/* Achievements */}

          {activity.id !== "western-cadet-band" && (<div>
            <h4 className="text-lg font-semibold
              text-white">
              Key Achievements
            </h4>

            <div className="mt-4 space-y-3">

              {activity.achievements.map((item) => {
                const AchievementIcon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-xl border
                      border-white/10 bg-[#142B49]/40 p-4"
                  >
                    <div className="flex items-center
                      justify-between gap-3">

                      <AchievementIcon
                        size={23}
                        className="text-teal-400"
                      />

                      <span className="text-sm
                        font-semibold text-teal-400">
                        {item.year}
                      </span>

                    </div>

                    <h5 className="mt-3 font-semibold
                      text-white">
                      {item.title}
                    </h5>

                    <p className="mt-2 text-sm leading-7
                      text-slate-400">
                      {item.description}
                    </p>

                  </div>
                );
              })}

            </div>
          </div>)}

          {/* Skills */}

          <div>
            <h4 className="text-lg font-semibold
              text-white">
              Transferable Skills
            </h4>

            <div className="mt-4 flex flex-wrap gap-2">

              {activity.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border
                    border-teal-500/20 bg-teal-500/5
                    px-3 py-1.5 text-xs text-teal-300"
                >
                  {skill}
                </span>
              ))}

            </div>
          </div>

        </div>

        {/* Modal Footer */}

        <footer className="flex justify-end
          border-t border-white/10 p-4 sm:px-7">

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-teal-600
              px-6 py-2.5 text-sm font-semibold
              text-white transition hover:bg-teal-500"
          >
            Close
          </button>

        </footer>

      </div>
    </dialog>
  );
}

export default function Extracurricular() {
  const [selectedActivity, setSelectedActivity] =
    useState(null);

  return (
    <section
      id="extracurricular"
      className="container-main py-24"
    >

      {/* Section Heading */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >

        <p className="text-left text-sm font-semibold
          uppercase tracking-[0.25em] text-teal-400">
          08 / Beyond Academics
        </p>

        <h2 className="mt-4 text-4xl font-bold
          tracking-tight text-white sm:text-5xl">
          Extracurricular <span className="text-teal-400">Activities</span>
        </h2>

        <p className="mt-5 max-w-3xl leading-8
          text-slate-400">
          My involvement in the Western Cadet Band and
          structured training under the National Cadet
          Corps, Sri Lanka, contributed significantly
          to my personal development, strengthening
          my discipline, resilience, teamwork and
          ability to perform effectively in demanding
          environments.
        </p>

      </motion.div>

      {/* Activity Cards */}

      <div className="mt-10 grid grid-cols-1 gap-5">

        {activities.map((activity, index) => {
          const ActivityIcon = activity.icon;

          return (
            <motion.article
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              className="group flex flex-col
                rounded-2xl border border-white/10
                bg-[#142B49]/30 p-5 transition
                duration-300 hover:border-teal-500/35
                sm:p-6"
            >

              {/* Card Icons */}

              <div className="flex items-center justify-between gap-4">

                {/* Primary NCC Logo */}

                <div
                  className="ncc-premium-logo relative
                    flex h-24 w-24 shrink-0
                    items-center justify-center
                    overflow-hidden rounded-2xl
                    border border-yellow-400/30
                    bg-[#08111f]
                    sm:h-28 sm:w-28"
                >

                  <img
                    src={activity.nccLogo}
                    alt="National Cadet Corps Sri Lanka"
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />

                  {/* Animated Golden Shine */}

                  <motion.div
                    aria-hidden="true"
                    initial={{ x: "-180%" }}
                    animate={{ x: ["-180%", "300%"] }}
                    transition={{
                      duration: 1.3,
                      repeat: Infinity,
                      repeatDelay: 4.7,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none
                      absolute inset-y-0 left-0 w-1/2
                      -skew-x-12
                      bg-gradient-to-r
                      from-transparent
                      via-yellow-100/40
                      to-transparent
                      motion-reduce:hidden"
                  />

                </div>

                {/* Secondary College Logo */}

                <div className="flex h-14 w-16
                  shrink-0 items-center justify-center
                  rounded-xl bg-white p-1.5">

                  <img
                    src={activity.logo}
                    alt="Prince of Wales' College logo"
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />

                </div>

              </div>

              {/* Card Information */}

              <h3 className="mt-5 text-xl font-bold
                text-white">
                {activity.title}
              </h3>

              <p className="mt-1 text-left text-sm
                font-medium text-teal-400">
                {activity.role}
              </p>

              <p className="mt-2 text-left text-xs
                text-slate-400 sm:text-sm">
                {activity.institution}
              </p>

              <p className="mt-4 text-sm leading-7
                text-slate-400">
                {activity.description}
              </p>

              {activity.cadetTraining && (
                <div className="mt-5 flex items-start gap-3
                  rounded-xl border border-teal-500/25
                  bg-teal-500/5 p-4">

                  <ShieldCheck
                    size={25}
                    className="shrink-0 text-teal-400"
                  />

                  <div>
                    <h4 className="text-sm font-semibold
                      text-teal-400">
                      National Cadet Corps (NCC)
                    </h4>

                    <p className="mt-1 text-left text-xs
                      leading-6 text-slate-400">
                      Structured cadet training at
                      Rantambe, Sri Lanka
                    </p>
                  </div>

                </div>
              )}

              {/* Achievement Highlights */}

              <div className="mt-6 border-t
                border-white/10 pt-6">

                <h4 className="mb-5 text-xl
                  font-semibold text-white">
                  National-Level Achievements
                </h4>

                <div className="grid gap-4 md:grid-cols-2">

                  {activity.achievements.map((item) => {
                    const AchievementIcon = item.icon;
                    const featured = item.year === "2018";

                    return (
                      <div
                        key={item.title}
                        className={`rounded-xl border
                          bg-[#08111f]/70 p-5
                          transition duration-300
                          hover:border-teal-500/40
                          ${featured
                            ? "md:col-span-2 border-teal-500/25 sm:p-6"
                            : "border-white/10"
                          }`}
                      >

                        <div className="flex items-center
                          justify-between gap-4">

                          <div className="flex h-11 w-11
                            items-center justify-center
                            rounded-lg bg-teal-500/10">

                            <AchievementIcon
                              size={24}
                              className="text-teal-400"
                            />

                          </div>

                          <span className="text-2xl
                            font-bold text-teal-400">
                            {item.year}
                          </span>

                        </div>

                        <h5 className={`mt-4 font-semibold
                          leading-7 text-white
                          ${featured
                            ? "text-xl"
                            : "text-lg"
                          }`}>
                          {item.title}
                        </h5>

                        <p className="mt-3 text-sm
                          leading-7 text-slate-400">
                          {item.description}
                        </p>

                      </div>
                    );
                  })}

                </div>

              </div>

              {/* See More Button */}

              <div className="mt-auto pt-6">

                <button
                  type="button"
                  onClick={() =>
                    setSelectedActivity(activity)
                  }
                  className="inline-flex items-center
                    gap-2 text-sm font-semibold
                    text-teal-400 transition
                    hover:text-teal-300"
                >
                  {activity.id === "western-cadet-band"
                    ? "Explore Cadet Training & Skills"
                    : "See More"}
                  <ArrowRight
                    size={16}
                    className="transition-transform
                      group-hover:translate-x-1"
                  />
                </button>

              </div>

            </motion.article>
          );
        })}

      </div>

      {/* Activity Details Modal */}

      {selectedActivity && (
        <ActivityModal
          activity={selectedActivity}
          onClose={() => setSelectedActivity(null)}
        />
      )}

    </section>
  );
}






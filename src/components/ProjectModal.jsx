import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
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

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="project-modal-scroll fixed inset-0 m-auto max-h-[90dvh]
        w-[calc(100%-2rem)] max-w-3xl overflow-y-auto
        rounded-3xl border border-white/10
        bg-[#101e30] p-0 text-white shadow-2xl
        backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="p-6 sm:p-10"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4">

          <div>
            <p className="text-xs font-semibold uppercase
              tracking-[0.25em] text-teal-400">
              Project / {project.number}
            </p>

            <h2
              id="project-modal-title"
              className="mt-4 text-3xl font-bold sm:text-4xl"
            >
              {project.title}
            </h2>

            <p className="mt-2 text-teal-400">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="shrink-0 rounded-full border
              border-white/10 p-3 text-slate-400
              transition hover:bg-white/10 hover:text-white"
          >
            <X size={22} />
          </button>
        </div>

        {/* Project Status */}
        <div className="mt-5">
          <span className="rounded-full border
            border-teal-500/20 bg-teal-500/10
            px-4 py-2 text-xs text-teal-300">
            {project.status}
          </span>
        </div>

        {/* Project Overview */}
        <div className="mt-8 border-t border-white/10 pt-7">
          <h3 className="text-xl font-semibold">
            Project Overview
          </h3>

          <p className="mt-4 leading-8 text-slate-400">
            {project.details || project.description}
          </p>
        </div>

        {/* Project Metrics */}
        {project.metrics?.length > 0 && (
          <div className="mt-8">
            <h3 className="text-xl font-semibold">
              Project Insights
            </h3>

            <div className="mt-5 grid grid-cols-1
              gap-3 sm:grid-cols-2">

              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/5
                    bg-[#08111f] p-5"
                >
                  <p className="text-2xl font-bold text-teal-300">
                    {metric.value}
                  </p>

                  <p className="mt-2 text-sm text-slate-400">
                    {metric.label}
                  </p>
                </div>
              ))}

            </div>
          </div>
        )}

        {/* Project Highlights */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold">
            Key Highlights
          </h3>

          <ul className="mt-5 space-y-4">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-slate-400"
              >
                <span className="mt-2 h-2 w-2 shrink-0
                  rounded-full bg-teal-400" />

                {highlight}
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold">
            Technologies
          </h3>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-white/10
                  bg-white/5 px-4 py-2 text-sm text-slate-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="mt-10 flex justify-end
          border-t border-white/10 pt-6">

          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-teal-500 px-7 py-3
              font-semibold text-white transition
              hover:bg-teal-400"
          >
            Close Project
          </button>
        </div>

      </motion.div>
    </dialog>
  );
}



import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  Database,
  TrendingUp,
  Download,
} from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="container-main relative grid items-center gap-16 py-20 lg:grid-cols-[1.1fr_0.9fr]">

        {/* Introduction */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
        >
          

          <motion.p variants={item} className="mb-3 text-lg text-slate-400">
            Hello, I'm
          </motion.p>

          <motion.h1
  variants={item}
  className="text-[3.4rem] font-bold leading-tight tracking-tight text-white sm:text-[4.25rem] lg:text-[5.25rem]"
>
  <span className="premium-name-word">
    <span>Romen</span>

    <svg
      aria-hidden="true"
      className="premium-name-outline"
      width="100%"
      height="100%"
    >
      <text
        x="0"
        y="50%"
        dominantBaseline="central"
        className="premium-name-base-stroke"
      >
        Romen
      </text>

      <text
        x="0"
        y="50%"
        dominantBaseline="central"
        className="premium-name-trace"
      >
        Romen
      </text>
    </svg>
  </span>

  <br />

  <span className="premium-name-word">
    <span className="bg-gradient-to-r from-teal-300 to-cyan-500 bg-clip-text text-transparent">
      Malinda.
    </span>

    <svg
      aria-hidden="true"
      className="premium-name-outline"
      width="100%"
      height="100%"
    >
      <text
        x="0"
        y="50%"
        dominantBaseline="central"
        className="premium-name-base-stroke"
      >
        Malinda.
      </text>

      <text
        x="0"
        y="50%"
        dominantBaseline="central"
        className="premium-name-trace premium-name-trace-delay"
      >
        Malinda.
      </text>
    </svg>
  </span>
</motion.h1>

          <motion.h2
            variants={item}
            className="mt-7 max-w-2xl text-xl font-medium leading-relaxed text-slate-200 sm:text-2xl"
          >
            Turning complex data into
            <span className="text-teal-400"> meaningful insights.</span>
          </motion.h2>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-8 text-slate-400"
          >
            I am a Statistics and Computer Science undergraduate
            passionate about data analytics, statistical modelling,
            and building intelligent business solutions.
            I transform raw data into meaningful insights that
            support better decisions.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-teal-500 px-7 py-3.5 font-semibold text-white transition hover:-translate-y-1 hover:bg-teal-400"
            >
              Explore My Work
              <ArrowUpRight size={19} />
            </a>

            <a
  href="https://www.linkedin.com/in/romen-malinda-9574b11b4/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Let's Connect on LinkedIn (opens in a new tab)"
  className="hero-linkedin-connect group relative
    inline-flex items-center gap-3 overflow-hidden
    rounded-full border border-blue-500/40
    bg-[#142B49] py-2 pl-2 pr-5
    font-semibold text-white
    transition duration-300
    hover:-translate-y-1
    hover:border-blue-400
    hover:bg-[#183D65]
    focus-visible:outline-2
    focus-visible:outline-blue-400"
>

  <span className="hero-linkedin-icon
    flex h-12 w-12 shrink-0
    items-center justify-center
    overflow-hidden rounded-xl">

    <img
      src="/hero-linkedin.webp"
      alt=""
      className="h-full w-full object-contain"
    />

  </span>

  <span className="whitespace-nowrap">
    Let's Connect
  </span>

  <ArrowUpRight
    size={19}
    aria-hidden="true"
    className="text-blue-300 transition-transform
      duration-300 group-hover:-translate-y-0.5
      group-hover:translate-x-0.5"
  />

</a>
          
            <a
              href="/Romen_Malinda_Fernando_CV.pdf"
              download="Romen_Malinda_Fernando_CV.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-teal-400/50 bg-teal-500/10 px-7 py-3.5 font-semibold text-teal-300 transition duration-300 hover:-translate-y-1 hover:bg-teal-500/20 hover:border-teal-300"
            >
              <Download size={19} />
              Download CV
            </a>

            
</motion.div>

          
        </motion.div>

        {/* Professional portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-[340px]"
        >
          {/* Ambient glow */}
<div className="pointer-events-none absolute inset-10 rounded-full bg-teal-500/10 blur-[100px]" />

{/* Seamless professional portrait */}
<div className="relative w-full">

  <img
    src="/romen-profile.png"
    alt="Professional portrait of Romen Malinda"
    className="relative w-full object-contain"
    style={{
      maskImage:
        "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
      WebkitMaskImage:
        "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
    }}
  />

  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08111f]/70 via-transparent to-[#08111f]/70" />

</div>
</motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs tracking-widest text-slate-500 transition hover:text-teal-300 md:flex"
      >
        SCROLL TO EXPLORE
        <ArrowDown size={15} />
      </a>
    </section>
  );
}











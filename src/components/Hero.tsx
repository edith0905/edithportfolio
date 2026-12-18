"use client";

import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import { FaDownload, FaMapMarkerAlt } from "react-icons/fa";

interface HeroProps {
  homeRef: React.RefObject<HTMLElement | null>;
  projectsRef: React.RefObject<HTMLElement | null>;
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

// Grille de points, estompée vers les bords (remplace le grand disque)
const dotGrid: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(circle, #7dd3fc 1.5px, transparent 1.5px)",
  backgroundSize: "26px 26px",
  maskImage:
    "radial-gradient(ellipse 70% 65% at 70% 50%, black 20%, transparent 75%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 70% 65% at 70% 50%, black 20%, transparent 75%)",
};

export function Hero({ homeRef, projectsRef }: HeroProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        id="home"
        ref={homeRef}
        className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden bg-white pb-16 pt-28 md:pb-20"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
      >
        {/* ------------------------- FOND DÉCORATIF ------------------------- */}
        {/* 1. grille de points qui s'estompe */}
        <div aria-hidden className="pointer-events-none absolute inset-0" style={dotGrid} />

        {/* 2. lueurs douces et floues (pas de forme dure) */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-sky-300/40 blur-3xl md:h-96 md:w-96"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-cyan-200/40 blur-3xl md:h-80 md:w-80"
        />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-6 md:grid-cols-12 md:gap-8">
          {/* ----------------------------- TEXTE ----------------------------- */}
          <div className="md:col-span-7">
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-sm font-medium text-sky-900 shadow-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Disponible pour de nouveaux projets
            </motion.p>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="text-3xl font-extrabold leading-[1.05] tracking-tight text-sky-950 sm:text-4xl lg:text-5xl"
            >
              Je transforme vos idées en sites web qui marquent.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-4 text-xl font-semibold text-sky-600 sm:text-2xl lg:text-3xl"
            >
              Développeuse Web Créative & Passionnée
            </motion.p>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-gray-700 sm:text-lg"
            >
              Sites vitrine, applications web et dashboards : je conçois des
              interfaces modernes, rapides et élégantes, pensées pour
              convaincre vos visiteurs et faire grandir votre activité.
            </motion.p>

            {/* BOUTONS */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <button
                onClick={() =>
                  projectsRef.current?.scrollIntoView({ behavior: "smooth" })
                }
                className="cursor-pointer rounded-full bg-sky-600 px-8 py-4 text-center font-medium text-white shadow-lg shadow-sky-600/25 transition hover:-translate-y-0.5 hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                Voir mes réalisations
              </button>

              <a
                href="/EHLO_Edith_CV_Frontend_Fullstack.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-sky-600 bg-white/70 px-8 py-4 font-medium text-sky-700 transition hover:-translate-y-0.5 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <FaDownload className="text-sm" />
                Télécharger mon CV
              </a>
            </motion.div>
          </div>

          {/* ----------------------------- PHOTO ----------------------------- */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-[260px] sm:w-[320px] md:col-span-5 md:mx-0 md:w-full md:max-w-[380px] md:justify-self-end"
          >
            {/* petites formes décoratives autour de la photo */}
            <span
              aria-hidden
              className="absolute -left-6 top-4 h-14 w-14 rotate-12 rounded-2xl border-2 border-sky-300"
            />
            <span
              aria-hidden
              className="absolute -right-3 bottom-24 h-5 w-5 rounded-full bg-sky-400"
            />

            {/* cadre décalé */}
            <div
              aria-hidden
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-b-3xl rounded-t-[999px] bg-sky-200"
            />

            {/* photo en arche */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-b-3xl rounded-t-[999px] border-4 border-white bg-white shadow-2xl shadow-sky-900/20">
              <Image
                src="/photos/profile3.jpg"
                alt="Edith EHLO"
                fill
                priority
                sizes="(min-width: 768px) 380px, 320px"
                className="object-cover object-[50%_13%]"
              />
            </div>

            {/* pastille localisation (flotte doucement) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-3 bottom-8 flex items-center gap-2 rounded-2xl bg-sky-950 px-4 py-3 text-sm font-medium text-white shadow-xl sm:-left-8"
            >
              <FaMapMarkerAlt className="text-sky-300" />
              Lomé, Togo
            </motion.div>

            {/* pastille statut (flotte doucement, en décalage) */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-2 top-16 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-sky-900 shadow-xl sm:-right-6"
            >
              Freelance depuis 2025
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </MotionConfig>
  );
}
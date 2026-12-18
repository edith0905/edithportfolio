"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

interface AboutProps {
  aboutRef: React.RefObject<HTMLElement | null>;
}

/* -------------------------------------------------------------------------- */
/*  DONNÉES (contenu inchangé)                                                */
/* -------------------------------------------------------------------------- */

const education = [
  {
    period: "01/2025 – 04/2025",
    title:
      "Programme DCLIC en développement web et mobile Organisation Internationale de la Francophonie",
    description:
      "Formation professionnelle axée sur les technologies web et mobile",
  },
  {
    period: "07/2023 – 09/2023",
    title: "Formation en ESP32 $ ARDUINO Deneer S.A.R.L",
    description:
      "Formation axée sur les bases de l'électronique et de programmation",
  },
  {
    period: "10/2018 – 09/2022",
    title: "Licence fondamentale en Mathématiques Université de Lomé",
    description: "Lomé, Togo",
  },
  {
    period: "10/2017 – 08/2018",
    title:
      "Baccalauréat 2ème partie série D Collège Protestant Lomé Agbalépédogan",
    description: "Lomé, Togo",
  },
];

const experiences = [
  {
    period: "01/2025 – Présent",
    title: "Développeuse Web – Freelance",
    points: [
      "Applications web modernes",
      "Dashboards & sites vitrine",
      "Optimisation performance, UI Responsive & SEO",
    ],
  },
  {
    period: "05/2024 – 09/2024",
    title:
      "Stagiaire en dévéloppement d'applications web HEAD CORPORATION",
    points: [
      "Conception de sites web avec React/Next.js ;",
      "Utilisation de tailwind CSS et de flowbite & UI responsive ;",
      "Gestion et collaboration sur des projets de développement.",
    ],
  },
  {
    period: "11/2022 – 10/2023",
    title: "Stagiaire en dévéloppement d'applications web KALAMAR",
    points: [
      "Modélisation d'une application",
      "Utilisation de Git pour le suivi, la gestion et la collaboration sur des projets de développement ;",
      "Création d'interfaces Frontend avec HTML/CSS et Javascript et la gestion du Backend avec Django",
      "Utilisation et la personnalisation de templates HTML/CSS pour la conception de sites web.",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  ANIMATION : un seul reveal, sobre                                         */
/* -------------------------------------------------------------------------- */

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

/* -------------------------------------------------------------------------- */
/*  SOUS-COMPOSANTS                                                           */
/* -------------------------------------------------------------------------- */

function Period({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800 sm:text-sm">
      {children}
    </span>
  );
}

function TimelineHeading({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <h3 className="mb-8 flex items-center gap-3 text-xl font-semibold text-sky-950 sm:text-2xl">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-base text-white">
        {icon}
      </span>
      {children}
    </h3>
  );
}

function TimelineItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative pl-8 sm:pl-10">
      {/* point sur la ligne */}
      <span
        aria-hidden
        className="absolute left-0 top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-sky-600 ring-4 ring-white"
      />
      <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-5 transition-colors duration-300 hover:border-sky-300 hover:bg-white sm:p-6">
        {children}
      </div>
    </li>
  );
}

/* -------------------------------------------------------------------------- */
/*  SECTION                                                                   */
/* -------------------------------------------------------------------------- */

export function About({ aboutRef }: AboutProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        ref={aboutRef}
        className="min-h-screen scroll-mt-24 bg-white"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-24">
          {/* TITRE */}
          <div className="mb-12 flex items-center gap-5 sm:mb-16 sm:gap-6">
            <h2 className="text-3xl font-bold leading-none text-sky-900 md:text-4xl">
              A Propos de moi
            </h2>
            <span className="h-[2px] w-16 shrink-0 bg-sky-900 sm:w-40" />
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* ------------------------ COLONNE PROFIL ------------------------ */}
            <motion.aside
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-3xl bg-sky-950 p-6 text-white shadow-xl shadow-sky-900/10 sm:p-8 lg:sticky lg:top-28">
                {/* PHOTO */}
                <div className="mx-auto mb-8 w-48 sm:w-56 lg:mx-0">
                  <div className="relative aspect-square">
                    {/* cadre décalé */}
                    <span
                      aria-hidden
                      className="absolute inset-0 translate-x-3 translate-y-3 rounded-full border-2 border-sky-400/60"
                    />
                    <Image
                      src="/photos/profile3.jpg"
                      alt="EHLO Abra Elom Edith"
                      fill
                      sizes="(min-width: 640px) 224px, 192px"
                      className="rounded-full border-4 border-sky-200 object-cover object-[50%_13%] shadow-xl"
                    />
                  </div>
                </div>

                {/* INTRO */}
                <h3 className="mb-5 text-2xl font-bold sm:text-3xl">
                  Je suis{" "}
                  <span className="text-sky-300">EHLO Abra Elom Edith</span>
                </h3>

                <p className="max-w-prose text-base leading-relaxed text-sky-100/90 sm:text-lg">
                  Diplômée d’une licence en mathématiques à l’Université de
                  Lomé, je suis développeuse web en grande partie autodidacte,
                  passionnée par la création d’interfaces modernes,
                  performantes et élégantes. J’accompagne entreprises et
                  entrepreneurs dans la conception de solutions numériques
                  innovantes. Curieuse et engagée, je continue à renforcer mes
                  compétences en développement informatique afin de proposer
                  des expériences digitales de qualité.
                </p>
              </div>
            </motion.aside>

            {/* ---------------------- COLONNE PARCOURS ------------------------ */}
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-14 lg:col-span-7"
            >
              {/* EXPÉRIENCES */}
              <div>
                <TimelineHeading icon={<FaBriefcase />}>
                  Expériences Professionnelles
                </TimelineHeading>

                <ol className="space-y-6 border-l-2 border-sky-200">
                  {experiences.map((exp) => (
                    <TimelineItem key={`${exp.period}-${exp.title}`}>
                      <Period>{exp.period}</Period>
                      <h4 className="mt-3 font-semibold leading-snug text-gray-900">
                        {exp.title}
                      </h4>
                      <ul className="mt-3 space-y-1.5 text-sm text-gray-600">
                        {exp.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span
                              aria-hidden
                              className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </TimelineItem>
                  ))}
                </ol>
              </div>

              {/* FORMATION */}
              <div>
                <TimelineHeading icon={<FaGraduationCap />}>
                  Formation
                </TimelineHeading>

                <ol className="space-y-6 border-l-2 border-sky-200">
                  {education.map((edu) => (
                    <TimelineItem key={`${edu.period}-${edu.title}`}>
                      <Period>{edu.period}</Period>
                      <h4 className="mt-3 font-semibold leading-snug text-gray-900">
                        {edu.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-gray-600">
                        {edu.description}
                      </p>
                    </TimelineItem>
                  ))}
                </ol>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
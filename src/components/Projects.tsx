"use client";

import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";

interface ProjectsProps {
  projectsRef: React.RefObject<HTMLElement | null>;
}

interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
}

function toAbsoluteUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  return `https://${url.replace(/^\/+/, "")}`;
}

/* -------------------------------------------------------------------------- */
/*  DONNÉES (contenu inchangé)                                                */
/* -------------------------------------------------------------------------- */

const projects: Project[] = [
  /* {
    title: "Kaayane Emp",
    category: "Web App",
    description: "Plateforme de présentation de couture",
    image: "/images/kaayane-empreinte.png",
    link: "http://46.202.128.207",
  }, */
  {
    title: "Sahel pour Christ",
    category: "Website",
    description: "Site bilingue (FR/EN) d'une agence missionnaire : présentation, activités, enseignements et dons.",
    image: "/images/sahel-pour-christ.jpeg",
    link: "https://sahelpourchrist.vercel.app/",
  },
  // {
  //   title: "Demposir",
  //   category: "Website",
  //   description: "Site de présentation d'un produit innovant",
  //   image: "/images/demposir.jpg",
  //   link: "https://demposir.kalamar.xyz/",
  // },
  {
    title: "Sitelso GmbH",
    category: "Website",
    description: "Site responsive optimisé SEO pour entreprise.",
    image: "/images/sitelso-gmbh.jpg",
    link: "https://sitelso.net/",
  },
  {
    title: "Sitelso SARL",
    category: "Website",
    description: "Site responsive optimisé SEO pour entreprise.",
    image: "/images/sitelso-sarl-logo.png",
    link: "https://sitelso.tg/",
  },
  {
    title: "Warasse - Crowdfunding en Afrique",
    category: "Web App",
    description:
      "Plateforme de financement participatif responsive au design moderne pour projets et startups en Afrique.",
    image: "/images/warasse.png",
    link: "https://new.warasse.com/",
  },
];

/* -------------------------------------------------------------------------- */
/*  SECTION                                                                   */
/* -------------------------------------------------------------------------- */

export function Projects({ projectsRef }: ProjectsProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        ref={projectsRef}
        className="min-h-screen scroll-mt-24 bg-sky-50/50 py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          {/* ===== TITLE ===== */}
          <div className="mb-12 flex items-center gap-5 sm:mb-16 sm:gap-6">
            <h2 className="whitespace-nowrap text-3xl font-bold leading-none text-sky-900 md:text-4xl">
              Mes Réalisations
            </h2>
            <span className="h-[2px] w-16 shrink-0 bg-sky-900 sm:w-40" />
          </div>

          {/* ===== GRID : 1 / 2 / 4 colonnes ===== */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((project, index) => (
              <motion.article
                key={project.link}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-100 hover:shadow-xl hover:shadow-sky-900/10 focus-within:ring-1 focus-within:ring-sky-950"
              >
                {/* ---------- IMAGE : toujours entièrement visible ---------- */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-sky-50">
                  {/* fond flouté de la même image : comble les bords vides */}
                  <Image
                    src={project.image}
                    alt=""
                    aria-hidden
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="scale-125 object-cover opacity-40 blur-2xl"
                  />
                  {/* image nette, contenue en entier avec une marge intérieure */}
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* ---------- CONTENU : visible sans survol (mobile OK) ---------- */}
                <div className="flex flex-1 flex-col p-5">
                  <span className="mb-3 w-fit rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
                    {project.category}
                  </span>

                  <h3 className="mb-2 line-clamp-2 text-lg font-bold leading-snug text-sky-950">
                    {project.title}
                  </h3>

                  <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-gray-600">
                    {project.description}
                  </p>

                  {/* lien étiré : toute la carte est cliquable */}
                  <a
                    href={toAbsoluteUrl(project.link)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold text-sky-700 outline-none after:absolute after:inset-0 after:content-['']"
                  >
                    Voir le projet
                    <span className="rounded-full bg-sky-100 p-2 text-sky-700 transition-colors duration-300 group-hover:bg-sky-600 group-hover:text-white">
                      <FiArrowUpRight aria-hidden />
                    </span>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
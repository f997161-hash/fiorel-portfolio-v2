"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  FaWhatsapp,
  FaFacebookF,
  FaFacebookMessenger,
} from "react-icons/fa";

const whatsappNumber = "237690055052";

const whatsappMessage = encodeURIComponent(
    "Bonjour Fiorel,\n\nJ'ai découvert votre portfolio et je souhaite discuter d'un projet avec vous."
);

const whatsappUrl =
    `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

const facebookUrl = "https://www.facebook.com/Kingstore";
const messengerUrl = "https://m.me/Kingstore";

const projects = [
  {
    number: "01",
    name: "WSA Academia",
    subtitle: "Wines & Spirits Academia",
    category: "Site institutionnel",
    description:
        "Une plateforme digitale dédiée à la formation en sommellerie et aux métiers des vins et spiritueux. Un projet qui associe identité visuelle premium, présentation des activités et expérience responsive.",
    image: "/projects/wsa-academia.png",
    url: "https://www.wsa-cameroun.com/",
    tags: ["Développement web", "Site vitrine", "Responsive"],
  },
  {
    number: "02",
    name: "Afro Odyssey",
    subtitle: "Ultimate Quiz Battle",
    category: "Expérience interactive",
    description:
        "Une expérience numérique ludique autour de la culture anime, des quiz et du divertissement. Une interface colorée qui privilégie l'interaction et l'engagement des utilisateurs.",
    image: "/projects/afro-odyssey.png",
    url: "https://ultimequizzbattleafroodysseycommuni.vercel.app/",
    tags: ["Quiz", "Gaming", "Interface interactive"],
  },
  {
    number: "03",
    name: "Soleil, notre reine",
    subtitle: "Birthday Mum",
    category: "Création digitale personnelle",
    description:
        "Une création web personnelle imaginée comme un hommage. Une expérience qui associe narration, composition visuelle et sensibilité artistique.",
    image: "/projects/soleil-notre-reine.png",
    url: "https://birthdaymum-teal.vercel.app/",
    tags: ["Storytelling", "Design", "Créativité"],
  },
];

const services = [
  {
    number: "01",
    icon: "⌘",
    title: "Développement web",
    description:
        "Conception de sites web modernes, interfaces responsives et expériences digitales adaptées aux besoins des utilisateurs.",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    number: "02",
    icon: "↗",
    title: "Marketing digital",
    description:
        "Accompagnement de la présence numérique, communication digitale et valorisation des activités sur les plateformes en ligne.",
    tags: ["Communication", "Visibilité", "Stratégie digitale"],
  },
  {
    number: "03",
    icon: "◉",
    title: "Vidéosurveillance",
    description:
        "Installation et maintenance de systèmes de vidéosurveillance pour accompagner les besoins de surveillance et de sécurité des espaces.",
    tags: ["Installation", "Maintenance", "Caméras"],
  },
  {
    number: "04",
    icon: "✦",
    title: "Création interactive",
    description:
        "Conception d'expériences numériques originales associant design, interactions et créativité.",
    tags: ["UI Design", "Interaction", "Expérience utilisateur"],
  },
];

const tools = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "GitHub",
  "Vercel",
  "Responsive Design",
  "Marketing digital",
  "Vidéosurveillance",
];

const contacts = [
  {
    name: "WhatsApp",
    detail: "+237 690 055 052",
    url: whatsappUrl,
    Icon: FaWhatsapp,
    color: "#54C7B5",
  },
  {
    name: "Facebook",
    detail: "Kingstore",
    url: facebookUrl,
    Icon: FaFacebookF,
    color: "#8EACF4",
  },
  {
    name: "Messenger",
    detail: "Kingstore",
    url: messengerUrl,
    Icon: FaFacebookMessenger,
    color: "#B6A0F5",
  },
];

function SectionLabel({
                        number,
                        children,
                      }: {
  number: string;
  children: React.ReactNode;
}) {
  return (
      <div className="mb-6 flex items-center gap-3">
      <span className="text-xs font-semibold tracking-widest text-[#54C7B5]">
        {number}
      </span>

        <span className="h-px w-7 bg-[#54C7B5]/60" />

        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#AAB8C9]">
        {children}
      </span>
      </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
        "[data-reveal]"
    );

    if (
        !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px -30px 0px",
        }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
      <main
          id="accueil"
          className="min-h-screen overflow-x-hidden bg-[#0B111B] text-[#F0F3F7]"
      >
        {/* NAVIGATION */}

        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B111B]/95 backdrop-blur-xl">
          <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
            <a
                href="#accueil"
                onClick={closeMenu}
                className="flex min-w-0 items-center gap-3"
            >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#54C7B5]/40 bg-[#54C7B5]/10 text-sm font-bold text-[#54C7B5]">
              F.
            </span>

              <span className="min-w-0">
              <span className="block truncate text-sm font-bold tracking-wide sm:text-base">
                KAAFACK ZAMBOU FIOREL
              </span>

              <span className="block text-[10px] uppercase tracking-[0.15em] text-[#AAB8C9]">
                Portfolio professionnel
              </span>
            </span>
            </a>

            <div className="hidden items-center gap-7 text-sm font-medium text-[#C4CEDA] lg:flex">
              <a href="#expertise" className="hover:text-[#54C7B5]">
                Expertise
              </a>

              <a href="#projets" className="hover:text-[#54C7B5]">
                Projets
              </a>

              <a href="#apropos" className="hover:text-[#54C7B5]">
                À propos
              </a>

              <a
                  href="#contact"
                  className="rounded-full border border-[#54C7B5]/50 bg-[#54C7B5]/10 px-5 py-3 font-semibold text-[#77E2D1] transition hover:bg-[#54C7B5]/20"
              >
                Me contacter
              </a>
            </div>

            <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="shrink-0 rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold lg:hidden"
            >
              {menuOpen ? "Fermer" : "Menu"}
            </button>
          </nav>

          {menuOpen && (
              <div
                  id="mobile-menu"
                  className="flex flex-col gap-5 border-t border-white/10 bg-[#111A27] px-6 py-6 text-sm font-medium lg:hidden"
              >
                {[
                  ["Expertise", "#expertise"],
                  ["Projets", "#projets"],
                  ["À propos", "#apropos"],
                  ["Contact", "#contact"],
                ].map(([label, href]) => (
                    <a
                        key={href}
                        href={href}
                        onClick={closeMenu}
                        className="py-1 text-[#D5DEE8]"
                    >
                      {label}
                    </a>
                ))}
              </div>
          )}
        </header>

        {/* HERO */}

        <section className="relative border-b border-white/10 px-5 py-20 sm:px-8 md:py-28 lg:px-12">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div data-reveal>
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#54C7B5]/25 bg-[#54C7B5]/5 px-5 py-3">
                <span className="h-2 w-2 rounded-full bg-[#54C7B5]" />

                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8CE7D9]">
                Création digitale & solutions techniques
              </span>
              </div>

              <p className="mb-4 text-lg text-[#B8C5D5]">
                Bonjour, je suis
              </p>

              <h1 className="max-w-3xl text-[clamp(2.25rem,5vw,4.6rem)] font-semibold leading-[1.12] tracking-[-0.055em]">
                KAAFACK ZAMBOU
                <span className="block text-[#54C7B5]">
                FIOREL.
              </span>
              </h1>

              <h2 className="mt-7 max-w-2xl text-xl font-medium leading-relaxed text-[#DFE7F0] md:text-2xl">
                Développement web, marketing digital
                et solutions de vidéosurveillance.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-[#AAB8C9]">
                J&apos;associe compétences numériques, créativité
                et solutions techniques pour accompagner
                des projets professionnels et personnels.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                    href="#projets"
                    className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#54C7B5] px-8 py-4 text-sm font-bold text-[#0B111B] transition duration-300 hover:-translate-y-1 hover:bg-[#83E6D6]"
                >
                  Découvrir mes projets
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-[#54C7B5]/60 px-8 py-4 text-sm font-semibold text-[#8CE7D9] transition duration-300 hover:border-[#54C7B5] hover:bg-[#54C7B5]/10"
                >
                  <FaWhatsapp size={21} aria-hidden="true" />
                  WhatsApp
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="mt-14 grid grid-cols-2 gap-4 border-t border-white/10 pt-7 sm:grid-cols-3">
                {[
                  ["03", "Projets web"],
                  ["04", "Domaines"],
                  ["100%", "Créativité"],
                ].map(([value, label]) => (
                    <div key={label}>
                      <p className="text-2xl font-semibold text-[#F0F3F7]">
                        {value}
                      </p>

                      <p className="mt-2 text-xs uppercase tracking-wider text-[#AAB8C9]">
                        {label}
                      </p>
                    </div>
                ))}
              </div>
            </div>

            {/* VISUEL HERO */}

            <div data-reveal className="relative">
              <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#151F2D] p-4 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#AAB8C9]">
                  Featured project
                </span>

                  <span className="text-xs text-[#54C7B5]">
                  01 / 03
                </span>
                </div>

                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0B111B]">
                  <Image
                      src="/projects/wsa-academia.png"
                      alt="Aperçu du site WSA Academia"
                      fill
                      priority
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-contain"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">
                      WSA Academia
                    </h3>

                    <p className="mt-1 text-xs text-[#AAB8C9]">
                      Site institutionnel
                    </p>
                  </div>

                  <a
                      href="https://www.wsa-cameroun.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-[#E2E9F1] transition hover:border-[#54C7B5]"
                  >
                    Visiter ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BANDEAU */}

        <div className="border-b border-white/10 bg-[#111A27] px-5 py-7 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
            <p className="text-sm font-medium text-[#D8E2ED]">
              Une approche polyvalente du numérique et de la technologie.
            </p>

            <div className="flex flex-wrap gap-5 text-xs uppercase tracking-[0.12em] text-[#AAB8C9]">
              <span>Web</span>
              <span>Marketing</span>
              <span>Sécurité</span>
              <span>Créativité</span>
            </div>
          </div>
        </div>

        {/* EXPERTISE */}

        <section
            id="expertise"
            className="scroll-mt-24 px-5 py-24 sm:px-8 lg:px-12"
        >
          <div className="mx-auto max-w-7xl">
            <div data-reveal className="mb-14 max-w-3xl">
              <SectionLabel number="01">
                Mes domaines d&apos;activité
              </SectionLabel>

              <h2 className="text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
                Des compétences complémentaires.
              </h2>

              <p className="mt-6 text-base leading-8 text-[#AAB8C9]">
                Du développement web aux installations techniques,
                mes activités couvrent plusieurs dimensions
                du numérique et des solutions professionnelles.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {services.map((service) => (
                  <article
                      key={service.number}
                      data-reveal
                      className="group rounded-[24px] border border-white/10 bg-[#151F2D] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#54C7B5]/40 sm:p-9"
                  >
                    <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#54C7B5]">
                    {service.number}
                  </span>

                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#54C7B5]/20 bg-[#54C7B5]/5 text-2xl text-[#54C7B5]">
                    {service.icon}
                  </span>
                    </div>

                    <h3 className="mt-10 text-2xl font-semibold tracking-tight">
                      {service.title}
                    </h3>

                    <p className="mt-5 max-w-lg text-sm leading-8 text-[#AAB8C9]">
                      {service.description}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                          <span
                              key={tag}
                              className="rounded-full border border-white/10 bg-[#0B111B]/60 px-4 py-2 text-xs text-[#C6D1DE]"
                          >
                      {tag}
                    </span>
                      ))}
                    </div>
                  </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJETS */}

        <section
            id="projets"
            className="scroll-mt-24 bg-[#101925] px-5 py-24 sm:px-8 lg:px-12"
        >
          <div className="mx-auto max-w-7xl">
            <div data-reveal className="mb-14 max-w-3xl">
              <SectionLabel number="02">
                Portfolio
              </SectionLabel>

              <h2 className="text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
                Mes réalisations digitales.
              </h2>

              <p className="mt-6 text-base leading-8 text-[#AAB8C9]">
                Trois projets aux univers différents,
                illustrant mon intérêt pour le développement,
                le design et les expériences interactives.
              </p>
            </div>

            <div className="space-y-10">
              {projects.map((project, index) => (
                  <article
                      key={project.number}
                      data-reveal
                      className="grid overflow-hidden rounded-[26px] border border-white/10 bg-[#151F2D] lg:grid-cols-2"
                  >
                    {/* CAPTURE SANS DÉBORDEMENT */}

                    <div
                        className={`min-w-0 overflow-hidden border-b border-white/10 bg-[#0B111B] p-4 sm:p-6 lg:border-b-0 ${
                            index % 2 === 1 ? "lg:order-2" : ""
                        }`}
                    >
                      <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visiter ${project.name}`}
                          className="group flex h-full min-w-0 flex-col"
                      >
                        <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#54C7B5]">
                        {project.number}
                      </span>

                          <span className="text-[10px] uppercase tracking-widest text-[#AAB8C9]">
                        Aperçu du projet
                      </span>
                        </div>

                        <div className="relative flex min-h-[230px] w-full flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#111A27] sm:min-h-[320px]">
                          <Image
                              src={project.image}
                              alt={`Capture d'écran du projet ${project.name}`}
                              fill
                              sizes="(min-width: 1024px) 45vw, 100vw"
                              className="object-contain transition-transform duration-500 group-hover:scale-[1.025]"
                          />
                        </div>
                      </a>
                    </div>

                    {/* DESCRIPTION */}

                    <div className="flex min-w-0 flex-col justify-center p-7 sm:p-10 lg:p-12">
                      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#54C7B5]">
                        {project.category}
                      </p>

                      <h3 className="mt-5 text-3xl font-semibold tracking-[-0.045em] md:text-4xl">
                        {project.name}
                      </h3>

                      <p className="mt-3 text-sm font-medium text-[#C79A70]">
                        {project.subtitle}
                      </p>

                      <p className="mt-7 text-base leading-8 text-[#AAB8C9]">
                        {project.description}
                      </p>

                      <div className="mt-8 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full border border-white/10 px-4 py-2 text-xs text-[#D2DCE7]"
                            >
                        {tag}
                      </span>
                        ))}
                      </div>

                      <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-10 inline-flex w-fit items-center gap-3 rounded-full border border-[#54C7B5]/50 px-6 py-3 text-sm font-semibold text-[#8CE7D9] transition duration-300 hover:border-[#54C7B5] hover:bg-[#54C7B5]/10"
                      >
                        Explorer le projet
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </article>
              ))}
            </div>
          </div>
        </section>

        {/* À PROPOS */}

        <section
            id="apropos"
            className="scroll-mt-24 px-5 py-24 sm:px-8 lg:px-12"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div data-reveal>
              <SectionLabel number="03">
                À propos
              </SectionLabel>

              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] md:text-5xl">
                Un profil polyvalent.
                <span className="block text-[#54C7B5]">
                Une vision concrète.
              </span>
              </h2>
            </div>

            <div data-reveal>
              <p className="text-lg leading-9 text-[#E0E7F0]">
                Je suis KAAFACK ZAMBOU FIOREL.
                Mes activités s&apos;articulent autour du développement web,
                du marketing digital et des solutions de vidéosurveillance.
              </p>

              <p className="mt-6 leading-8 text-[#AAB8C9]">
                J&apos;aime associer les outils numériques et les solutions
                techniques pour répondre à des besoins concrets.
                Qu&apos;il s&apos;agisse de concevoir une interface,
                de développer une présence digitale ou d&apos;intervenir
                sur un système de vidéosurveillance, je privilégie
                une approche structurée et adaptée au projet.
              </p>

              <p className="mt-6 leading-8 text-[#AAB8C9]">
                Mes réalisations web témoignent également de mon intérêt
                pour les expériences créatives, la présentation visuelle
                et l&apos;interaction avec les utilisateurs.
              </p>

              <div className="mt-10 grid gap-5 border-t border-white/10 pt-8 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#54C7B5]">
                    Activités
                  </p>

                  <p className="mt-3 font-semibold text-[#E4EBF3]">
                    Digital & solutions techniques
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-[#54C7B5]">
                    Localisation
                  </p>

                  <p className="mt-3 font-semibold text-[#E4EBF3]">
                    Douala, Cameroun
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OUTILS */}

        <section className="border-y border-white/10 bg-[#111A27] px-5 py-20 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl" data-reveal>
            <SectionLabel number="04">
              Outils & compétences
            </SectionLabel>

            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Mon environnement de travail.
            </h2>

            <p className="mt-5 max-w-2xl leading-8 text-[#AAB8C9]">
              Technologies, outils et domaines que j&apos;utilise
              ou que je continue d&apos;approfondir dans mes activités.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {tools.map((tool) => (
                  <span
                      key={tool}
                      className="rounded-xl border border-white/10 bg-[#1A2737] px-5 py-4 text-sm font-medium text-[#DCE5EF]"
                  >
                {tool}
              </span>
              ))}
            </div>
          </div>
        </section>

        {/* MÉTHODE */}

        <section className="px-5 py-24 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div data-reveal>
              <SectionLabel number="05">
                Ma démarche
              </SectionLabel>

              <h2 className="text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
                Une approche structurée.
              </h2>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-4">
              {[
                {
                  number: "01",
                  title: "Écouter",
                  text: "Comprendre les besoins et les objectifs.",
                },
                {
                  number: "02",
                  title: "Analyser",
                  text: "Identifier les solutions adaptées au contexte.",
                },
                {
                  number: "03",
                  title: "Réaliser",
                  text: "Mettre en œuvre le projet avec méthode.",
                },
                {
                  number: "04",
                  title: "Améliorer",
                  text: "Affiner les détails et accompagner l'évolution.",
                },
              ].map((step) => (
                  <article
                      key={step.number}
                      data-reveal
                      className="border-t border-[#54C7B5]/30 pt-6"
                  >
                <span className="text-sm font-semibold text-[#54C7B5]">
                  {step.number}
                </span>

                    <h3 className="mt-7 text-xl font-semibold">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#AAB8C9]">
                      {step.text}
                    </p>
                  </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section
            id="contact"
            className="scroll-mt-24 bg-[#151F2D] px-5 py-24 sm:px-8 lg:px-12"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
            <div data-reveal>
              <SectionLabel number="06">
                Contact
              </SectionLabel>

              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] md:text-5xl">
                Vous avez un projet ?
                <span className="block text-[#54C7B5]">
                Parlons-en.
              </span>
              </h2>

              <p className="mt-7 max-w-lg leading-8 text-[#AAB8C9]">
                Développement web, marketing digital,
                installation ou maintenance de vidéosurveillance :
                contactez-moi pour échanger sur vos besoins.
              </p>

              <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#54C7B5] px-8 py-4 text-sm font-bold text-[#0B111B] transition hover:bg-[#83E6D6]"
              >
                <FaWhatsapp size={22} aria-hidden="true" />
                Écrire sur WhatsApp
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div data-reveal className="grid gap-4">
              {contacts.map((contact) => {
                const Icon = contact.Icon;

                return (
                    <a
                        key={contact.name}
                        href={contact.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0B111B]/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#54C7B5]/40 sm:p-6"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                    <span
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10"
                        style={{ color: contact.color }}
                    >
                      <Icon size={25} aria-hidden="true" />
                    </span>

                        <div className="min-w-0">
                          <p className="font-semibold text-[#F0F3F7]">
                            {contact.name}
                          </p>

                          <p className="mt-1 break-words text-sm text-[#AAB8C9]">
                            {contact.detail}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 text-xl text-[#54C7B5] transition group-hover:translate-x-1">
                    ↗
                  </span>
                    </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* FOOTER */}

        <footer className="border-t border-white/10 bg-[#0B111B] px-5 py-9 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row">
            <div>
              <p className="text-sm font-bold tracking-wide">
                KAAFACK ZAMBOU FIOREL
              </p>

              <p className="mt-2 text-xs text-[#AAB8C9]">
                Digital · Marketing · Vidéosurveillance
              </p>
            </div>

            <p className="text-xs text-[#AAB8C9]">
              © {new Date().getFullYear()} KAAFACK ZAMBOU FIOREL.
              Tous droits réservés.
            </p>

            <a
                href="#accueil"
                className="text-xs font-semibold text-[#8CE7D9] hover:text-white"
            >
              Retour en haut ↑
            </a>
          </div>
        </footer>

        {/* BOUTON WHATSAPP FLOTTANT */}

        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contacter Fiorel sur WhatsApp"
            title="Discuter sur WhatsApp"
            className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#0B111B] bg-[#54C7B5] text-[#0B111B] shadow-lg shadow-black/30 transition duration-300 hover:scale-110 hover:bg-[#83E6D6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#54C7B5] sm:bottom-7 sm:right-7"
        >
          <FaWhatsapp size={30} aria-hidden="true" />
        </a>
      </main>
  );
}
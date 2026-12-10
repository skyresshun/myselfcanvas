import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  AtSign,
  Code,
  Database,
  GitBranch,
  Globe,
  Heart,
  Menu,
  Sparkles,
  Table2,
  Terminal,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

import { contacts, levelLabels, profile, projects, skills } from "@/content/portfolio";

const title = "Марат Альмансур — портфолио студента-разработчика";
const description =
  "Портфолио Марата Альмансура, студента колледжа AITU по направлению «Разработчик программного обеспечения»: навыки, проекты и контакты.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sections = [
  { id: "about", label: "Обо мне" },
  { id: "skills", label: "Навыки" },
  { id: "projects", label: "Проекты" },
  { id: "contacts", label: "Контакты" },
] as const;

const projectIcons: Record<"users" | "globe", LucideIcon> = {
  users: Users,
  globe: Globe,
};

const techIcons: Record<string, LucideIcon> = {
  Python: Terminal,
  PostgreSQL: Database,
  "pgAdmin 4": Table2,
  "Искусственный интеллект": Sparkles,
  Lovable: Heart,
};

function TechTag({ name }: { name: string }) {
  const TechIcon = techIcons[name] ?? Code;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground transition-colors group-hover:border-primary/30">
      <TechIcon className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
      {name}
    </span>
  );
}

/** Fades and lifts its content in the first time it scrolls into view. */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-shown={shown}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${className}`}
    >
      {children}
    </div>
  );
}

function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-md border border-dashed border-primary/40 bg-primary/5 px-2.5 py-1 font-mono text-xs leading-relaxed text-primary/80">
      {children}
    </span>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
      <rect width="32" height="32" rx="8" className="fill-primary/10 stroke-primary/40" />
      <path
        d="M9 23V9l7 9 7-9v14"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      />
    </svg>
  );
}

function SectionHeading({ index, children }: { index: string; children: ReactNode }) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="font-mono text-xs tracking-widest text-primary uppercase">{index}</p>
      <h2 className="mt-3 font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl md:text-4xl">
        {children}
      </h2>
    </Reveal>
  );
}

function Index() {
  const [active, setActive] = useState<string>("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const update = () => {
      setShowTop(window.scrollY > 500);
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: string = sections[0].id;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = section.id;
        }
      }
      setActive(atBottom ? sections[sections.length - 1]!.id : current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#about"
            className="flex min-w-0 items-center gap-3"
            onClick={() => setMenuOpen(false)}
          >
            <Mark />
            <span className="truncate text-sm font-semibold tracking-tight">{profile.name}</span>
          </a>

          <nav aria-label="Основная навигация" className="hidden items-center gap-1 md:flex">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={active === section.id ? "true" : undefined}
                className={`rounded-md px-3 py-2 text-sm transition-colors hover:text-foreground ${
                  active === section.id ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {section.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:border-primary/50 md:hidden"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav aria-label="Мобильная навигация" className="border-t border-border md:hidden">
            <ul className="mx-auto max-w-5xl px-5 py-2 sm:px-8">
              {sections.map((section, i) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-baseline gap-4 py-3 text-base ${
                      active === section.id ? "text-primary" : "text-foreground"
                    }`}
                  >
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Обо мне */}
        <section id="about" className="scroll-mt-16 py-16 sm:py-24 md:py-32">
          <Reveal>
            <p className="font-mono text-xs tracking-widest text-primary uppercase">01 / Обо мне</p>
            <h1 className="mt-5 font-display text-4xl leading-[1.1] font-medium tracking-tight sm:text-6xl md:text-7xl">
              Марат
              <br />
              <span className="text-primary">Альмансур</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
              {profile.role} · разработчик программного обеспечения
            </p>
          </Reveal>

          <Reveal
            delay={150}
            className="mt-12 grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-14"
          >
            <div className="space-y-5 text-base leading-relaxed text-foreground/90 sm:text-lg">
              <p>{profile.intro}</p>
              {profile.about ? (
                <p>{profile.about}</p>
              ) : (
                <p>
                  <Placeholder>
                    Добавьте несколько предложений о себе: интересы, цели, чем хотите заниматься
                  </Placeholder>
                </p>
              )}
              <div className="flex flex-wrap gap-3 pt-3">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-opacity hover:opacity-90"
                >
                  Смотреть проекты
                </a>
                <a
                  href="#contacts"
                  className="inline-flex items-center justify-center rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                >
                  Связаться
                </a>
              </div>
            </div>

            <dl className="divide-y divide-border border-y border-border">
              {profile.facts.map((fact) => (
                <div key={fact.label} className="py-4">
                  <dt className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-base text-foreground">
                    {fact.value ?? <Placeholder>Заполните</Placeholder>}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* Навыки */}
        <section id="skills" className="scroll-mt-16 border-t border-border py-16 sm:py-24">
          <SectionHeading index="02 / Навыки">Навыки</SectionHeading>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill, i) => (
              <li key={skill.name}>
                <Reveal delay={(i % 3) * 90} className="h-full">
                  <div className="h-full rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift">
                    <h3 className="text-base font-semibold text-foreground">{skill.name}</h3>
                    <div className="mt-5 flex gap-1.5" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <span
                          key={i}
                          className={`h-1.5 flex-1 rounded-full ${
                            skill.level !== null && i < skill.level ? "bg-primary" : "bg-muted"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">
                      Уровень:{" "}
                      {skill.level !== null ? (
                        <span className="text-foreground">{levelLabels[skill.level]}</span>
                      ) : (
                        <Placeholder>укажите уровень</Placeholder>
                      )}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* Проекты */}
        <section id="projects" className="scroll-mt-16 border-t border-border py-16 sm:py-24">
          <SectionHeading index="03 / Проекты">Проекты</SectionHeading>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project, i) => {
              const ProjectIcon = projectIcons[project.icon];
              return (
                <Reveal key={project.title} delay={i * 130} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-lift sm:p-8">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-primary/15 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    />

                    <div className="relative flex items-start justify-between gap-4">
                      <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                        <ProjectIcon className="size-7" aria-hidden="true" />
                      </span>
                      <p className="pt-1 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                        Проект 0{i + 1}
                      </p>
                    </div>

                    <h3 className="relative mt-6 font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                      {project.title}
                    </h3>
                    <div className="relative mt-4 text-base leading-relaxed text-muted-foreground">
                      {project.description ?? (
                        <Placeholder>
                          Добавьте описание проекта: задача, ваша роль, результат
                        </Placeholder>
                      )}
                    </div>

                    <dl className="relative mt-7 space-y-5 border-t border-border pt-6">
                      <div>
                        <dt className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                          Технологии
                        </dt>
                        <dd className="mt-2.5 flex flex-wrap gap-2">
                          {project.stack.length > 0 ? (
                            project.stack.map((tech) => <TechTag key={tech} name={tech} />)
                          ) : (
                            <Placeholder>Укажите технологии</Placeholder>
                          )}
                        </dd>
                      </div>
                      {project.tools.length > 0 && (
                        <div>
                          <dt className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                            Инструмент разработки
                          </dt>
                          <dd className="mt-2.5 flex flex-wrap gap-2">
                            {project.tools.map((tool) => (
                              <TechTag key={tool} name={tool} />
                            ))}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="relative mt-auto pt-8">
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                        >
                          Открыть проект <ArrowUpRight className="size-4" />
                        </a>
                      ) : (
                        <Placeholder>Добавьте ссылку на проект</Placeholder>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Контакты */}
        <section id="contacts" className="scroll-mt-16 border-t border-border py-16 sm:py-24">
          <SectionHeading index="04 / Контакты">Контакты</SectionHeading>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="grid h-full grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift">
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <AtSign className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                    Электронная почта
                  </p>
                  <div className="mt-1.5">
                    {contacts.email ? (
                      <a
                        href={`mailto:${contacts.email}`}
                        className="block truncate text-base text-foreground hover:text-primary"
                      >
                        {contacts.email}
                      </a>
                    ) : (
                      <Placeholder>Укажите адрес почты</Placeholder>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="grid h-full grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lift">
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <GitBranch className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                    GitHub
                  </p>
                  <div className="mt-1.5">
                    {contacts.github ? (
                      <a
                        href={contacts.github}
                        target="_blank"
                        rel="noreferrer"
                        className="block truncate text-base text-foreground hover:text-primary"
                      >
                        {contacts.github.replace(/^https?:\/\//, "")}
                      </a>
                    ) : (
                      <Placeholder>Укажите ссылку на профиль</Placeholder>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted-foreground sm:px-8">
          {profile.name} · Колледж AITU
        </div>
      </footer>

      <button
        type="button"
        aria-label="Наверх"
        aria-hidden={!showTop}
        tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0 })}
        className={`fixed right-5 bottom-5 z-40 inline-flex size-12 items-center justify-center rounded-full border border-primary/40 bg-card/90 text-primary shadow-lift backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground sm:right-8 sm:bottom-8 ${
          showTop ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="size-5" aria-hidden="true" />
      </button>
    </div>
  );
}

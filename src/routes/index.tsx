import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, AtSign, GitBranch, Menu, X } from "lucide-react";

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
    <div className="mb-10 md:mb-14">
      <p className="font-mono text-xs tracking-widest text-primary uppercase">{index}</p>
      <h2 className="mt-3 font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl md:text-4xl">
        {children}
      </h2>
    </div>
  );
}

function Index() {
  const [active, setActive] = useState<string>("about");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => {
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
          <a href="#about" className="flex min-w-0 items-center gap-3" onClick={() => setMenuOpen(false)}>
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
          <p className="font-mono text-xs tracking-widest text-primary uppercase">01 / Обо мне</p>
          <h1 className="mt-5 font-display text-4xl leading-[1.1] font-medium tracking-tight sm:text-6xl md:text-7xl">
            Марат
            <br />
            <span className="text-primary">Альмансур</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
            {profile.role} · разработчик программного обеспечения
          </p>

          <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-14">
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
          </div>
        </section>

        {/* Навыки */}
        <section id="skills" className="scroll-mt-16 border-t border-border py-16 sm:py-24">
          <SectionHeading index="02 / Навыки">Навыки</SectionHeading>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <li
                key={skill.name}
                className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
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
              </li>
            ))}
          </ul>
        </section>

        {/* Проекты */}
        <section id="projects" className="scroll-mt-16 border-t border-border py-16 sm:py-24">
          <SectionHeading index="03 / Проекты">Проекты</SectionHeading>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project, i) => (
              <article
                key={project.title}
                className="flex flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40 sm:p-8"
              >
                <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  Проект 0{i + 1}
                </p>
                <h3 className="mt-4 font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                  {project.title}
                </h3>
                <div className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {project.description ?? (
                    <Placeholder>Добавьте описание проекта: задача, ваша роль, результат</Placeholder>
                  )}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.length > 0 ? (
                    project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))
                  ) : (
                    <Placeholder>Укажите технологии</Placeholder>
                  )}
                </div>
                <div className="mt-auto pt-8">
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
            ))}
          </div>
        </section>

        {/* Контакты */}
        <section id="contacts" className="scroll-mt-16 border-t border-border py-16 sm:py-24">
          <SectionHeading index="04 / Контакты">Контакты</SectionHeading>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl border border-border bg-card p-6">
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

            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl border border-border bg-card p-6">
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
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted-foreground sm:px-8">
          {profile.name} · Колледж AITU
        </div>
      </footer>
    </div>
  );
}

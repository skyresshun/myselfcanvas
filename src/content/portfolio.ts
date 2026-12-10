// All editable portfolio content lives here. `null` (or an empty list) means
// "not filled in yet" and the page shows a placeholder instead.

export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export const levelLabels: Record<SkillLevel, string> = {
  1: "Начальный",
  2: "Базовый",
  3: "Средний",
  4: "Уверенный",
  5: "Продвинутый",
};

export interface Fact {
  label: string;
  value: string | null;
}

export interface Skill {
  name: string;
  /** 1–5, or null while the level is not filled in. */
  level: SkillLevel | null;
}

export interface Project {
  title: string;
  /** Thematic icon shown on the project card. */
  icon: "users" | "globe";
  description: string | null;
  /** Technologies used in the project. */
  stack: string[];
  /** Development tools the project was built with. */
  tools: string[];
  link: string | null;
}

export const profile = {
  name: "Марат Альмансур",
  role: "Студент колледжа AITU",
  intro:
    "Меня зовут Марат Альмансур. Я учусь в колледже AITU по направлению «Разработчик программного обеспечения».",
  /** Extra paragraph about yourself: interests, goals, what you are looking for. */
  about: null as string | null,
  facts: [
    { label: "Учебное заведение", value: "Колледж AITU" },
    { label: "Направление", value: "Разработчик программного обеспечения" },
    { label: "Курс", value: null },
    { label: "Город", value: null },
  ] satisfies Fact[] as Fact[],
};

export const skills: Skill[] = [
  { name: "HTML", level: null },
  { name: "CSS", level: null },
  { name: "JavaScript", level: null },
  { name: "Python", level: null },
  { name: "PostgreSQL", level: null },
  { name: "Git", level: null },
  { name: "Работа с искусственным интеллектом", level: null },
];

export const projects: Project[] = [
  {
    title: "Система управления персоналом",
    icon: "users",
    description:
      "Учебный проект, предназначенный для управления данными сотрудников и работы с базой данных. В проекте используются Python, PostgreSQL и pgAdmin 4.",
    stack: ["Python", "PostgreSQL", "pgAdmin 4"],
    tools: [],
    link: null,
  },
  {
    title: "Сайт-портфолио",
    icon: "globe",
    description:
      "Персональный сайт, созданный с помощью искусственного интеллекта для демонстрации профессиональных навыков и учебных проектов.",
    stack: ["Искусственный интеллект"],
    tools: ["Lovable"],
    link: null,
  },
];

export const contacts = {
  email: null as string | null,
  /** Full profile URL, e.g. https://github.com/username */
  github: null as string | null,
};

import { createFileRoute } from "@tanstack/react-router";
import { Suspense, lazy, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Mail,
  Sparkles,
  Cpu,
  Activity,
  Terminal,
  Trophy,
  Rocket,
  ChevronDown,
} from "lucide-react";
import {
  profile,
  projects,
  achievements,
  strengths,
  interests,
  skillNodes,
} from "@/lib/portfolio-data";

import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";

const HeroScene = lazy(() =>
  import("@/components/scenes/HeroScene").then((m) => ({ default: m.HeroScene })),
);
const NeuralNetScene = lazy(() =>
  import("@/components/scenes/NeuralNetScene").then((m) => ({
    default: m.NeuralNetScene,
  })),
);
const AchievementsScene = lazy(() =>
  import("@/components/scenes/AchievementsScene").then((m) => ({
    default: m.AchievementsScene,
  })),
);
const CoreScene = lazy(() =>
  import("@/components/scenes/CoreScene").then((m) => ({ default: m.CoreScene })),
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shivam Gupta — AI/ML & Computer Vision Engineer" },
      {
        name: "description",
        content:
          "Interactive 3D portfolio of Shivam Gupta — AI/ML and computer-vision engineer building real-time, scalable systems.",
      },
      { property: "og:title", content: "Shivam Gupta — AI Lab Portfolio" },
      {
        property: "og:description",
        content:
          "Explore an interactive AI Lab: projects in computer vision, real-time pipelines, and scalable systems.",
      },
    ],
  }),
  component: Portfolio,
});

function SceneFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="font-mono text-xs text-muted-foreground animate-pulse-glow">
        booting scene…
      </div>
    </div>
  );
}

function Portfolio() {
  return (
    <main className="relative min-h-screen text-foreground">
      <TopNav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Core />
      <Footer />
    </main>
  );
}

/* ───────── Nav ───────── */
function TopNav() {
  const links = [
    { id: "about", label: "01 · about" },
    { id: "skills", label: "02 · skills" },
    { id: "projects", label: "03 · projects" },
    { id: "achievements", label: "04 · awards" },
    { id: "core", label: "05 · core" },
  ];
  return (
    <header className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-6 py-4 md:px-10">
      <a href="#top" className="flex items-center gap-2 font-mono text-sm">
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-neon-cyan glow-cyan animate-pulse-glow" />
        <span className="text-neon-cyan">shivam</span>
        <span className="text-muted-foreground">.lab</span>
      </a>
      <nav className="hidden gap-6 font-mono text-xs uppercase tracking-wider text-muted-foreground md:flex">
        {links.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className="transition hover:text-neon-cyan hover:text-glow-cyan"
          >
            {l.label}
          </a>
        ))}
      </nav>
      <a
        href={profile.resume}
        download
        className="group hidden items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 font-mono text-xs uppercase tracking-wider backdrop-blur transition hover:border-neon-cyan hover:text-neon-cyan md:inline-flex"
      >
        <Download className="h-3.5 w-3.5" />
        resume
      </a>
    </header>
  );
}

/* ───────── Hero ───────── */
function Hero() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setTime(
        d.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "Asia/Kolkata",
        }),
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -80]);

  return (
    <section
      id="top"
      className="relative isolate flex min-h-screen items-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--background)_85%)]" />

      <motion.div
        style={{ y }}
        className="mx-auto grid w-full max-w-6xl gap-10 px-6 pt-28 md:grid-cols-[1.2fr_1fr] md:items-center md:px-10"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-neon-lime animate-pulse-glow" />
            online · ai control room
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl"
          >
            <span className="block text-foreground">{profile.name}</span>
            <span className="block text-neon-gradient text-glow-violet">
              {profile.role}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            Building real-time computer-vision systems and scalable AI products.
            Welcome to my lab — explore a few experiments below.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-neon-gradient px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 glow-cyan"
            >
              Enter the lab
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-3 text-sm backdrop-blur transition hover:border-neon-cyan hover:text-neon-cyan"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-3 text-sm backdrop-blur transition hover:border-neon-violet hover:text-neon-violet"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </motion.div>
        </div>

        {/* Floating HUD panels */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative grid gap-3 font-mono text-xs"
        >
          <HudCard
            label="location"
            value={profile.location}
            icon={<MapPin className="h-3.5 w-3.5" />}
            color="cyan"
          />
          <HudCard
            label="local time · IST"
            value={time || "—"}
            icon={<Activity className="h-3.5 w-3.5" />}
            color="violet"
            mono
          />
          <HudCard
            label="status"
            value="open to AI/ML roles"
            icon={<Sparkles className="h-3.5 w-3.5" />}
            color="lime"
          />
        </motion.div>
      </motion.div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
      >
        scroll
        <ChevronDown className="h-4 w-4 animate-bounce text-neon-cyan" />
      </a>
    </section>
  );
}

function HudCard({
  label,
  value,
  icon,
  color,
  mono,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: "cyan" | "violet" | "lime";
  mono?: boolean;
}) {
  const ring =
    color === "cyan"
      ? "border-[color:var(--neon-cyan)]/30 hover:border-[color:var(--neon-cyan)]/60"
      : color === "violet"
        ? "border-[color:var(--neon-violet)]/30 hover:border-[color:var(--neon-violet)]/60"
        : "border-[color:var(--neon-lime)]/30 hover:border-[color:var(--neon-lime)]/60";
  const dot =
    color === "cyan" ? "bg-neon-cyan" : color === "violet" ? "bg-neon-violet" : "bg-neon-lime";
  return (
    <div className={`panel scan-line relative overflow-hidden px-4 py-3 ${ring} transition`}>
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${dot} animate-pulse-glow`} />
          {label}
        </span>
        {icon}
      </div>
      <div className={`mt-1.5 text-sm text-foreground ${mono ? "font-mono" : ""}`}>
        {value}
      </div>
    </div>
  );
}

/* ───────── Section heading ───────── */
function SectionHeader({
  index,
  title,
  kicker,
}: {
  index: string;
  title: string;
  kicker: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-2">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">
        {index} // {kicker}
      </span>
      <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
    </div>
  );
}

/* ───────── About ───────── */
function About() {
  const lines = [
    { p: "shivam@ailab", c: "~/about", cmd: "cat profile.json" },
  ];
  return (
    <section id="about" className="relative px-6 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="01"
          kicker="developer console"
          title="Booting the operator profile."
        />

        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="panel panel-neon scan-line relative overflow-hidden"
          >
            <div className="flex items-center gap-2 border-b border-border/60 px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--neon-lime)]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-neon-cyan/70" />
              <span className="ml-3">~/shivam/profile — bash</span>
            </div>
            <div className="space-y-2 px-5 py-5 font-mono text-[13px] leading-relaxed">
              {lines.map((l, i) => (
                <div key={i}>
                  <span className="text-neon-lime">{l.p}</span>
                  <span className="text-muted-foreground">:</span>
                  <span className="text-neon-cyan">{l.c}</span>
                  <span className="text-muted-foreground">$ </span>
                  <span className="text-foreground">{l.cmd}</span>
                </div>
              ))}
              <pre className="mt-2 whitespace-pre-wrap text-foreground/90">
{`{
  "name":      "${profile.name}",
  "role":      "${profile.role}",
  "location":  "${profile.location}",
  "focus":     ["computer vision", "real-time AI", "scalable systems"],
  "education": {
    "degree": "${profile.education.degree}",
    "school": "${profile.education.school}",
    "period": "${profile.education.period}"
  }
}`}
              </pre>
              <div className="pt-2">
                <span className="text-neon-cyan">›</span>{" "}
                <span className="text-foreground">{profile.objective}</span>
                <span className="ml-1 inline-block h-3 w-2 -mb-0.5 bg-neon-cyan animate-blink" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid gap-4"
          >
            <InfoTile
              icon={<Cpu className="h-4 w-4" />}
              title="Focus"
              body="Computer vision, real-time inference pipelines, and scalable product systems."
            />
            <InfoTile
              icon={<Terminal className="h-4 w-4" />}
              title="Currently"
              body="B.Tech CS (AI/ML) at Aravali College — shipping CV experiments and an ongoing healthcare platform, CareLink."
            />
            <InfoTile
              icon={<Mail className="h-4 w-4" />}
              title="Reach out"
              body={profile.email}
              href={`mailto:${profile.email}`}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoTile({
  icon,
  title,
  body,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  href?: string;
}) {
  const inner = (
    <>
      <div className="flex items-center gap-2 text-neon-cyan">
        {icon}
        <span className="font-mono text-[11px] uppercase tracking-[0.25em]">
          {title}
        </span>
      </div>
      <p className="mt-2 text-sm text-foreground/90">{body}</p>
    </>
  );
  const cls =
    "panel px-5 py-4 transition hover:border-[color:var(--neon-cyan)]/40";
  return href ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

/* ───────── Skills ───────── */
function Skills() {
  const groups = [
    { id: "lang", label: "Programming", color: "text-neon-cyan" },
    { id: "ai", label: "AI / Computer Vision", color: "text-neon-violet" },
    { id: "web", label: "Web", color: "text-neon-lime" },
    { id: "tool", label: "Tools", color: "text-[color:var(--chart-4)]" },
  ] as const;
  return (
    <section id="skills" className="relative px-6 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="02"
          kicker="neural network"
          title="Skills, wired as a network."
        />
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
          <div className="panel panel-neon relative h-[460px] overflow-hidden md:h-[520px]">
            <Suspense fallback={<SceneFallback />}>
              <NeuralNetScene />
            </Suspense>
          </div>
          <div className="grid content-start gap-4">
            {groups.map((g) => (
              <div key={g.id} className="panel px-5 py-4">
                <div
                  className={`font-mono text-[11px] uppercase tracking-[0.25em] ${g.color}`}
                >
                  {g.label}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {skillNodes
                    .filter((s) => s.group === g.id)
                    .map((s) => (
                      <span
                        key={s.label}
                        className="rounded-full border border-border bg-secondary/40 px-3 py-1 font-mono text-xs text-foreground/90"
                      >
                        {s.label}
                      </span>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Projects ───────── */
function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="03"
          kicker="simulation bay"
          title="Selected modules, currently loaded."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const accent =
    project.accent === "cyan"
      ? "var(--neon-cyan)"
      : project.accent === "violet"
        ? "var(--neon-violet)"
        : "var(--neon-lime)";
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="panel scan-line group relative overflow-hidden p-6 transition hover:-translate-y-1"
      style={{
        boxShadow: `0 30px 70px -40px ${accent}`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-20 -top-20 h-48 w-48 rounded-full opacity-30 blur-3xl transition group-hover:opacity-60"
        style={{ background: accent }}
      />
      <div className="flex items-center justify-between">
        <span
          className="font-mono text-[11px] uppercase tracking-[0.25em]"
          style={{ color: accent }}
        >
          module.0{index + 1}
        </span>
        <Rocket className="h-4 w-4 text-muted-foreground" />
      </div>
      <h3 className="mt-3 text-2xl font-bold tracking-tight">{project.name}</h3>
      <div className="font-mono text-xs text-muted-foreground">{project.tag}</div>
      <p className="mt-3 text-sm leading-relaxed text-foreground/85">
        {project.summary}
      </p>
      <ul className="mt-4 space-y-1.5 text-sm">
        {project.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2 text-foreground/85">
            <span
              className="mt-2 inline-block h-1 w-1 flex-none rounded-full"
              style={{ background: accent }}
            />
            {b}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded border border-border bg-secondary/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
          >
            {s}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

/* ───────── Achievements ───────── */
function Achievements() {
  return (
    <section id="achievements" className="relative px-6 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="04"
          kicker="hall of recognition"
          title="Trophies in the trophy case."
        />
        <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
          <div className="panel panel-neon relative h-[360px] overflow-hidden">
            <Suspense fallback={<SceneFallback />}>
              <AchievementsScene />
            </Suspense>
          </div>
          <div className="grid content-start gap-3">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="panel flex items-center gap-4 px-5 py-4"
              >
                <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg border border-border bg-secondary/40 text-neon-cyan">
                  <Trophy className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {a.title}
                  </div>
                  <div className="font-mono text-xs text-muted-foreground">
                    {a.detail}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Core / Interests ───────── */
function Core() {
  return (
    <section id="core" className="relative px-6 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="05"
          kicker="ai core"
          title="The core, and what orbits it."
        />
        <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
          <div className="panel panel-neon relative h-[420px] overflow-hidden">
            <Suspense fallback={<SceneFallback />}>
              <CoreScene />
            </Suspense>
          </div>
          <div className="grid content-start gap-6">
            <div className="panel px-5 py-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-neon-cyan">
                Strengths
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {strengths.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-[color:var(--neon-cyan)]/30 bg-secondary/40 px-3 py-1 text-xs"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="panel px-5 py-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-neon-violet">
                Interests
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {interests.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-[color:var(--neon-violet)]/30 bg-secondary/40 px-3 py-1 text-xs"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <a
              href={profile.resume}
              download
              className="panel group flex items-center justify-between px-5 py-5 transition hover:border-[color:var(--neon-lime)]/50"
            >
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-neon-lime">
                  Resume
                </div>
                <div className="mt-1 text-sm">
                  Download the printable version (PDF)
                </div>
              </div>
              <Download className="h-5 w-5 text-neon-lime transition group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Footer ───────── */
function Footer() {
  return (
    <footer className="border-t border-border/60 px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name} · built in the lab
        </div>
        <div className="flex items-center gap-3 font-mono text-xs">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-muted-foreground transition hover:text-neon-cyan"
          >
            <Github className="h-3.5 w-3.5" /> github
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-muted-foreground transition hover:text-neon-violet"
          >
            <Linkedin className="h-3.5 w-3.5" /> linkedin
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 text-muted-foreground transition hover:text-neon-lime"
          >
            <Mail className="h-3.5 w-3.5" /> email
          </a>
        </div>
      </div>
    </footer>
  );
}

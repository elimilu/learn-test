// Presentation for the Replit-style shell: home sidebar and guided home. Navigation is handled by the caller.
import type { ReactNode } from "react";
import * as Icons from "lucide-react";
import { learnDisplayTitle } from "./learn-content";
import { coursePillars, lessonUrl, type CourseModule } from "./course-structure";
import "./replit-shell.css";

const course = () => coursePillars.find((pillar) => pillar.id === "discover")!;
const moduleState = (module: CourseModule, completed: string[]) => {
  const done = module.lessons.filter((lesson) => completed.includes(lessonUrl(module, lesson))).length;
  return done === 0 ? "todo" : done === module.lessons.length ? "done" : "started";
};

export function ShellBrand() {
  return <span className="rs-brand"><img src="/brand-assets/logos/replit-symbol.svg" alt="" />Learn</span>;
}

export function HomeSidebar({ completed, onOpenModule }: { completed: string[]; onOpenModule: (module: CourseModule) => void }) {
  return (
    <nav className="rs-sidebar" aria-label="Learn">
      <ShellBrand />
      <button className="rs-nav active" aria-current="page" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><Icons.House size={16} />Home</button>
      <button className="rs-nav" onClick={() => document.getElementById("all-courses")?.scrollIntoView({ behavior: "smooth" })}><Icons.GraduationCap size={16} />All courses</button>
      <p>{course().title}</p>
      {course().modules.map((module) => {
        const state = moduleState(module, completed);
        const Icon = state === "done" ? Icons.CircleCheck : state === "started" ? Icons.CircleDot : Icons.Circle;
        return <button className="rs-nav" key={module.title} onClick={() => onOpenModule(module)}><Icon size={15} />{learnDisplayTitle(module.title)}</button>;
      })}
    </nav>
  );
}

export function GuidedHome({ name, resume, completed, onStart, onOpenModule, chat }: {
  name?: string;
  resume?: { lessonTitle: string; moduleTitle: string; done: number; total: number; onClick: () => void };
  completed: string[];
  onStart: () => void;
  onOpenModule: (module: CourseModule) => void;
  chat?: ReactNode;
}) {
  const { modules, title } = course();
  const first = modules[0].lessons[0];
  const total = modules.reduce((count, module) => count + module.lessons.length, 0);
  const current = modules.findIndex((module) => moduleState(module, completed) !== "done");
  return (
    <section className="rs-home" aria-labelledby="rs-home-title">
      <span className="rs-pill">{title}</span>
      <h1 id="rs-home-title">{resume ? `Welcome back${name ? `, ${name}` : ""}.` : "What do you want to learn today?"}</h1>
      <p className="rs-sub">{resume ? "Here’s your next lesson." : "New here? Start at the beginning. We’ll guide you one step at a time."}</p>
      <div className="rs-next">
        <div>
          <small>{resume ? "Next up" : "Start here · Lesson 1"}</small>
          <h2>{resume ? resume.lessonTitle : learnDisplayTitle(first.title)}</h2>
          <p>{resume ? `${learnDisplayTitle(resume.moduleTitle)} · ${resume.done} of ${resume.total} lessons completed` : "See what you can do with Replit, then try it yourself."}</p>
        </div>
        <button type="button" onClick={resume ? resume.onClick : onStart}>{resume ? "Continue" : "Start learning"} <Icons.ArrowRight size={16} /></button>
      </div>
      <div className="rs-path-title"><strong>Your path</strong><span>{total} lessons</span></div>
      <ol className="rs-path">
        {modules.map((module, index) => {
          const state = moduleState(module, completed);
          return (
            <li key={module.title} className={`${state === "done" ? "done" : ""} ${index === current ? "current" : ""}`}>
              <button type="button" onClick={() => onOpenModule(module)}>
                <span className="rs-step">{state === "done" ? <Icons.Check size={14} /> : index + 1}</span>
                <span><strong>{learnDisplayTitle(module.title)}</strong><small>{module.description}</small></span>
              </button>
            </li>
          );
        })}
      </ol>
      {chat && <div className="rs-home-chat">{chat}</div>}
    </section>
  );
}

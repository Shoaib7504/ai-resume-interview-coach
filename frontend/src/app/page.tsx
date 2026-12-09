"use client";

import Link from "next/link";
import Logo from "./components/ui/Logo";
import ScoreRing from "./components/ui/ScoreRing";
import { CalendarCheck, FolderSearch, Gauge, Map, MessagesSquare, TrendingUp, Upload } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const HeroParticles = dynamic(() => import("./components/HeroParticles"), { ssr: false });
export default function HomePage() {

 useEffect(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        }
      );
    });
  });
  ScrollTrigger.refresh();
  return () => ctx.revert();
}, []);
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pb-10 pt-5 sm:px-6">
      <header className="flex items-center justify-between rounded-full border border-line bg-white/80 py-2.5 pl-5 pr-2.5 backdrop-blur">
        <span className="flex items-center gap-2.5">
          <Logo size={30} />
          <span className="text-base font-bold tracking-tight text-ink">ResumeCoach</span>
        </span>
        <span className="flex items-center gap-2">
          <Link href="/login" className="rounded-full px-4 py-2 text-sm font-semibold text-ink hover:bg-[#F6EFE6]">
            Log in
          </Link>
          <Link href="/register" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white hover:opacity-90">
            Get started
          </Link>
        </span>
      </header>

      <section className="relative mt-8 grid items-center gap-8 overflow-hidden rounded-[28px] border border-line bg-cream p-7 sm:p-10 lg:grid-cols-2">
        <HeroParticles />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-warm-gray">
            <Logo size={14} /> AI-powered resume analysis
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            Your resume, honestly reviewed. Your next skill, clearly mapped.
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-warm-gray">
            Upload your resume and get a direct AI review — a real score, the skills
            you&apos;re missing, a step-by-step roadmap, and interview questions built
            from your own projects. No generic praise.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/register" className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:opacity-90">
              Analyze my resume
            </Link>
            <a href="#how" className="rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-ink hover:bg-[#F6EFE6]">
              See how it works
            </a>
          </div>
        </div>

        <div className="relative z-10 rounded-3xl border border-line bg-white p-6">
          <div className="flex items-center gap-6">
            <ScoreRing score={78} />
            <div>
              <p className="text-sm font-bold text-ink">Strong foundation</p>
              <p className="mt-1 text-sm leading-relaxed text-warm-gray">
                Great project evidence. Two missing skills are holding the score back.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-warm-gray">Matched</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {["React", "JavaScript", "Express", "HTML", "CSS"].map((s) => (
                <span key={s} className="rounded-full bg-[#F6EFE6] px-3 py-1 text-xs font-semibold text-ink">{s}</span>
              ))}
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-warm-gray">Missing for your target role</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {["TypeScript", "PostgreSQL", "Testing"].map((s) => (
                <span key={s} className="rounded-full border border-dashed border-[#E3D5C2] px-3 py-1 text-xs font-semibold text-warm-gray">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="mt-8 rounded-[28px] border border-line bg-cream p-7 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-warm-gray">How it works</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink">
          Three steps between you and the job
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div data-reveal className="rounded-3xl border border-line bg-white p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F6EFE6] text-ink">
              <Upload size={20} />
            </span>
            <p className="mt-4 text-xs font-bold text-warm-gray">01 — ANALYZE</p>
            <h3 className="mt-1 text-lg font-bold text-ink">Upload your resume</h3>
            <p className="mt-2 text-sm leading-relaxed text-warm-gray">
              PDF or DOCX. The AI reads your skills, projects and experience —
              only what&apos;s actually there. Nothing invented, ever.
            </p>
          </div>

          <div data-reveal className="rounded-3xl border border-line bg-white p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F6EFE6] text-ink">
              <Gauge size={20} />
            </span>
            <p className="mt-4 text-xs font-bold text-warm-gray">02 — SCORE</p>
            <h3 className="mt-1 text-lg font-bold text-ink">Get the honest verdict</h3>
            <p className="mt-2 text-sm leading-relaxed text-warm-gray">
              An overall and ATS score with the reasoning shown — your strengths
              with evidence, and every gap named with why it matters.
            </p>
          </div>

          <div data-reveal className="rounded-3xl border border-line bg-white p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F6EFE6] text-ink">
              <MessagesSquare size={20} />
            </span>
            <p className="mt-4 text-xs font-bold text-warm-gray">03 — PRACTICE</p>
            <h3 className="mt-1 text-lg font-bold text-ink">Close the gap</h3>
            <p className="mt-2 text-sm leading-relaxed text-warm-gray">
              A phased roadmap for the missing skills, then interview questions
              generated from your own resume — practice, get feedback, improve.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Map, title: "Skill-gap roadmap", text: "Fundamentals to advanced, in phases, with exercises for every item." },
            { icon: FolderSearch, title: "Project deep-dives", text: "Questions that probe the projects on your resume — like a real interviewer." },
            { icon: CalendarCheck, title: "Daily plan", text: "Small daily and weekly tasks derived from your roadmap. No overwhelm." },
            { icon: TrendingUp, title: "Progress tracking", text: "Watch your score climb as you complete skills and re-analyze." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} data-reveal className="rounded-3xl border border-line bg-white p-5">
              <Icon size={20} className="text-peach" />
              <h3 className="mt-3 text-[15px] font-bold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-warm-gray">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section data-reveal className="mt-8 rounded-[28px] bg-ink p-8 text-center sm:p-12">
        <span className="flex justify-center"><Logo size={40} /></span>
        <h2 className="mx-auto mt-4 max-w-lg text-3xl font-extrabold tracking-tight text-white">
          Ready to see your real score?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/70">
          It takes under a minute. Upload, score, and leave with a plan — not just a number.
        </p>
        <Link
          href="/register"
          className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink hover:bg-[#F6EFE6]"
        >
          Get started free
        </Link>
      </section>

      <footer className="mt-8 flex flex-col items-center justify-between gap-3 px-2 text-sm text-warm-gray sm:flex-row">
        <span className="flex items-center gap-2">
          <Logo size={20} />
          <span className="font-semibold text-ink">ResumeCoach</span>
        </span>
        <span>Built for honest feedback and real improvement.</span>
      </footer>
    </div>
  );
}
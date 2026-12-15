"use client";

import Link from "next/link";
import {
  ArrowRight,
  FolderGit2,
  MessageSquareCode,
  Sparkles,
} from "lucide-react";

import { DevPilotIcon } from "@/components/icons/devpilot-icon";
import { BrandMark } from "@/components/layout/app-shell";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { buttonVariants } from "@/components/ui/button";

import { cn } from "@/lib/utils";
import { getGithubLoginUrl } from "@/lib/api";

const features = [
  {
    step: "01",
    title: "Connect GitHub",
    body: "OAuth with repo scope for public and private repositories.",
    icon: FolderGit2,
  },
  {
    step: "02",
    title: "Index with RAG",
    body: "Chunk and embed your code into Postgres + pgvector.",
    icon: Sparkles,
  },
  {
    step: "03",
    title: "Ask anything",
    body: "Get grounded answers with clickable source citations.",
    icon: MessageSquareCode,
  },
];

export default function HomePage() {
  return (
    <div className="relative flex min-h-svh w-full flex-col overflow-x-hidden bg-slate-50 text-slate-900 transition-colors dark:bg-[#0b1026] dark:text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(59,130,246,0.22),rgba(99,102,241,0.12)_50%,transparent_80%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(59,130,246,0.35),rgba(67,56,202,0.18)_50%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-500/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-500/15"
      />

      <header className="relative z-10 mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
        <BrandMark />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-sm text-slate-600 md:flex dark:text-slate-300"
        >
          <a
            href="#features"
            className="transition-colors hover:text-slate-950 dark:hover:text-white"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="transition-colors hover:text-slate-950 dark:hover:text-white"
          >
            How it works
          </a>
          <a
            href="#docs"
            className="transition-colors hover:text-slate-950 dark:hover:text-white"
          >
            Docs
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <ModeToggle />
          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "text-slate-800 hover:bg-slate-200/70 hover:text-slate-950 dark:text-slate-100 dark:hover:bg-white/10 dark:hover:text-white",
            )}
          >
            Sign in
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-16 px-4 py-14 md:py-20">
        <section className="mx-auto max-w-2xl space-y-5 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-slate-200/90 bg-white/80 shadow-lg shadow-blue-950/5 backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:shadow-blue-950/40">
            <DevPilotIcon className="size-11 rounded-xl" />
          </div>

          <div className="space-y-3">
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
              DevPilot
            </h1>
            <p className="text-base text-slate-600 text-balance sm:text-lg dark:text-slate-200/85">
              Connect GitHub, index any repository, and chat with your codebase
              using retrieval-augmented answers and citations.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={getGithubLoginUrl()}
              className={cn(
                buttonVariants({ size: "lg" }),
                "inline-flex items-center gap-2 rounded-lg bg-slate-900 font-medium text-white shadow-sm hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100",
              )}
            >
              <FolderGit2 className="size-4" />
              Continue with GitHub
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#how-it-works"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-lg border-slate-300/90 bg-white/75 text-slate-900 backdrop-blur hover:bg-white dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:hover:text-white",
              )}
            >
              See how it works
            </a>
          </div>
        </section>

        <section id="features" className="grid gap-4 md:grid-cols-3">
          {features.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/90 bg-white/75 p-5 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-white/90 dark:border-white/15 dark:bg-white/[0.06] dark:hover:border-sky-300/35 dark:hover:bg-white/[0.09]"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-100/90 dark:border-white/10 dark:bg-white/10">
                  <item.icon className="size-5 text-slate-800 dark:text-slate-100" />
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-300/75">
                  {item.step}
                </span>
              </div>
              <h2 className="font-medium text-slate-950 dark:text-white">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-200/75">
                {item.body}
              </p>
            </div>
          ))}
        </section>

        <section
          id="how-it-works"
          className="grid gap-6 rounded-2xl border border-slate-200/90 bg-white/70 p-6 backdrop-blur-md md:grid-cols-2 dark:border-white/15 dark:bg-white/[0.05]"
        >
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
              How it works
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300/80">
              Authorize GitHub, select a repository, and let DevPilot chunk and
              index source files into PostgreSQL with pgvector so every answer
              points back to relevant files.
            </p>
          </div>
          <div id="docs" className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
              Stack & Docs
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300/80">
              Built with Next.js on the frontend and Spring Boot + PostgreSQL
              (pgvector) on port 8080. Sign in to start indexing and querying
              repositories.
            </p>
          </div>
        </section>
      </main>

      <footer className="relative z-10 mx-auto w-full max-w-5xl px-4 py-6 text-center">
        <p className="text-xs text-slate-600 dark:text-slate-300/75">
          Built by Pranay Khojare
        </p>
      </footer>
    </div>
  );
}

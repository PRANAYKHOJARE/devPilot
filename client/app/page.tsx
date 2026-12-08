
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
    title: "Connect GitHub",
    body: "OAuth with repo scope for public and private repositories.",
    icon: FolderGit2,
  },
  {
    title: "Index with RAG",
    body: "Chunk and embed your code into Postgres + pgvector.",
    icon: Sparkles,
  },
  {
    title: "Ask anything",
    body: "Get grounded answers with clickable source citations.",
    icon: MessageSquareCode,
  },
];

export default function HomePage() {
  return (
    <div className="relative flex min-h-svh flex-col overflow-x-hidden lg:h-dvh lg:min-h-0 lg:overflow-hidden">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(from_var(--primary)_l_c_h/0.12),transparent_55%)]" />

      {/* Navbar */}
      <header className="relative z-10 mx-auto flex h-14 w-full max-w-5xl shrink-0 items-center justify-between px-4">
        <BrandMark />

        <div className="flex items-center gap-2">
          <ModeToggle />

          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" })
            )}
          >
            Sign in
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 px-4 py-8 sm:gap-10 sm:py-10 lg:min-h-0 lg:gap-8 lg:py-4">

        {/* Hero Section */}
        <section className="mx-auto w-full max-w-2xl space-y-4 text-center sm:space-y-5">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl shadow-sm sm:size-14">
            <DevPilotIcon className="size-12 rounded-2xl sm:size-14" />
          </div>

          <div className="space-y-2">
            <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              DevPilot
            </h1>

            <p className="text-base text-muted-foreground text-balance sm:text-lg">
              Connect GitHub, index any repository, and chat with your codebase
              using retrieval-augmented answers and citations.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={getGithubLoginUrl()}
              className={cn(
                buttonVariants({ size: "lg" }),
                "inline-flex items-center gap-1.5"
              )}
            >
              <FolderGit2 className="size-4" />
              Continue with GitHub
              <ArrowRight className="size-4" />
            </a>

            <Link
              href="/login"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" })
              )}
            >
              See how it works
            </Link>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="grid shrink-0 gap-3 sm:grid-cols-3 sm:gap-4">
          {features.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border bg-card/80 p-4 shadow-xs backdrop-blur sm:p-5"
            >
              <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-muted">
                <item.icon className="size-5 text-foreground" />
              </div>

              <h2 className="font-medium">
                {item.title}
              </h2>

              <p className="mt-1.5 text-sm text-muted-foreground">
                {item.body}
              </p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

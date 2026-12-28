import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GitBranch } from "lucide-react";
import type { Project } from "@/lib/types";
import { StatusBadge } from "./status-badge";

export function ProjectVisual({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  if (project.cover_image_url) {
    return (
      <div className={`relative overflow-hidden bg-surface-2 ${className}`}>
        <Image
          src={project.cover_image_url}
          alt={`${project.title} preview`}
          fill
          sizes="(min-width: 1024px) 600px, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-surface-2 ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 grid-lines opacity-50" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,var(--accent-soft),transparent_65%)]" />
      <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
          <span>Case study</span>
          <span className="text-accent">
            {String(project.sort_order).padStart(2, "0")}
          </span>
        </div>
        <span className="font-display text-[clamp(1.8rem,4.5vw,3.2rem)] italic leading-none tracking-[-0.02em] text-ink/85">
          {project.title}
        </span>
      </div>
    </div>
  );
}

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index?: number;
}) {
  const displayIndex = String(
    index !== undefined ? index + 1 : project.sort_order
  ).padStart(2, "0");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex cursor-pointer flex-col gap-5 py-8 transition-colors duration-200 sm:py-10 md:grid md:grid-cols-[48px_1fr_auto] md:items-start md:gap-8"
    >
      <span className="pt-1 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {displayIndex}
      </span>

      <div>
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          {project.live_url ? (
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
              {project.live_url.replace(/^https?:\/\//, "")}
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 font-display text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-accent sm:text-[2.6rem]">
          {project.title}
        </h3>
        <p className="mt-2.5 max-w-2xl text-[14.5px] leading-relaxed text-muted sm:text-[15px]">
          {project.tagline}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          {(project.tech_stack ?? []).slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-line bg-surface/60 px-2.5 py-0.5 font-mono text-[10.5px] text-muted"
            >
              {tech}
            </span>
          ))}
          {(project.tech_stack?.length ?? 0) > 5 ? (
            <span className="font-mono text-[10.5px] text-muted">
              +{(project.tech_stack?.length ?? 0) - 5}
            </span>
          ) : null}
          {project.repo_url ? (
            <span
              className="ml-1 inline-flex items-center gap-1 font-mono text-[10.5px] text-muted"
              title="Source available"
            >
              <GitBranch className="h-3 w-3" strokeWidth={1.8} />
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex items-center gap-3 md:pt-1">
        {project.cover_image_url ? (
          <div className="relative hidden h-24 w-40 overflow-hidden rounded-md border border-line bg-surface-2 lg:block">
            <Image
              src={project.cover_image_url}
              alt=""
              fill
              sizes="160px"
              className="object-cover"
            />
          </div>
        ) : null}
        <span className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
          <ArrowUpRight className="h-5 w-5" strokeWidth={1.6} />
        </span>
      </div>
    </Link>
  );
}

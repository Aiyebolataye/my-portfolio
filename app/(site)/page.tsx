import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bug,
  Code2,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { ExperienceList } from "@/components/experience-list";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ViewTracker } from "@/components/view-tracker";
import { getExperience, getProfile, getProjects, getSkills } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [profile, projects, experience, skills] = await Promise.all([
    getProfile(),
    getProjects(),
    getExperience(),
    getSkills(),
  ]);

  const skillGroups = skills.reduce<Record<string, string[]>>(
    (groups, skill) => {
      const category = skill.category || "Other";
      groups[category] = groups[category] ?? [];
      groups[category].push(skill.name);
      return groups;
    },
    {}
  );

  const resumeUrl = profile.resume_url || "/Aiyebola_Taye_CV.docx";
  const nameTokens = profile.full_name.trim().split(/\s+/);
  const firstName = nameTokens[0] ?? profile.full_name;
  const restOfName = nameTokens.slice(1).join(" ");

  return (
    <>
      <ViewTracker path="/" />

      <section className="relative overflow-hidden border-b border-line pt-28 sm:pt-36">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,var(--accent-soft),transparent_70%)] opacity-80" />
        <div className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
            {profile.availability ? (
              <span className="flex items-start gap-2.5 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-muted sm:items-center">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 sm:mt-0" />
                <span>{profile.availability}</span>
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted sm:border-l sm:border-line sm:pl-5">
              <MapPin className="h-3 w-3 text-accent" strokeWidth={1.8} />
              {profile.location}
            </span>
          </div>

          <h1 className="mt-10 font-display text-[clamp(3.5rem,11vw,8.2rem)] font-normal leading-[0.94] tracking-[-0.035em] text-ink">
            {firstName}
            {restOfName ? (
              <>
                {" "}
                <span className="italic">{restOfName}</span>
              </>
            ) : null}
            <span className="text-accent">.</span>
          </h1>

          <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-[1.2fr_0.8fr] md:gap-12">
            <p className="max-w-2xl font-display text-[clamp(1.45rem,2.8vw,2rem)] font-normal leading-[1.28] tracking-[-0.015em] text-ink">
              {profile.headline}
            </p>
            <p className="max-w-md text-[14.5px] leading-relaxed text-muted md:border-l md:border-line md:pl-6">
              {profile.bio?.split(". ").slice(0, 2).join(". ")}.
            </p>
          </div>

          <div className="mt-11 flex flex-wrap items-center gap-x-4 gap-y-4">
            <Link
              href="#work"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[13.5px] font-medium text-accent-ink transition-opacity duration-200 hover:opacity-90"
            >
              See selected work
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>
            {profile.email ? (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 text-[13.5px] font-medium text-ink transition-colors duration-200 hover:border-accent/50 hover:text-accent"
              >
                <Mail className="h-4 w-4" strokeWidth={1.8} />
                Email me
              </a>
            ) : null}
            {resumeUrl ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                download
                className="inline-flex cursor-pointer items-center gap-1.5 px-2 py-3.5 text-[13.5px] font-medium text-ink underline decoration-line decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-accent hover:decoration-accent"
              >
                Download CV
                <ArrowUpRight className="h-4 w-4 text-accent" strokeWidth={1.8} />
              </a>
            ) : null}
          </div>
        </div>

        <div className="relative border-t border-line bg-surface/60">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-line px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-8">
            <Stat value="B.Sc Computer Science and Information Technology" label="Education" />
            <Stat value="Veritas University" label="Institution" />
          </div>
        </div>
      </section>

      <section
        id="work"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
      >
        <Reveal>
          <SectionHeading
            index="01"
            label="Selected work"
            title="Products I have designed and built."
            description="A mix of live deployments, independent products, and systems in active development. Open any project for the full story and stack."
          />
        </Reveal>

        <ul className="mt-14 divide-y divide-line border-y border-line">
          {projects.map((project, index) => (
            <Reveal key={project.id} as="li" delay={index * 60}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </ul>

        {projects.length === 0 ? (
          <p className="mt-10 text-sm text-muted">
            Selected case studies are being prepared.
          </p>
        ) : null}
      </section>

      <section id="experience" className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="md:sticky md:top-28 md:self-start">
              <SectionHeading
                index="02"
                label="Experience"
                title="Where I have done the work."
                description="From IT support in government offices to building a corporate learning platform and independent software products."
              />
            </Reveal>
            <Reveal delay={80}>
              <ExperienceList items={experience} />
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="ai-workflow"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
      >
        <Reveal>
          <SectionHeading
            index="03"
            label="AI-enabled workflow"
            title="AI helps me move faster. I stay responsible for the engineering."
            description="I use AI as a force multiplier for speed and accuracy, not as a substitute for judgment. The goal is better software, shipped sooner, with decisions I can stand behind."
          />
        </Reveal>

        <Reveal delay={40}>
          <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-3 border-y border-line py-5">
            <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              The loop
            </span>
            {["Plan", "Scaffold", "Review", "Test", "Ship"].map(
              (step, index, steps) => (
                <span key={step} className="inline-flex items-center gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
                    {step}
                  </span>
                  {index < steps.length - 1 ? (
                    <ArrowRight className="h-3.5 w-3.5 text-muted" strokeWidth={1.6} />
                  ) : null}
                </span>
              )
            )}
            <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted lg:block">
              Human review at every step
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Search,
              title: "Research and planning",
              text: "I use AI to explore approaches, compare tradeoffs, and break product problems into clear implementation steps before I commit to a direction.",
            },
            {
              icon: Code2,
              title: "Build and refactor",
              text: "I use tools like ChatGPT, Claude, and opencode to scaffold features, generate options, and refactor code faster while keeping the architecture consistent.",
            },
            {
              icon: Bug,
              title: "Debug and review",
              text: "AI helps me inspect errors, test edge cases, and spot gaps quickly. I still verify fixes, read the code, and make sure the solution actually fits the system.",
            },
            {
              icon: ShieldCheck,
              title: "Quality and ownership",
              text: "Final decisions on architecture, security, data handling, and user experience stay with me. AI improves my throughput; accountability stays human.",
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <div className="h-full border-t-2 border-ink/80 pt-5">
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-accent">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <item.icon className="h-4 w-4 text-muted" strokeWidth={1.7} />
                </div>
                <h3 className="mt-4 font-display text-2xl font-normal leading-snug tracking-[-0.015em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-14 border-l-2 border-accent bg-surface px-6 py-7 sm:px-9 sm:py-9">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">
              What this means for teams
            </p>
            <p className="mt-4 max-w-3xl font-display text-xl font-normal leading-[1.4] tracking-[-0.01em] text-ink sm:text-2xl">
              Faster delivery, clearer iteration, and fewer wasted cycles. I can
              move from idea to working product quickly, while keeping code
              review, testing, and product judgment in the loop.
            </p>
          </div>
        </Reveal>
      </section>

      <section
        id="about"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-md border border-line bg-surface-2">
              {profile.avatar_url ? (
                <Image
                  src={profile.avatar_url}
                  alt={profile.full_name}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center">
                  <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
                  <span className="relative font-display text-7xl italic text-ink/25">
                    AT
                  </span>
                  <span className="relative mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    Aiyebola Taye
                  </span>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={60}>
            <SectionHeading
              index="04"
              label="About"
              title="Engineer and product builder."
            />
            <div className="prose-editorial mt-6 max-w-xl text-[14.5px] leading-relaxed text-muted">
              {(profile?.bio ?? "")
                .split(/\n+/)
                .filter((paragraph) => paragraph.trim().length > 0)
                .map((paragraph: string, index: number) => (
                  <p
                    key={index}
                    className={index === 0 ? "text-[15.5px] text-ink/90" : undefined}
                  >
                    {paragraph}
                  </p>
                ))}
            </div>

            <div className="mt-10 space-y-6">
              {Object.entries(skillGroups as Record<string, string[]>).map(([category, names]) => (
                <div key={category}>
                  <p className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
                    <span className="h-px w-4 bg-accent" />
                    {category}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(names as string[]).map((name: string) => (
                      <span
                        key={name}
                        className="rounded-full border border-line bg-surface px-3 py-1 text-[12.5px] text-ink/85 transition-colors duration-200 hover:border-accent/40"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="border-t border-line bg-surface">
        <div className="mx-auto grid max-w-6xl scroll-mt-24 gap-12 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading
              index="05"
              label="Contact"
              title="Have a product to ship?"
              description="Tell me what you are building and where it is stuck. I reply to every serious message."
            />

            <div className="mt-8 space-y-3">
              {profile.email ? (
                <a
                  href={`mailto:${profile.email}`}
                  className="flex cursor-pointer items-center gap-3 text-sm text-muted transition-colors hover:text-ink"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-line">
                    <Mail className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                  {profile.email}
                </a>
              ) : null}
              {profile.phone ? (
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="flex cursor-pointer items-center gap-3 text-sm text-muted transition-colors hover:text-ink"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-line">
                    <Phone className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                  {profile.phone}
                </a>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-md border border-line bg-canvas p-5 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="px-4 py-7 first:pl-0 sm:px-8 sm:first:pl-0">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
        {label}
      </p>
      <p className="mt-2 font-display text-xl font-normal leading-snug tracking-[-0.01em] text-ink sm:text-2xl">
        {value}
      </p>
    </div>
  );
}

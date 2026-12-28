import { formatRange } from "@/lib/format";
import type { Experience } from "@/lib/types";

export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <ol className="space-y-0">
      {items.map((item, index) => (
        <li
          key={item.id}
          className={`grid gap-2 border-t border-line py-7 sm:grid-cols-[160px_1fr] sm:gap-8 ${
            index === items.length - 1 ? "border-b" : ""
          }`}
        >
          <div className="pt-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
              {formatRange(item.start_date, item.end_date, item.current)}
            </p>
          </div>
          <div>
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <h3 className="font-display text-2xl font-normal tracking-[-0.015em] text-ink">
                {item.role}
              </h3>
              <span className="text-[14px] text-muted">{"\u00b7"} {item.company}</span>
            </div>
            {item.location ? (
              <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                {item.location}
              </p>
            ) : null}
            {item.description ? (
              <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted">
                {item.description}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

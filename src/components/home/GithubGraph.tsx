import { SITE } from "@/content/site";
import type { ContributionDay } from "@/lib/github";
import { ui } from "@/content/ui";
import { LANG_TAG, type Lang } from "@/lib/i18n";

const LEVEL = ["bg-[var(--surface-2)]", "bg-[#ff6b3d]/25", "bg-[#ff6b3d]/50", "bg-[#ff6b3d]/80", "bg-[#ffb347]"];

export default function GithubGraph({ weeks, lang }: { weeks: ContributionDay[][]; lang: Lang }) {
  const t = ui[lang].github;
  // data em UTC e idioma fixo: a mesma saída no servidor e no navegador
  const formatDate = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString(LANG_TAG[lang], { timeZone: "UTC" });
  const days = weeks.flat();
  const total = days.reduce((sum, day) => sum + day.count, 0);

  return (
    <div>
      {days.length > 0 ? (
        <div role="region" aria-label={t.regionAria} tabIndex={0} className="overflow-x-auto rounded-sm pb-3">
          <div role="img" aria-label={t.total(total, formatDate(days[0].date), formatDate(days[days.length - 1].date))} className="min-w-[640px]">
            <div aria-hidden className="pv-mono mb-2 grid gap-[3px] text-[10px] text-[var(--muted)]" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
              {weeks.map((week, index) => {
                const date = week[0]?.date;
                const previousDate = weeks[index - 1]?.[0]?.date;
                const startsMonth = date && date.slice(0, 7) !== previousDate?.slice(0, 7);
                return <span key={index} className="h-4">{startsMonth ? t.months[Number(date.slice(5, 7)) - 1] : ""}</span>;
              })}
            </div>
            <div aria-hidden className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
              {weeks.map((week, wi) => (
                <div key={wi} className="grid grid-rows-7 gap-[3px]">
                  {week.map((day) => (
                    <div
                      key={day.date}
                      title={t.day(day.count, formatDate(day.date))}
                      style={{ gridRowStart: new Date(`${day.date}T00:00:00Z`).getUTCDay() + 1 }}
                      className={`aspect-square w-full rounded-[2px] ${LEVEL[day.level]}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <p className="rounded-lg border border-dashed border-[var(--line-strong)] px-5 py-8 text-sm leading-6 text-[var(--muted)]">
          {t.unavailable}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--muted)]">
        <a href={SITE.github} target="_blank" rel="noreferrer" className="pv-ul inline-flex min-h-9 items-center hover:text-[var(--ink)]">{t.profile}</a>
        {days.length > 0 && <div className="flex items-center gap-1" aria-hidden>
          <span className="mr-1">{t.less}</span>
          {LEVEL.map((c) => <i key={c} className={`h-2.5 w-2.5 rounded-[2px] ${c}`} />)}
          <span className="ml-1">{t.more}</span>
        </div>}
      </div>
    </div>
  );
}

import { SITE } from "@/content/site";
import type { ContributionDay } from "@/lib/github";

const LEVEL = ["bg-[var(--surface-2)]", "bg-[#ff6b3d]/25", "bg-[#ff6b3d]/50", "bg-[#ff6b3d]/80", "bg-[#ffb347]"];
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const formatDate = (date: string) => date.split("-").reverse().join("/");

export default function GithubGraph({ weeks }: { weeks: ContributionDay[][] }) {
  const days = weeks.flat();
  const total = days.reduce((sum, day) => sum + day.count, 0);

  return (
    <div>
      {days.length > 0 ? (
        <div role="region" aria-label="Calendário de contribuições; role para ver todo o período" tabIndex={0} className="overflow-x-auto rounded-sm pb-3">
          <div role="img" aria-label={`${total} contribuições entre ${formatDate(days[0].date)} e ${formatDate(days[days.length - 1].date)}`} className="min-w-[640px]">
            <div aria-hidden className="pv-mono mb-2 grid gap-[3px] text-[10px] text-[var(--muted)]" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
              {weeks.map((week, index) => {
                const date = week[0]?.date;
                const previousDate = weeks[index - 1]?.[0]?.date;
                const startsMonth = date && date.slice(0, 7) !== previousDate?.slice(0, 7);
                return <span key={index} className="h-4">{startsMonth ? MONTHS[Number(date.slice(5, 7)) - 1] : ""}</span>;
              })}
            </div>
            <div aria-hidden className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
              {weeks.map((week, wi) => (
                <div key={wi} className="grid grid-rows-7 gap-[3px]">
                  {week.map((day) => (
                    <div
                      key={day.date}
                      title={`${day.count} contribui${day.count === 1 ? "ção" : "ções"} em ${formatDate(day.date)}`}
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
          A atividade não está disponível agora. Você pode acompanhar meus projetos diretamente no GitHub.
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--muted)]">
        <a href={SITE.github} target="_blank" rel="noreferrer" className="pv-ul inline-flex min-h-9 items-center hover:text-[var(--ink)]">Ver perfil no GitHub</a>
        {days.length > 0 && <div className="flex items-center gap-1" aria-hidden>
          <span className="mr-1">Menos</span>
          {LEVEL.map((c) => <i key={c} className={`h-2.5 w-2.5 rounded-[2px] ${c}`} />)}
          <span className="ml-1">Mais</span>
        </div>}
      </div>
    </div>
  );
}

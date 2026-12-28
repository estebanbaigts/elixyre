import { Picture } from '@/components/site/Picture';
import type { CaseSlug, Locale } from '@/lib/routes';
import './visuals.css';

/** Visuel propre à chaque étude : une trace, un personnage, un point par utilisateur, quatre sources. */
export function CaseVisual({ slug, locale, priority }: { slug: CaseSlug; locale: Locale; priority?: boolean }) {
  const t = copy[locale];
  switch (slug) {
    case 'agentops':
      return <Trace t={t} />;
    case 'yumi':
      return (
        <div data-live="" data-follow="" className="visual visual-yumi">
          <div className="yumi">
            <Picture name="yumi-icone" alt={t.yumiIcon} sizes="300px" className="block" imgClassName="w-full" priority={priority} />
            <YumiEyes />
          </div>
        </div>
      );
    case 'groupe-sos':
      return <Users t={t} />;
    case 'morning':
      return <Sources t={t} />;
  }
}

/** Les yeux de l’icône, redessinés à leur place exacte : ils suivent le pointeur et clignent. */
function YumiEyes() {
  return (
    <svg viewBox="0 0 840 840" className="yumi-eyes" aria-hidden="true">
      {[331, 509].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="429" rx="68" ry="86" fill="#0a0e19" />
          <g className="yumi-eye">
            <ellipse cx={x} cy="429" rx="66" ry="84" fill="#fff" />
            <g className="yumi-pupil">
              <circle cx={x} cy="429" r="43" fill="#0a0e19" />
              <circle cx={x + 15} cy="413" r="15" fill="#fff" />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}

type Copy = (typeof copy)['fr'];

/** Exemple de trace, sur le modèle de données d’AgentOps : une exécution, ses étapes, une reprise. */
function Trace({ t }: { t: Copy }) {
  const rows = [
    { name: 'research-agent', note: t.run, from: 0, to: 100, depth: 0 },
    { name: 'web_search', note: t.failed, from: 3, to: 24, depth: 1, failed: true },
    { name: 'web_search', note: t.retry, from: 28, to: 47, depth: 1 },
    { name: 'summarize', note: t.model, from: 50, to: 97, depth: 1 },
  ];
  return (
    <div data-live="" className="visual visual-trace" role="img" aria-label={t.traceLabel}>
      <div aria-hidden="true">
        <p className="mb-5 text-[14px] text-ink-2">{t.traceCaption}</p>
        {rows.map((r) => (
          <div key={r.name + r.from} className="trace-row" data-failed={r.failed || undefined}>
            <span style={{ paddingLeft: r.depth * 16 }}>
              <b>{r.name}</b>
              <small>{r.note}</small>
            </span>
            <span className="trace-track">
              <i style={{ left: `${r.from}%`, width: `${r.to - r.from}%`, animationDelay: `${r.from * 16}ms`, animationDuration: `${(r.to - r.from) * 16}ms` }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Mille points, un par utilisateur : 50 colonnes de 20. */
function Users({ t }: { t: Copy }) {
  return (
    <div data-live="" data-follow="" className="visual visual-users" role="img" aria-label={t.usersLabel}>
      <svg viewBox="0 0 500 200" aria-hidden="true">
        <defs>
          <pattern id="utilisateurs" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="2.1" fill="#cddcf7" />
          </pattern>
        </defs>
        <rect width="500" height="200" fill="url(#utilisateurs)" opacity="0.38" />
        <rect width="500" height="200" fill="url(#utilisateurs)" className="users-light" />
      </svg>
      <p aria-hidden="true">{t.usersCaption}</p>
    </div>
  );
}

function Sources({ t }: { t: Copy }) {
  const rows = [12.5, 37.5, 62.5, 87.5];
  return (
    <div data-live="" className="visual visual-sources" role="img" aria-label={t.sourcesLabel}>
      <ul aria-hidden="true">
        {t.sources.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
        {rows.map((y) => (
          <path key={y} d={`M0 ${y}C55 ${y} 45 50 100 50`} vectorEffect="non-scaling-stroke" />
        ))}
        {rows.map((y) => (
          <path key={y} d={`M0 ${y}C55 ${y} 45 50 100 50`} vectorEffect="non-scaling-stroke" className="sources-run" />
        ))}
      </svg>
      <p aria-hidden="true">{t.commissions}</p>
    </div>
  );
}

const copy = {
  fr: {
    yumiIcon: 'L’icône de Yumi : un petit personnage en forme de dôme, avec deux grands yeux et un contour lumineux bleu et rose.',
    traceLabel: 'Exemple de trace : une exécution, une recherche web qui échoue, sa reprise réussie, puis un appel de modèle.',
    traceCaption: 'Exemple de trace',
    run: 'Exécution',
    failed: 'Outil, 1re tentative en échec',
    retry: 'Outil, 2e tentative',
    model: 'Modèle, 812 jetons lus, 240 écrits',
    usersLabel: 'Mille points, un par utilisateur.',
    usersCaption: 'Mille points, un par utilisateur',
    sourcesLabel: 'Quatre sources, Attio, Spendesk, Pivot et une plateforme interne, réunies en un calcul de commissions.',
    sources: ['Attio', 'Spendesk', 'Pivot', 'Plateforme interne'],
    commissions: 'Commissions',
  },
  en: {
    yumiIcon: 'Yumi’s icon: a small dome-shaped character with two large eyes and a glowing blue and pink outline.',
    traceLabel: 'Sample trace: one run, a web search that fails, its successful retry, then a model call.',
    traceCaption: 'Sample trace',
    run: 'Run',
    failed: 'Tool, 1st attempt failed',
    retry: 'Tool, 2nd attempt',
    model: 'Model, 812 tokens in, 240 out',
    usersLabel: 'One thousand dots, one per user.',
    usersCaption: 'One thousand dots, one per user',
    sourcesLabel: 'Four sources, Attio, Spendesk, Pivot and an internal platform, brought together to calculate commissions.',
    sources: ['Attio', 'Spendesk', 'Pivot', 'Internal platform'],
    commissions: 'Commissions',
  },
};

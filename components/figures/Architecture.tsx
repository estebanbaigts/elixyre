import { Fragment } from 'react';
import type { ArchNode, CaseStudy } from '@/content/work';
import './architecture.css';

/**
 * Schéma d’architecture en colonnes, chaque bloc relié à ceux de la colonne suivante.
 * En ligne sur grand écran, empilé sur mobile. La description complète est lue à la place du dessin.
 */
export function Architecture({ architecture }: { architecture: CaseStudy['architecture'] }) {
  const { columns, label } = architecture;
  return (
    <div className="arch" role="img" aria-label={label}>
      {columns.map((nodes, i) => (
        <Fragment key={nodes[0]!.title}>
          {i > 0 && <Links from={columns[i - 1]!.length} to={nodes.length} />}
          <div className="arch-column">
            {nodes.map((n) => (
              <Node key={n.title} node={n} />
            ))}
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function Node({ node }: { node: ArchNode }) {
  return (
    <div className="arch-cell">
      <div className="arch-node" data-gate={node.gate || undefined}>
        {node.gate && <span className="lamp" />}
        <b>{node.title}</b>
        {node.detail && <span className="arch-detail">{node.detail}</span>}
      </div>
    </div>
  );
}

function Links({ from, to }: { from: number; to: number }) {
  const center = (i: number, n: number) => ((i + 0.5) / n) * 100;
  const paths: string[] = [];
  for (let a = 0; a < from; a++) {
    for (let b = 0; b < to; b++) {
      paths.push(`M0 ${center(a, from)}C50 ${center(a, from)} 50 ${center(b, to)} 100 ${center(b, to)}`);
    }
  }
  return (
    <svg className="arch-links" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
      {paths.map((d) => (
        <path key={d} d={d} vectorEffect="non-scaling-stroke" />
      ))}
      <path className="arch-down" d="M50 0V100" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

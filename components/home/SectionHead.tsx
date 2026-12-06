type Props = {
  eyebrow: string;
  /** Première partie du titre, à l’encre. */
  title: string;
  /** Seconde partie, en grège, sur sa propre ligne. */
  muted?: string;
  lead?: string;
  id: string;
  center?: boolean;
};

/**
 * En-tête de section en deux tons. data-highlight : le titre s’éclaire mot à mot
 * au défilement (voir Choreography), sauf si le mouvement est réduit.
 */
export function SectionHead({ eyebrow, title, muted, lead, id, center }: Props) {
  return (
    <div className={center ? 'mx-auto max-w-[1040px] text-center' : 'max-w-[1040px]'}>
      <p className="eyebrow" data-reveal>
        {eyebrow}
      </p>
      <h2 id={id} className="h2" data-highlight>
        {title}
        {muted && (
          <>
            {' '}
            <span className="muted block">{muted}</span>
          </>
        )}
      </h2>
      {lead && (
        <p className={`lead mt-6 max-w-[760px] ${center ? 'mx-auto' : ''}`} data-reveal>
          {lead}
        </p>
      )}
    </div>
  );
}

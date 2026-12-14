import { useEffect, useId, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronRight, Eye, ImageOff, ScanSearch } from 'lucide-react';
import { getFilmSetForScene } from '../../services/filmSetExploration';
import type { FilmSet } from '../../services/filmSetExploration';
import './FilmSetExplorer.css';

type OpenAsset = (assetId: string, origin: HTMLButtonElement) => void;

function SetView({ set, onOpenAsset }: { set: FilmSet; onOpenAsset: OpenAsset }) {
  const [expanded, setExpanded] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [selectedId, setSelectedId] = useState<string>();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headingId = useId();
  const panelId = useId();
  const visiblePoints = set.points.filter(point => point.position);
  const offscreenPoints = set.points.filter(point => !point.position);

  useEffect(() => {
    if (expanded) {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView?.({ block: 'start' });
    }
  }, [expanded]);

  function close() {
    setExpanded(false);
    toggleRef.current?.focus();
  }

  function open(point: FilmSet['points'][number], origin: HTMLButtonElement) {
    setSelectedId(point.asset.id);
    onOpenAsset(point.asset.id, origin);
  }

  function objectButtons(points: FilmSet['points']) {
    return points.map(point => (
      <button key={point.asset.id} type="button"
        aria-label={`Ouvrir depuis le décor : ${point.asset.title}`}
        aria-pressed={selectedId === point.asset.id}
        onClick={event => open(point, event.currentTarget)}>
        {point.position ? (
          <span className="film-set-explorer__object-number" aria-hidden="true">{String(visiblePoints.indexOf(point) + 1).padStart(2, '0')}</span>
        ) : <ScanSearch size={16} aria-hidden="true" />}
        <span>{point.label}</span>
        <ChevronRight size={16} aria-hidden="true" />
      </button>
    ));
  }

  return (
    <section className="film-set-explorer" aria-labelledby={headingId} onKeyDown={event => {
      // Exploring a visual must not invoke the theatre's run/tape shortcuts.
      event.stopPropagation();
      if (event.key === 'Escape' && expanded) {
        event.preventDefault();
        close();
      }
    }}>
      <header className="film-set-explorer__header">
        <div>
          <span className="film-set-explorer__eyebrow"><Eye size={15} aria-hidden="true" /> Reconstitution visuelle</span>
          <h3 ref={headingRef} id={headingId} tabIndex={-1}>{set.title}</h3>
          <p>Explorez le lieu et retrouvez ses objets en vue individuelle.</p>
        </div>
        <button ref={toggleRef} type="button" className="film-set-explorer__toggle"
          aria-expanded={expanded} aria-controls={panelId}
          onClick={() => expanded ? close() : setExpanded(true)}>
          {expanded ? <ArrowUp size={16} aria-hidden="true" /> : <ArrowDown size={16} aria-hidden="true" />}
          {expanded ? 'Refermer le décor' : 'Explorer le décor'}
        </button>
      </header>

      <div id={panelId} hidden={!expanded}>
        {expanded && (
          <>
            <div className="film-set-explorer__visual"
              style={{ aspectRatio: `${set.background.width} / ${set.background.height}` }}>
              {unavailable ? (
                <div className="film-set-explorer__unavailable" role="status">
                  <ImageOff size={28} aria-hidden="true" />
                  <strong>Décor indisponible</strong>
                  <span>Les objets restent accessibles ci-dessous.</span>
                </div>
              ) : (
                <>
                  <img src={`${import.meta.env.BASE_URL}${set.background.src.replace(/^\/+/, '')}`}
                    width={set.background.width} height={set.background.height}
                    alt={set.imageDescription} decoding="async" onError={() => setUnavailable(true)} />
                  <div role="group" aria-label="Repères dans la reconstitution">
                    {visiblePoints.map((point, index) => (
                      <button key={point.asset.id} type="button" className="film-set-explorer__point"
                        style={{ left: `clamp(24px, ${point.position![0]}%, calc(100% - 24px))`, top: `clamp(24px, ${point.position![1]}%, calc(100% - 24px))` }}
                        aria-label={`Repère du décor : ${point.label}`}
                        title={point.label}
                        aria-pressed={selectedId === point.asset.id}
                        onClick={event => open(point, event.currentTarget)}>
                        <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
            <div className="film-set-explorer__objects">
              {visiblePoints.length > 0 && (
                <div role="group" aria-label="Objets dans le cadrage">
                  <h4>Dans le cadrage</h4>
                  <div className="film-set-explorer__object-list">{objectButtons(visiblePoints)}</div>
                </div>
              )}
              {offscreenPoints.length > 0 && (
                <div role="group" aria-label="Objets hors champ">
                  <h4>Hors champ</h4>
                  <p>Ces objets de la salle n’apparaissent pas dans cette vue.</p>
                  <div className="film-set-explorer__object-list">{objectButtons(offscreenPoints)}</div>
                </div>
              )}
            </div>
            <footer className="film-set-explorer__footer">
              <span>Les indices de l’énigme restent dans la vue de la pièce.</span>
              <button type="button" onClick={close}><ArrowUp size={16} aria-hidden="true" /> Revenir à la pièce</button>
            </footer>
          </>
        )}
      </div>
    </section>
  );
}

export function FilmSetExplorer({ testId, onOpenAsset }: { testId: string; onOpenAsset: OpenAsset }) {
  const set = getFilmSetForScene(testId);
  return set ? <SetView key={`${testId}:${set.background.id}`} set={set} onOpenAsset={onOpenAsset} /> : null;
}

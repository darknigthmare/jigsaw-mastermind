import { useEffect, useId, useRef, useState } from 'react';
import type { Ref } from 'react';
import { ArrowUp, ImageOff, Layers, Maximize2, Minimize2, ScanSearch } from 'lucide-react';
import { FILM_ASSET_GROUPS, getFilmAssetsForScene } from '../../data/filmAssets';
import './FilmAssetInspector.css';

type FilmAsset = ReturnType<typeof getFilmAssetsForScene>[number];
type AssetRole = FilmAsset['role'];
type PreviewBackground = 'checker' | 'dark' | 'light';

export interface FilmAssetInspectionRequest {
  assetId: string;
  requestId: number;
}

const previewBackgrounds: { value: PreviewBackground; label: string }[] = [
  { value: 'checker', label: 'Damier' },
  { value: 'dark', label: 'Sombre' },
  { value: 'light', label: 'Clair' },
];

const views: { role: AssetRole; label: string }[] = [
  { role: 'primary', label: 'Vue d’ensemble' },
  { role: 'part', label: 'Pièces' },
  { role: 'variant', label: 'Variantes' },
];

function assetUrl(src: string) {
  return `${import.meta.env.BASE_URL}${src.replace(/^\/+/, '')}`;
}

function AssetThumbnail({ asset }: { asset: FilmAsset }) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <span className="film-assets__thumbnail" aria-hidden="true">
      {unavailable ? <ImageOff size={20} /> : (
        <img src={assetUrl(asset.src)} alt="" width={asset.width} height={asset.height}
          loading="lazy" decoding="async" onError={() => setUnavailable(true)} />
      )}
    </span>
  );
}

function AssetPreview({ asset, background, onBackgroundChange, headingRef }: {
  asset: FilmAsset;
  background: PreviewBackground;
  onBackgroundChange: (background: PreviewBackground) => void;
  headingRef: Ref<HTMLHeadingElement>;
}) {
  const [unavailable, setUnavailable] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const previewId = useId();
  const expandButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <figure className={`film-assets__preview${expanded ? ' is-expanded' : ''}`}
      onKeyDown={event => {
        if (event.key === 'Escape' && expanded) {
          event.preventDefault();
          event.stopPropagation();
          setExpanded(false);
          expandButtonRef.current?.focus();
        }
      }}>
      <div id={previewId} className={`film-assets__image-stage film-assets__image-stage--${background}`}>
        {unavailable ? (
          <div className="film-assets__unavailable" role="status">
            <ImageOff size={38} aria-hidden="true" />
            <strong>Aperçu indisponible</strong>
            <span>{asset.title}</span>
            <p>Les autres éléments restent consultables.</p>
          </div>
        ) : (
          <img className="film-assets__image" src={assetUrl(asset.src)} alt={asset.title}
            width={asset.width} height={asset.height} loading="lazy" decoding="async"
            onError={() => setUnavailable(true)} />
        )}
        {!unavailable && (
          <button ref={expandButtonRef} type="button" className="film-assets__expand" aria-expanded={expanded}
            aria-controls={previewId} onClick={() => setExpanded(value => !value)}>
            {expanded ? <Minimize2 size={16} aria-hidden="true" /> : <Maximize2 size={16} aria-hidden="true" />}
            {expanded ? 'Réduire l’aperçu' : 'Agrandir l’aperçu'}
          </button>
        )}
      </div>
      <div className="film-assets__backgrounds" role="group" aria-label="Fond de l’aperçu">
        <span>Fond</span>
        {previewBackgrounds.map(option => (
          <button key={option.value} type="button" aria-pressed={background === option.value}
            aria-controls={previewId} onClick={() => onBackgroundChange(option.value)}>
            <span className={`film-assets__swatch film-assets__swatch--${option.value}`} aria-hidden="true" />
            {option.label}
          </button>
        ))}
      </div>
      <figcaption className="film-assets__caption" aria-live="polite" aria-atomic="true">
        <h4 ref={headingRef} tabIndex={-1}>{asset.title}</h4>
        {asset.reviewStatus === 'review-needed' && (
          <span className="film-assets__review">Fidélité visuelle à valider</span>
        )}
      </figcaption>
    </figure>
  );
}

function GroupCollection({ assets, initialAsset, background, onBackgroundChange, headingRef }: {
  assets: FilmAsset[];
  initialAsset?: FilmAsset;
  background: PreviewBackground;
  onBackgroundChange: (background: PreviewBackground) => void;
  headingRef: Ref<HTMLHeadingElement>;
}) {
  const availableViews = views.filter(view => assets.some(asset => asset.role === view.role));
  const firstAsset = assets.find(asset => asset.id === initialAsset?.id)
    ?? assets.find(asset => asset.role === availableViews[0].role)!;
  const [role, setRole] = useState(firstAsset.role);
  const [selectedId, setSelectedId] = useState(firstAsset.id);
  const activeRole = availableViews.some(view => view.role === role) ? role : availableViews[0].role;
  const visibleAssets = assets.filter(asset => asset.role === activeRole);
  const selectedAsset = visibleAssets.find(asset => asset.id === selectedId) ?? visibleAssets[0];
  const selectionId = useId();

  function chooseView(nextRole: AssetRole) {
    setRole(nextRole);
    setSelectedId(assets.find(asset => asset.role === nextRole)!.id);
  }

  return (
    <>
      {availableViews.length > 1 && (
        <div className="film-assets__views" role="group" aria-label="Type d’aperçu">
          {availableViews.map(view => (
            <button key={view.role} type="button" aria-pressed={activeRole === view.role}
              aria-label={`${view.label} (${assets.filter(asset => asset.role === view.role).length})`}
              aria-controls={selectionId} onClick={() => chooseView(view.role)}>
              {view.label}<span>{assets.filter(asset => asset.role === view.role).length}</span>
            </button>
          ))}
        </div>
      )}
      <div className="film-assets__body">
        <AssetPreview key={selectedAsset.id} asset={selectedAsset} background={background}
          onBackgroundChange={onBackgroundChange} headingRef={headingRef} />
        <div id={selectionId} className="film-assets__selection" role="group"
          aria-label={activeRole === 'part' ? 'Sélection des pièces' : activeRole === 'variant' ? 'Sélection des variantes' : 'Sélection des objets'}>
          {visibleAssets.map((asset, index) => (
            <button key={asset.id} type="button" className={`film-assets__item${asset.id === selectedAsset.id ? ' is-selected' : ''}`}
              aria-label={`Voir ${asset.title}`} aria-pressed={asset.id === selectedAsset.id}
              onClick={() => setSelectedId(asset.id)}>
              <AssetThumbnail asset={asset} />
              <span className="film-assets__item-text"><span className="film-assets__item-number">{String(index + 1).padStart(2, '0')}</span><span>{asset.title}</span></span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

function SceneCollection({ assets, initialAsset, onReturnToScene }: {
  assets: FilmAsset[];
  initialAsset?: FilmAsset;
  onReturnToScene?: () => void;
}) {
  const groupIds = [...new Set(assets.map(asset => asset.groupId))];
  const [selectedGroupId, setSelectedGroupId] = useState(initialAsset?.groupId ?? groupIds[0]);
  const [background, setBackground] = useState<PreviewBackground>('checker');
  const [groupChosenManually, setGroupChosenManually] = useState(false);
  const assetHeadingRef = useRef<HTMLHeadingElement>(null);
  const activeGroupId = groupIds.includes(selectedGroupId) ? selectedGroupId : groupIds[0];
  const selectedAssets = assets.filter(asset => asset.groupId === activeGroupId);
  const groupTitle = (id: string) => FILM_ASSET_GROUPS.find(group => group.id === id)?.title
    ?? assets.find(asset => asset.groupId === id)!.title;
  const titleId = useId();
  const groupSelectId = useId();
  const openedFromScene = Boolean(initialAsset);

  useEffect(() => {
    if (openedFromScene) {
      assetHeadingRef.current?.focus({ preventScroll: true });
      assetHeadingRef.current?.closest('figure')?.scrollIntoView?.({ block: 'start' });
    }
  }, [openedFromScene]);

  return (
    <section className="film-assets" aria-labelledby={titleId} onKeyDown={event => {
      // Browsing a visual must not invoke the theatre's tape/answer shortcuts.
      event.stopPropagation();
      if (event.key === 'Escape' && onReturnToScene) {
        event.preventDefault();
        onReturnToScene();
      }
    }}>
      <header className="film-assets__header">
        <div>
          <span className="film-assets__eyebrow"><ScanSearch size={15} aria-hidden="true" /> Objets de la scène</span>
          <h3 id={titleId}>{groupTitle(activeGroupId)}</h3>
          <p>Observez les éléments de cette scène séparément.</p>
        </div>
        {groupIds.length > 1 ? (
          <div className="film-assets__group-select">
            <label htmlFor={groupSelectId}>Collection</label>
            <select id={groupSelectId} value={activeGroupId} onChange={event => {
              setGroupChosenManually(true);
              setSelectedGroupId(event.target.value);
            }}>
              {groupIds.map(id => <option key={id} value={id}>{groupTitle(id)}</option>)}
            </select>
          </div>
        ) : (
          <span className="film-assets__count"><Layers size={16} aria-hidden="true" /> {selectedAssets.length} {selectedAssets.length === 1 ? 'élément' : 'éléments'}</span>
        )}
      </header>
      {onReturnToScene && (
        <button type="button" className="film-assets__return" onClick={onReturnToScene}>
          <ArrowUp size={16} aria-hidden="true" /> Revenir au point d’inspection
        </button>
      )}
      <GroupCollection key={activeGroupId} assets={selectedAssets} initialAsset={groupChosenManually ? undefined : initialAsset}
        background={background} onBackgroundChange={setBackground} headingRef={assetHeadingRef} />
    </section>
  );
}

/** A scene-local inspection: selecting a picture never changes the puzzle. */
export function FilmAssetInspector({ testId, inspectionRequest, onReturnToScene }: {
  testId: string;
  inspectionRequest?: FilmAssetInspectionRequest;
  onReturnToScene?: () => void;
}) {
  const assets = getFilmAssetsForScene(testId);
  if (!assets.length) return null;
  const initialAsset = assets.find(asset => asset.id === inspectionRequest?.assetId);
  // Only a valid request for this scene may reset the selection or move focus.
  const requestKey = initialAsset ? `${initialAsset.id}:${inspectionRequest!.requestId}` : 'default';

  return <SceneCollection key={`${testId}:${requestKey}`} assets={assets} initialAsset={initialAsset}
    onReturnToScene={initialAsset ? onReturnToScene : undefined} />;
}

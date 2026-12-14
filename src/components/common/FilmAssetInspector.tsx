import { useId, useState } from 'react';
import { ImageOff, Layers, Maximize2, Minimize2, ScanSearch } from 'lucide-react';
import { FILM_ASSET_GROUPS, getFilmAssetsForScene } from '../../data/filmAssets';
import './FilmAssetInspector.css';

type FilmAsset = ReturnType<typeof getFilmAssetsForScene>[number];
type AssetRole = FilmAsset['role'];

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

function AssetPreview({ asset }: { asset: FilmAsset }) {
  const [unavailable, setUnavailable] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const previewId = useId();

  return (
    <figure className={`film-assets__preview${expanded ? ' is-expanded' : ''}`}>
      <div id={previewId} className="film-assets__image-stage">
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
          <button type="button" className="film-assets__expand" aria-expanded={expanded}
            aria-controls={previewId} onClick={() => setExpanded(value => !value)}>
            {expanded ? <Minimize2 size={16} aria-hidden="true" /> : <Maximize2 size={16} aria-hidden="true" />}
            {expanded ? 'Réduire l’aperçu' : 'Agrandir l’aperçu'}
          </button>
        )}
      </div>
      <figcaption className="film-assets__caption" aria-live="polite" aria-atomic="true">
        <h4>{asset.title}</h4>
        {asset.reviewStatus === 'review-needed' && (
          <span className="film-assets__review">Fidélité visuelle à valider</span>
        )}
      </figcaption>
    </figure>
  );
}

function GroupCollection({ assets }: { assets: FilmAsset[] }) {
  const availableViews = views.filter(view => assets.some(asset => asset.role === view.role));
  const [role, setRole] = useState(availableViews[0].role);
  const [selectedId, setSelectedId] = useState(assets.find(asset => asset.role === availableViews[0].role)!.id);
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
        <AssetPreview key={selectedAsset.id} asset={selectedAsset} />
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

function SceneCollection({ assets }: { assets: FilmAsset[] }) {
  const groupIds = [...new Set(assets.map(asset => asset.groupId))];
  const [selectedGroupId, setSelectedGroupId] = useState(groupIds[0]);
  const activeGroupId = groupIds.includes(selectedGroupId) ? selectedGroupId : groupIds[0];
  const selectedAssets = assets.filter(asset => asset.groupId === activeGroupId);
  const groupTitle = (id: string) => FILM_ASSET_GROUPS.find(group => group.id === id)?.title
    ?? assets.find(asset => asset.groupId === id)!.title;
  const titleId = useId();
  const groupSelectId = useId();

  return (
    <section className="film-assets" aria-labelledby={titleId}>
      <header className="film-assets__header">
        <div>
          <span className="film-assets__eyebrow"><ScanSearch size={15} aria-hidden="true" /> Objets de la scène</span>
          <h3 id={titleId}>{groupTitle(activeGroupId)}</h3>
          <p>Observez les éléments de cette scène séparément.</p>
        </div>
        {groupIds.length > 1 ? (
          <div className="film-assets__group-select">
            <label htmlFor={groupSelectId}>Collection</label>
            <select id={groupSelectId} value={activeGroupId} onChange={event => setSelectedGroupId(event.target.value)}>
              {groupIds.map(id => <option key={id} value={id}>{groupTitle(id)}</option>)}
            </select>
          </div>
        ) : (
          <span className="film-assets__count"><Layers size={16} aria-hidden="true" /> {selectedAssets.length} {selectedAssets.length === 1 ? 'élément' : 'éléments'}</span>
        )}
      </header>
      <GroupCollection key={activeGroupId} assets={selectedAssets} />
    </section>
  );
}

/** A scene-local inspection: selecting a picture never changes the puzzle. */
export function FilmAssetInspector({ testId }: { testId: string }) {
  const assets = getFilmAssetsForScene(testId);
  if (!assets.length) return null;

  return <SceneCollection key={testId} assets={assets} />;
}

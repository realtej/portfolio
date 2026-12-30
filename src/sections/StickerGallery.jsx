import { useState } from 'react';
import { CloseIcon } from '../components/Icons';
import { STICKER_ITEMS } from '../data/stickers';

export function StickerGallery() {
  const [activeSticker, setActiveSticker] = useState(null);

  return (
    <div className="sticker-gallery" aria-label="Sticker Archive Gallery">
      <div className="sticker-gallery__header">
        <div>
          <p className="eyebrow">Visual Identity &amp; Collectibles</p>
          <h3 className="sticker-gallery__title">Sticker Archive Gallery</h3>
        </div>
        <span className="tag">{STICKER_ITEMS.length} Assets</span>
      </div>

      <div className="sticker-gallery__grid">
        {STICKER_ITEMS.map((sticker) => (
          <button
            key={sticker.id}
            type="button"
            className="sticker-card"
            onClick={() => setActiveSticker(sticker)}
            aria-label={`Inspect ${sticker.title}`}
          >
            <div className="sticker-card__frame">
              <img
                src={sticker.src}
                alt={sticker.title}
                className="sticker-card__img"
                loading="lazy"
              />
            </div>
            <div className="sticker-card__meta">
              <span className="sticker-card__title">{sticker.title}</span>
              <span className="tag">{sticker.tag}</span>
            </div>
          </button>
        ))}
      </div>

      {activeSticker && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeSticker.title}
          onClick={() => setActiveSticker(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-dialog__header">
              <div>
                <span className="eyebrow">{activeSticker.tag}</span>
                <h3 className="lightbox-dialog__title">{activeSticker.title}</h3>
              </div>
              <button
                type="button"
                className="btn btn--ghost"
                aria-label="Close sticker preview"
                onClick={() => setActiveSticker(null)}
              >
                <CloseIcon size={18} />
              </button>
            </div>
            <div className="lightbox-dialog__body">
              <img
                src={activeSticker.src}
                alt={activeSticker.title}
                className="lightbox-dialog__img"
              />
              <p className="lightbox-dialog__caption">{activeSticker.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useRef, useState } from 'react';

let topZIndex = 10;

export function DesktopWindow({
  title,
  badge,
  tilt = '',
  defaultMinimized = false,
  headerActions,
  children,
  className = '',
}) {
  const [minimized, setMinimized] = useState(defaultMinimized);
  const [maximized, setMaximized] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [zIndex, setZIndex] = useState(1);
  const [dragging, setDragging] = useState(false);

  const dragOrigin = useRef(null);

  const bringToFront = () => {
    topZIndex += 1;
    setZIndex(topZIndex);
  };

  const handlePointerDown = (event) => {
    if (event.target.closest('button') || maximized) return;
    bringToFront();
    setDragging(true);
    dragOrigin.current = {
      startX: event.clientX - offset.x,
      startY: event.clientY - offset.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragging || !dragOrigin.current) return;
    const nextX = Math.max(-140, Math.min(140, event.clientX - dragOrigin.current.startX));
    const nextY = Math.max(-80, Math.min(80, event.clientY - dragOrigin.current.startY));
    setOffset({ x: nextX, y: nextY });
  };

  const handlePointerUp = (event) => {
    if (!dragging) return;
    setDragging(false);
    dragOrigin.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const resetPosition = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <article
      className={`desktop-window ${tilt} ${minimized ? 'is-minimized' : ''} ${
        maximized ? 'is-maximized' : ''
      } ${dragging ? 'is-dragging' : ''} ${className}`}
      style={{
        zIndex,
        transform: maximized
          ? undefined
          : `translate(${offset.x}px, ${offset.y}px)${
              tilt === 'tilt-left' ? ' rotate(-0.5deg)' : tilt === 'tilt-right' ? ' rotate(0.5deg)' : ''
            }`,
      }}
      onMouseDown={bringToFront}
    >
      <div
        className="desktop-window__bar"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onDoubleClick={resetPosition}
        title="Drag to move · Double-click to reset position"
      >
        <div className="desktop-window__controls">
          <button
            type="button"
            className="win-btn win-btn--min"
            aria-label={minimized ? `Restore ${title}` : `Minimize ${title}`}
            onClick={() => setMinimized((prev) => !prev)}
            title={minimized ? 'Restore' : 'Minimize'}
          >
            _
          </button>
          <button
            type="button"
            className="win-btn win-btn--max"
            aria-label={maximized ? `Unmaximize ${title}` : `Maximize ${title}`}
            onClick={() => {
              setMaximized((prev) => !prev);
              if (minimized) setMinimized(false);
            }}
            title={maximized ? 'Restore size' : 'Expand'}
          >
            □
          </button>
        </div>

        <span className="desktop-window__title">{title}</span>

        <div className="desktop-window__right">
          {headerActions}
          {badge && <span className="tag tag--brass">{badge}</span>}
        </div>
      </div>

      <div className="desktop-window__content">
        <div className="desktop-window__inner">{children}</div>
      </div>
    </article>
  );
}

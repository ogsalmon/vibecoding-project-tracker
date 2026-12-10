import { useState } from 'react';
import { PixelIcon } from './DesktopArt.jsx';

/**
 * @typedef {Object} Anchor
 * @property {'presentation'|'demo'|'report'|'documentation'} id
 * @property {string} label
 * @property {string|null} url
 */

/** @type {Anchor[]} */
export const EMPTY_ANCHORS = [
  { id: 'presentation', label: 'Presentation', url: null },
  { id: 'demo', label: 'Demo', url: null },
  { id: 'report', label: 'Report', url: null },
  { id: 'documentation', label: 'Documentation', url: null },
];

function getWebUrl(value) {
  if (typeof value !== 'string' || !/^https?:\/\/[^/\\\s][^\\\s]*$/i.test(value)) return null;
  try {
    return new URL(value).href;
  } catch {
    return null;
  }
}

const FOCUS_RING = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-primary';

function AnchorCard({ anchor, onSave }) {
  const [error, setError] = useState(false);
  const href = getWebUrl(anchor.url);
  const errorId = `anchor-${anchor.id}-error`;

  function submit(event) {
    event.preventDefault();
    const field = event.currentTarget.elements.namedItem('url');
    const value = field.value.trim();

    if (value && !getWebUrl(value)) {
      setError(true);
      field.focus();
      return;
    }

    field.value = value;
    setError(false);
    onSave(anchor.id, value || null);
  }

  return (
    <li className="min-w-0 border border-[#52435F] bg-surface-card px-2.5 py-2">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <h3 className="flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          <PixelIcon name={anchor.id} className="size-4 shrink-0 text-brand-primary" />
          {anchor.label}
        </h3>
        <span className={`inline-flex items-center gap-1 font-mono text-xs ${href ? 'text-action-primary' : 'text-text-muted'}`}>
          <PixelIcon name={href ? 'done' : 'no-deadline'} className="size-3 shrink-0" />
          {href ? 'Linked' : 'Empty'}
        </span>
      </div>
      <form noValidate onSubmit={submit}>
        <div className="flex items-center gap-1.5">
          <input
            type="url"
            name="url"
            aria-label={`${anchor.label} URL`}
            aria-invalid={error}
            aria-describedby={error ? errorId : undefined}
            autoComplete="off"
            spellCheck={false}
            defaultValue={anchor.url ?? ''}
            placeholder="https://…"
            onChange={() => setError(false)}
            className={`min-w-0 flex-1 border bg-surface-card px-2 py-1.5 text-sm text-text-primary placeholder:text-text-muted ${error ? 'border-due-overdue' : 'border-brand-accent'} ${FOCUS_RING}`}
          />
          <button type="submit" className={`border border-brand-accent bg-surface-elevated px-2 py-1.5 font-mono text-xs text-text-primary hover:bg-[#382C46] ${FOCUS_RING}`}>
            Save
          </button>
        </div>
        {error && <p id={errorId} role="alert" className="mt-1.5 text-xs text-due-overdue">Enter a full URL starting with http:// or https://.</p>}
      </form>
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${anchor.label} (new tab)`}
          className={`mt-2 inline-flex items-center gap-1 font-mono text-xs text-brand-primary underline underline-offset-2 hover:text-action-primary ${FOCUS_RING}`}
        >
          Open link <PixelIcon name="external" className="size-3 shrink-0" />
        </a>
      )}
    </li>
  );
}

export default function AnchorBoard({ anchors, onSave }) {
  const linked = anchors.filter(({ url }) => getWebUrl(url)).length;

  return (
    <section aria-labelledby="anchor-board-title" className="border border-[#52435F] bg-surface-card px-3 pb-3 pt-2">
      <header className="mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-text-muted">
        <h2 id="anchor-board-title" className="flex items-center gap-2 font-mono text-xs font-medium">
          <PixelIcon name="anchor" className="size-3.5 text-brand-primary" />
          Deliverable Anchor Board
        </h2>
        <p role="status" className="font-mono text-xs">{linked}/{anchors.length} linked</p>
      </header>
      <ul className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-4">
        {anchors.map((anchor) => <AnchorCard key={anchor.id} anchor={anchor} onSave={onSave} />)}
      </ul>
    </section>
  );
}

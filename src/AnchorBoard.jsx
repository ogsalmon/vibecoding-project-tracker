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
    <li className="min-w-0 border border-[#547887] border-b-[#172b39] border-r-[#172b39] bg-[#0b1924] p-2.5">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <h3 className="flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          <PixelIcon name={anchor.id} className="size-4 shrink-0 text-botanical-aqua" />
          {anchor.label}
        </h3>
        <span className={`inline-flex items-center gap-1 font-mono text-xs ${href ? 'text-action-primary' : 'text-[#b5cbd6]'}`}>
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
            className={`min-w-0 flex-1 border bg-[#132630] px-2 py-1.5 text-sm text-text-primary placeholder:text-[#b5cbd6] ${error ? 'border-due-overdue' : 'border-[#638999]'} ${FOCUS_RING}`}
          />
          <button type="submit" className={`border border-[#638999] bg-[#203c50] px-2 py-1.5 font-mono text-xs text-[#dcf1f2] hover:bg-[#244753] ${FOCUS_RING}`}>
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
          className={`mt-2 inline-flex items-center gap-1 font-mono text-xs text-botanical-aqua underline underline-offset-2 hover:text-action-primary ${FOCUS_RING}`}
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
    <section aria-labelledby="anchor-board-title" className="mb-4 border-2 border-[#709aaa] border-b-[#284757] border-r-[#284757] bg-[#142b39] p-1 shadow-[5px_5px_0_#030a13]">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-1 border border-[#638999] bg-[#195153] px-3 py-1.5 text-[#b6f1e7] shadow-[inset_1px_1px_0_#78afa6]">
        <h2 id="anchor-board-title" className="flex items-center gap-2 font-mono text-sm font-semibold">
          <PixelIcon name="anchor" />
          Deliverable Anchor Board
        </h2>
        <p role="status" className="border border-[#638999] bg-[#0b1924] px-1.5 py-0.5 font-mono text-xs">{linked}/{anchors.length} linked</p>
      </header>
      <ul className="grid gap-2 p-2 sm:grid-cols-2 md:grid-cols-4">
        {anchors.map((anchor) => <AnchorCard key={anchor.id} anchor={anchor} onSave={onSave} />)}
      </ul>
    </section>
  );
}

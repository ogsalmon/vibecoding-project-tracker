import { useEffect, useRef, useState } from 'react';
import { DesktopPlant, HangingPlant, PixelIcon, PLANT_NAMES } from './DesktopArt.jsx';
import { getDeadline } from './deadline.js';

const STAGES = ['Seed', 'Sprout', 'Seedling', 'Leafing', 'Mature'];
const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-primary';
const CONTROL = `border border-brand-accent bg-surface-page px-2 py-1.5 font-mono text-xs text-text-primary hover:bg-[#382C46] ${FOCUS}`;

function Herbarium({ species, onSelect, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="herbarium-title"
      className="m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto border border-brand-accent bg-surface-card p-1 text-text-primary shadow-[5px_5px_0_#0D0B13] backdrop:bg-surface-page/80"
    >
      <header className="flex items-center justify-between gap-3 bg-surface-elevated px-4 py-2.5">
        <h3 id="herbarium-title" className="font-display text-lg font-semibold text-brand-primary">Herbarium</h3>
        <button type="button" className={CONTROL} onClick={() => dialog.current.close()}>Close</button>
      </header>
      <ul className="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 sm:p-4">
        {Object.entries(PLANT_NAMES).map(([id, name]) => (
          <li key={id} className="min-w-0">
            <button
              type="button"
              aria-pressed={species === id}
              onClick={() => onSelect(id)}
              className={`grid h-full w-full justify-items-center gap-1 border px-2 py-2.5 text-center hover:bg-surface-elevated ${FOCUS} ${species === id ? 'border-botanical-mint bg-surface-elevated' : 'border-border-frame bg-surface-page'}`}
            >
              <DesktopPlant species={id} className="size-[72px]" />
              <span className="text-sm font-medium">{name}</span>
              {species === id && <span className="flex items-center gap-1 font-mono text-xs text-botanical-highlight"><PixelIcon name="done" className="size-3.5" />Selected</span>}
            </button>
          </li>
        ))}
      </ul>
    </dialog>
  );
}

function PruningDialog({ items, onClose, onUpdate, onDelete }) {
  const dialog = useRef(null);
  const heading = useRef(null);
  const [confirmId, setConfirmId] = useState(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  function report(message) {
    setConfirmId(null);
    setNotice(message);
    heading.current.focus();
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="pruning-title"
      className="m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto border-2 border-border-frame bg-surface-card p-1 text-text-primary shadow-[5px_5px_0_#0D0B13] backdrop:bg-surface-page/80"
    >
      <div className="flex items-center justify-between gap-2 bg-[#352941] px-3 py-2 text-brand-primary">
        <h3 id="pruning-title" ref={heading} tabIndex={-1} className={`font-mono text-sm font-medium ${FOCUS}`}>Prune board</h3>
        <button type="button" className={CONTROL} onClick={() => dialog.current.close()}>Close</button>
      </div>
      <div className="grid gap-3 p-3">
        <p className="text-sm text-text-muted">Overdue tasks and tasks still in To Do after 7 days.</p>
        <p role="status" className={notice ? 'text-sm text-action-primary' : 'sr-only'}>{notice}</p>
        {items.length === 0 ? (
          <p className="border border-dashed border-brand-accent p-3 text-sm text-action-primary">No tasks need pruning.</p>
        ) : (
          <ul className="grid gap-2">
            {items.map(({ task, reasons }) => (
              <li key={task.id} className="grid min-w-0 gap-2 border border-border-frame bg-surface-page p-3">
                <h4 className="break-words text-sm font-semibold [overflow-wrap:anywhere]">{task.title}</h4>
                <p className="font-mono text-xs text-due-warning">{reasons.join(' · ')}</p>
                <form
                  className="flex flex-wrap items-end gap-2"
                  onSubmit={(event) => {
                    event.preventDefault();
                    const dueDate = event.currentTarget.elements.namedItem('dueDate').value;
                    if (!dueDate) return;
                    onUpdate(task.id, { dueDate });
                    report(`Rescheduled ${task.title} to ${dueDate}.`);
                  }}
                >
                  <label className="grid gap-1 text-xs text-text-muted">
                    New due date
                    <input type="date" name="dueDate" defaultValue={task.dueDate ?? ''} required className={CONTROL} />
                  </label>
                  <button type="submit" className={CONTROL}>Reschedule</button>
                </form>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={CONTROL} onClick={() => {
                    onUpdate(task.id, { status: 'done' });
                    report(`Marked ${task.title} done.`);
                  }}>Mark done</button>
                  {task.status !== 'review' && (
                    <button type="button" className={CONTROL} onClick={() => {
                      onUpdate(task.id, { status: 'review' });
                      report(`Moved ${task.title} to Review.`);
                    }}>Move to review</button>
                  )}
                  {confirmId !== task.id && (
                    <button type="button" className={`${CONTROL} border-due-overdue/70`} onClick={() => setConfirmId(task.id)}>Delete</button>
                  )}
                </div>
                {confirmId === task.id && (
                  <div className="flex flex-wrap items-center gap-2 border-t border-border-frame pt-2">
                    <p className="basis-full text-sm text-due-overdue">Delete this task? This action is permanent.</p>
                    <button type="button" autoFocus className={CONTROL} onClick={() => {
                      setConfirmId(null);
                      heading.current.focus();
                    }}>Keep task</button>
                    <button type="button" className={`${CONTROL} border-due-overdue/70`} onClick={() => {
                      onDelete(task.id);
                      report(`Deleted ${task.title}.`);
                    }}>Confirm delete</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}

export default function Greenhouse({ tasks, now, plant, onPlantChange, onUpdate, onDelete }) {
  const [pruning, setPruning] = useState(false);
  const [herbarium, setHerbarium] = useState(false);
  const species = Object.hasOwn(PLANT_NAMES, plant) ? plant : 'monstera';
  const done = tasks.filter((task) => task?.status === 'done').length;
  const completion = tasks.length ? done / tasks.length : 0;
  const stage = completion === 0 ? 0 : 1 + [0.25, 0.60, 1].filter((threshold) => completion >= threshold).length;
  const oldBefore = new Date(now);
  oldBefore.setHours(0, 0, 0, 0);
  oldBefore.setDate(oldBefore.getDate() - 7);
  const items = [];
  for (const task of tasks) {
    if (!task || task.status === 'done') continue;
    const deadline = getDeadline(task, now);
    const oldTodo = task.status === 'todo' && new Date(`${task.createdDate}T00:00:00`) <= oldBefore;
    const reasons = [
      deadline.state === 'overdue' ? deadline.label : null,
      oldTodo ? 'In To Do for 7+ days' : null,
    ].filter(Boolean);
    if (reasons.length) items.push({ task, reasons });
  }

  return (
    <section aria-labelledby="greenhouse-title" className="relative grid items-center gap-x-5 gap-y-4 border border-border-frame border-t-brand-accent bg-surface-card p-3 shadow-[3px_3px_0_#0D0B13] sm:grid-cols-[auto_minmax(0,1fr)] sm:p-4 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-x-6 xl:pr-56">
      <div aria-hidden="true" className="pointer-events-none absolute right-3 top-0 hidden w-48 items-start justify-end border-t-2 border-border-frame xl:flex">
        <HangingPlant species="pothos" className="size-20" />
        <HangingPlant species="scindapsus" className="-ml-4 size-[72px]" />
        <HangingPlant species="philodendron" className="-ml-3 size-16" />
      </div>
      <div className="flex min-w-0 items-center gap-4 sm:contents">
        <div className="relative flex shrink-0 items-end justify-center self-stretch border border-border-frame bg-surface-page bg-[radial-gradient(#66567536_1px,transparent_1px)] bg-[size:8px_8px] px-1 pb-1 shadow-[inset_0_0_0_2px_#191523] sm:px-2">
          <svg aria-hidden="true" viewBox="0 0 96 96" className="pointer-events-none absolute inset-0 h-full w-full text-brand-primary" shapeRendering="crispEdges">
            <path d="M7 17V7h10m62 0h10v10M7 76v10h10m62 0h10V76" fill="none" stroke="currentColor" strokeOpacity=".33" />
            <path d="M16 17h5v2h-2v2h-1v5h2v2h3v2h-7v-2h-3v-4h-1v-3h2v-3h2Z" fill="currentColor" opacity=".55" />
            <path d="M71 20h1v3h3v1h-3v3h-1v-3h-3v-1h3zm10 13h1v2h2v1h-2v2h-1v-2h-2v-1h2Z" fill="currentColor" opacity=".48" />
            <path d="M21 57h2v2h-2zm51-11h1v1h-1zm-62-6h1v1h-1z" fill="currentColor" opacity=".36" />
          </svg>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-2 border-y border-border-frame bg-surface-elevated shadow-[inset_0_1px_0_#A891CE55]" />
          <DesktopPlant key={`${species}-${stage}`} species={species} stage={stage} className="relative z-10 size-[80px] motion-safe:animate-plant-growth sm:size-28" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 id="greenhouse-title" className="text-base font-semibold leading-tight text-text-primary sm:text-lg">Flowstate Greenhouse</h2>
          <p className="mt-1.5 font-mono text-xs text-text-muted">
            <span className="text-botanical-highlight">{PLANT_NAMES[species]}</span> · {STAGES[stage]}
          </p>
          <div className="mt-2 flex max-w-sm flex-wrap items-center gap-x-3 gap-y-1">
            <progress value={done} max={tasks.length || 1} aria-label="Project completion" className="h-2 min-w-12 flex-1 appearance-none [&::-webkit-progress-bar]:border [&::-webkit-progress-bar]:border-brand-accent [&::-webkit-progress-bar]:bg-surface-page [&::-webkit-progress-value]:bg-botanical-mint [&::-moz-progress-bar]:bg-botanical-mint" />
            <span className="font-mono text-xs font-medium text-text-primary">{Math.floor(completion * 100)}% complete</span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-end gap-3 sm:col-start-2 lg:col-start-3 lg:border-l lg:border-[#4A3F57] lg:pl-5">
        <button type="button" aria-haspopup="dialog" className={`${CONTROL} inline-flex items-center gap-1.5`} onClick={() => setHerbarium(true)}>
          <PixelIcon name="documentation" className="size-3.5 text-brand-primary" />
          Herbarium
        </button>
        <button type="button" onClick={() => setPruning(true)} className={`${CONTROL} inline-flex items-center gap-1.5`}>
          <PixelIcon name="edit" className="size-3.5 text-brand-primary" />
          Prune board{items.length > 0 && ` (${items.length})`}
        </button>
      </div>
      {herbarium && <Herbarium species={species} onSelect={onPlantChange} onClose={() => setHerbarium(false)} />}
      {pruning && <PruningDialog items={items} onClose={() => setPruning(false)} onUpdate={onUpdate} onDelete={onDelete} />}
    </section>
  );
}

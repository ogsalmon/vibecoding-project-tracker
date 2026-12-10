import { useEffect, useRef, useState } from 'react';
import { DesktopPlant, PixelIcon } from './DesktopArt.jsx';
import { getDeadline } from './deadline.js';

const PLANTS = {
  monstera: 'Monstera',
  pothos: 'Pothos',
  philodendron: 'Philodendron',
};
const STAGES = ['Seed', 'Sprout', 'Seedling', 'Leafing', 'Mature'];
const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-primary';
const CONTROL = `border border-[#638999] bg-[#0b1924] px-2 py-1.5 font-mono text-xs text-[#dcf1f2] hover:bg-[#244753] ${FOCUS}`;

function PlantGrowth({ species, stage }) {
  if (stage === 4) {
    return <DesktopPlant species={species} className="h-12 w-16 shrink-0" />;
  }

  const leaf = {
    monstera: 'M0 4h2V2h3V0h6v2h3v7h-3v2H8V8H5v2H1V7h3V5H0Z',
    pothos: 'M0 3h3V1h7v2h3v5h-3v2H5v2H2V9H0Z',
    philodendron: 'M0 2h2V0h4v2h2V0h4v2h2v5h-2v2h-2v2H8v2H6v-2H4V9H2V7H0Z',
  }[species];

  return (
    <svg aria-hidden="true" viewBox="0 0 64 48" className="h-12 w-16 shrink-0" shapeRendering="crispEdges">
      <path d="M20 38h24v4h-3v5H23v-5h-3z" fill="#396381" />
      <path d="M20 38h24v1H20zm5 5h2v3h-2z" fill="#80b7cc" />
      {stage === 0 && <path d="M30 33h5v2h-2v2h-5v-2h2z" className="fill-type-feature" />}
      {stage > 0 && (
        <g>
          <path d={`M31 38h2V${34 - stage * 7}h-2z`} fill="#81c6a9" />
          <path d={leaf} transform={`translate(32 ${27 - stage * 6})`} className="fill-type-feature" />
        </g>
      )}
      {stage > 1 && <path d={leaf} transform="translate(32 23) scale(-1 1)" fill="#81c6a9" />}
      {stage > 2 && <path d={leaf} transform="translate(32 27)" fill="#4d9686" />}
    </svg>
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
      className="m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto border-2 border-[#709aaa] bg-[#142b39] p-1 text-text-primary shadow-[5px_5px_0_#030a13] backdrop:bg-surface-page/80"
    >
      <div className="flex items-center justify-between gap-2 bg-[#195153] px-3 py-2 text-[#b6f1e7]">
        <h3 id="pruning-title" ref={heading} tabIndex={-1} className={`font-mono text-sm font-medium ${FOCUS}`}>Prune board</h3>
        <button type="button" className={CONTROL} onClick={() => dialog.current.close()}>Close</button>
      </div>
      <div className="grid gap-3 p-3">
        <p className="text-sm text-[#b5cbd6]">Overdue tasks and tasks still in To Do after 7 days.</p>
        <p role="status" className={notice ? 'text-sm text-action-primary' : 'sr-only'}>{notice}</p>
        {items.length === 0 ? (
          <p className="border border-dashed border-[#638999] p-3 text-sm text-action-primary">No tasks need pruning.</p>
        ) : (
          <ul className="grid gap-2">
            {items.map(({ task, reasons }) => (
              <li key={task.id} className="grid min-w-0 gap-2 border border-[#547887] bg-[#0b1924] p-3">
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
                  <label className="grid gap-1 text-xs text-[#b5cbd6]">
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
                  <div className="flex flex-wrap items-center gap-2 border-t border-[#547887] pt-2">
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
  const species = Object.hasOwn(PLANTS, plant) ? plant : 'monstera';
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
    <section aria-labelledby="greenhouse-title" className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-2 border-[#709aaa] border-b-[#284757] border-r-[#284757] bg-[#132630] px-3 py-2 shadow-[5px_5px_0_#030a13] md:pr-24">
      <PlantGrowth species={species} stage={stage} />
      <div className="min-w-0 flex-1 basis-36">
        <h2 id="greenhouse-title" className="font-mono text-sm font-semibold text-botanical-aqua">Flowstate Greenhouse</h2>
        <p className="mt-1 text-xs text-[#b5cbd6]">{STAGES[stage]} · {Math.floor(completion * 100)}% complete</p>
        <progress value={done} max={tasks.length || 1} aria-label="Project completion" className="mt-1 block h-1.5 w-full max-w-48 accent-botanical-aqua" />
      </div>
      <label className="flex flex-wrap items-center gap-2 text-xs text-[#b5cbd6]">
        Plant
        <select value={species} onChange={(event) => onPlantChange(event.target.value)} className={CONTROL}>
          {Object.entries(PLANTS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      <button type="button" onClick={() => setPruning(true)} className={`${CONTROL} inline-flex items-center gap-1.5`}>
        <PixelIcon name="edit" className="size-3.5 text-botanical-aqua" />
        Prune board{items.length > 0 && ` (${items.length})`}
      </button>
      {pruning && <PruningDialog items={items} onClose={() => setPruning(false)} onUpdate={onUpdate} onDelete={onDelete} />}
    </section>
  );
}

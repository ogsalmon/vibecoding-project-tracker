import { useEffect, useRef, useState } from 'react';
import { DesktopPlant, HangingPlant, PixelIcon } from './DesktopArt.jsx';
import flowstateMark from './assets/flowstate.svg';
import { getDeadline } from './deadline.js';
import { createDemoTasks } from './demoTasks.js';
import { formatTaskContext } from './taskContext.js';
import AnchorBoard, { EMPTY_ANCHORS } from './AnchorBoard.jsx';
import Greenhouse from './Greenhouse.jsx';

/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {'feature'|'bug'} type
 * @property {'todo'|'in-progress'|'review'|'done'} status
 * @property {string} assignee
 * @property {string|null} dueDate ISO 'YYYY-MM-DD'
 * @property {string} createdDate ISO 'YYYY-MM-DD'
 * @property {string} [context] Added in M9
 * @property {string|null} [contextTool] Added in M9
 * @property {string|null} [contextUpdatedAt] Added in M9
 */

export const STAGES = [
  { id: 'todo', label: 'To Do' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'review', label: 'Review' },
  { id: 'done', label: 'Done' },
];

export const TEAM = ['Olivia Dölling', 'Codex', 'Claude'];

function restoreAnchors(saved) {
  const entries = Array.isArray(saved) ? saved : [];
  return EMPTY_ANCHORS.map((anchor) => ({
    ...anchor,
    url: entries.find((item) => item?.id === anchor.id)?.url ?? null,
  }));
}

const ASSIGNEE_AVATARS = {
  [TEAM[0]]: { initials: 'OD', tone: 'bg-action-primary' },
  [TEAM[1]]: { initials: 'CX', tone: 'bg-[#DFC7EB]' },
  [TEAM[2]]: { initials: 'CL', tone: 'bg-brand-primary' },
};

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) return JSON.parse(raw);
    } catch {
      // Keep the board usable when saved data can't be read.
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });
  const lastValue = useRef(value);

  useEffect(() => {
    try {
      // Only seed an absent key. Loading the board must never rewrite saved data.
      if (value !== lastValue.current || window.localStorage.getItem(key) === null) {
        window.localStorage.setItem(key, JSON.stringify(value));
        lastValue.current = value;
      }
    } catch {
      // Keep the board usable when storage is unavailable or full.
    }
  }, [key, value]);

  return [value, setValue];
}

const STAGE_STYLES = {
  todo: 'bg-surface-elevated text-brand-primary',
  'in-progress': 'bg-[#352941] text-brand-primary',
  review: 'bg-[#30263B] text-text-primary',
  done: 'bg-[#292932] text-[#BDD9C9]',
};

const TASK_TYPES = {
  feature: { label: 'Feature', icon: 'sparkle', tone: 'text-type-feature' },
  bug: { label: 'Bug', icon: 'bug', tone: 'text-type-bug' },
};

const DEADLINE_STYLES = {
  calm: { icon: 'clock', legend: 'Calm', tone: 'text-due-safe', card: 'border-due-safe/70 bg-[#1C2427]' },
  warning: { icon: 'warning', legend: 'Under 24h', tone: 'text-due-warning', card: 'border-due-warning/70 bg-[#292327]' },
  overdue: { icon: 'overdue', legend: 'Overdue', tone: 'text-due-overdue', card: 'border-due-overdue/70 bg-[#2A202B]' },
  done: { icon: 'done', legend: 'Done', tone: 'text-due-neutral', card: 'border-due-neutral/70 bg-[#25232D]' },
  none: { icon: 'no-deadline', tone: 'text-text-muted', card: 'border-border-frame border-b-[#171320] border-r-[#171320] bg-surface-card' },
};

function TypeBadge({ type }) {
  if (!Object.hasOwn(TASK_TYPES, type)) return null;
  const { label, icon, tone } = TASK_TYPES[type];

  return (
    <span className={`inline-flex items-center gap-1.5 border border-current border-l-[3px] bg-surface-page px-2 py-0.5 font-mono text-xs font-medium ${tone}`}>
      <PixelIcon name={icon} className="size-3.5 shrink-0" />
      {label}
    </span>
  );
}

function AssigneeAvatar({ name }) {
  const { initials, tone } = Object.hasOwn(ASSIGNEE_AVATARS, name)
    ? ASSIGNEE_AVATARS[name]
    : { initials: '?', tone: 'bg-text-muted' };

  return (
    <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center border border-white/60 border-b-black/30 border-r-black/30 font-mono text-xs font-medium text-surface-page ${tone}`}>
      {initials}
    </span>
  );
}

const TASK_DRAG_TYPE = 'application/x-flowstate-task';

function TaskCard({ task, now, onEdit, onHandoff, onCopy, isDragging, onDragStart, onDragEnd }) {
  const deadline = getDeadline(task, now);
  const { icon, tone, card } = DEADLINE_STYLES[deadline.state];

  return (
    <li className={`relative isolate min-w-0 break-words border p-4 shadow-[2px_2px_0_#0D0B13] motion-safe:transition-[opacity,transform] motion-safe:duration-150 xl:p-5 ${card} ${isDragging ? 'opacity-55 motion-safe:scale-[0.98]' : ''}`}>
      <h4 className="pr-14 text-base font-semibold leading-snug text-text-primary">
        <button
          type="button"
          aria-label={`Edit task: ${task.title}`}
          onClick={() => onEdit(task)}
          className="group cursor-pointer text-left [overflow-wrap:anywhere] after:absolute after:inset-0 after:content-[''] hover:underline hover:after:shadow-[inset_0_0_0_1px_#A891CE] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-action-primary"
        >
          {task.title}
          <span className="absolute right-3 top-3 grid size-6 place-items-center text-brand-primary group-hover:bg-[#382C46]">
            <PixelIcon name="edit" className="size-3.5" />
          </span>
        </button>
      </h4>
      <span
        aria-hidden="true"
        title="Drag task to another column"
        draggable
        onDragStart={(event) => {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData(TASK_DRAG_TYPE, task.id);
          const element = event.currentTarget.closest('li');
          const bounds = element.getBoundingClientRect();
          event.dataTransfer.setDragImage(element, event.clientX - bounds.left, event.clientY - bounds.top);
          onDragStart(task);
        }}
        onDragEnd={onDragEnd}
        className={`absolute right-10 top-3 z-10 grid size-6 select-none place-items-center text-text-muted hover:bg-surface-elevated hover:text-brand-primary ${isDragging ? 'cursor-grabbing' : 'cursor-grab active:cursor-grabbing'}`}
      >
        <PixelIcon name="grip" className="pointer-events-none size-3.5" />
      </span>
      <div className="mt-2.5"><TypeBadge type={task.type} /></div>
      {task.description && (
        <p className="mt-3 text-sm leading-relaxed text-[#C8BCD3]">{task.description}</p>
      )}
      <dl className="mt-4 grid gap-2.5 border-t border-[#4A3F57] pt-3.5 font-mono text-xs">
        <div>
          <dt className="sr-only">Assignee</dt>
          <dd className="flex items-center gap-2 font-sans text-sm font-semibold text-text-primary">
            <AssigneeAvatar name={task.assignee} />
            <span className="min-w-0 [overflow-wrap:anywhere]">{task.assignee}</span>
          </dd>
        </div>
        <div>
          <dt className="sr-only">Deadline</dt>
          <dd className={`flex flex-wrap items-center gap-x-1.5 gap-y-1 ${tone}`}>
            <PixelIcon name={icon} className="size-3.5 shrink-0" />
            <span className="font-medium">{deadline.label}</span>
            {deadline.date && <time dateTime={deadline.date} className="text-text-muted">{deadline.date}</time>}
          </dd>
        </div>
      </dl>
      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <select
          aria-label={`Hand off to… (${task.title})`}
          value=""
          onChange={(event) => onHandoff(task, event.target.value)}
          className={`relative z-10 min-w-0 flex-[1_1_7.5rem] border-b border-brand-accent bg-surface-page px-2 py-1.5 font-mono text-xs text-text-primary ${FOCUS_RING}`}
        >
          <option value="" disabled>Hand off to…</option>
          {TEAM.filter((name) => name !== task.assignee).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <CopyContextButton onClick={() => onCopy(task)} className="relative z-10" compact />
      </div>
    </li>
  );
}

function BoardColumn({ stage, tasks, now, onEdit, onHandoff, onCopy, drag, onDragStart, onDragEnd, onDragTarget, onDropTask }) {
  const isTarget = drag?.target === stage.id;

  return (
    <section
      aria-labelledby={`stage-${stage.id}`}
      onDragOver={(event) => {
        if (!drag || drag.status === stage.id || !event.dataTransfer.types.includes(TASK_DRAG_TYPE)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
        if (!isTarget) onDragTarget(stage.id);
      }}
      onDragLeave={(event) => {
        const next = event.relatedTarget;
        if (isTarget && !(next instanceof Node && event.currentTarget.contains(next))) {
          onDragTarget(null);
        }
      }}
      onDrop={(event) => {
        if (!drag || event.dataTransfer.getData(TASK_DRAG_TYPE) !== drag.id) return;
        event.preventDefault();
        onDropTask(stage.id);
      }}
      className={`min-w-0 border border-border-frame border-b-[#0D0B13] border-r-[#0D0B13] shadow-[inset_1px_1px_0_#0D0B13,2px_2px_0_#0D0B13] motion-safe:transition-colors ${isTarget ? 'bg-surface-elevated ring-1 ring-brand-accent/70' : 'bg-surface-page'}`}
    >
      <div className={`flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 border-b border-brand-accent px-2.5 py-2 shadow-[inset_0_1px_0_#ffffff26,inset_0_-2px_0_#020c1855] lg:px-3 ${STAGE_STYLES[stage.id]}`}>
        <PixelIcon name={stage.id} className="size-4 shrink-0" />
        <h3 id={`stage-${stage.id}`} className="min-w-0 break-words font-mono text-sm font-medium">{stage.label}</h3>
        <span className="ml-auto border border-border-frame bg-surface-page px-1.5 font-mono text-xs text-text-primary" aria-label={`${tasks.length} tasks`}>
          {String(tasks.length).padStart(2, '0')}
        </span>
      </div>
      {tasks.length > 0 ? (
        <ul className="grid gap-3.5 p-3 xl:p-3.5">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              now={now}
              onEdit={onEdit}
              onHandoff={onHandoff}
              onCopy={onCopy}
              isDragging={drag?.id === task.id}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          ))}
        </ul>
      ) : (
        <p className="m-2.5 border border-dashed border-border-frame p-3 text-sm text-text-muted">
          Every creation starts with an idea.
        </p>
      )}
    </section>
  );
}

const FOCUS_RING = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-primary';
const PRIMARY_BUTTON = `border border-[#E4F9CA] border-b-[#62834F] border-r-[#62834F] bg-action-primary px-3 py-1.5 font-mono text-xs font-medium text-surface-page hover:bg-[#D7F8AF] ${FOCUS_RING}`;
const FIELD = `w-full min-w-0 border border-brand-accent bg-surface-page px-2.5 py-2 text-sm text-text-primary ${FOCUS_RING}`;

function CopyContextButton({ onClick, className = '', compact = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 border px-2 py-1.5 font-mono text-xs font-medium text-brand-primary hover:bg-[#382C46] hover:underline ${compact ? 'border-transparent' : 'border-brand-accent bg-surface-page'} ${FOCUS_RING} ${className}`}
    >
      <PixelIcon name="copy" className="size-3.5 shrink-0" />
      Copy Context
    </button>
  );
}

function useNotice() {
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), notice.error ? 6000 : 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return [notice, setNotice];
}

function Toast({ notice, className }) {
  return (
    <div role="status" aria-atomic="true" className={className}>
      {notice && (
        <p className={`flex items-center gap-2 border border-border-frame bg-surface-card px-4 py-2.5 font-mono text-sm shadow-[3px_3px_0_#0D0B13] ${notice.error ? 'text-due-overdue' : 'text-action-primary'}`}>
          <PixelIcon name={notice.error ? 'warning' : 'done'} className="size-4 shrink-0" />
          {notice.message}
        </p>
      )}
    </div>
  );
}

async function copyTaskContext(task, setNotice) {
  try {
    await navigator.clipboard.writeText(formatTaskContext(task));
    setNotice({ message: 'Context copied to clipboard.' });
  } catch {
    setNotice({ message: 'Could not copy context. Check your browser’s clipboard permissions and try again.', error: true });
  }
}

const CONTEXT_TEMPLATE = '## Background\n\n## Constraints\n\n## Tried so far\n\n## Pick up\n';
const CONTEXT_TOOLS = ['Claude', 'ChatGPT', 'Cursor', 'Lovable', 'Replit', 'Other'];
const RELATIVE_TIME = new Intl.RelativeTimeFormat('en', { numeric: 'always' });

function ContextTimestamp({ timestamp, now }) {
  const updatedAt = new Date(timestamp);
  if (!timestamp || !Number.isFinite(+updatedAt)) {
    return 'Not updated yet';
  }

  const minutes = Math.max(0, Math.floor((now - updatedAt) / 60000));
  let label = 'just now';
  if (minutes >= 1440) {
    label = RELATIVE_TIME.format(-Math.floor(minutes / 1440), 'day');
  } else if (minutes >= 60) {
    label = RELATIVE_TIME.format(-Math.floor(minutes / 60), 'hour');
  } else if (minutes > 0) {
    label = RELATIVE_TIME.format(-minutes, 'minute');
  }

  return <>Last updated <time dateTime={timestamp}>{label} · {updatedAt.toLocaleString()}</time></>;
}

function TaskDialog({ task, now, onClose, onSave }) {
  const dialog = useRef(null);
  const [type, setType] = useState(task?.type ?? 'feature');
  const [copyNotice, setCopyNotice] = useNotice();

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
  }, []);

  function copyDraft(event) {
    const form = event.currentTarget.form;
    const fields = Object.fromEntries(new FormData(form));
    copyTaskContext({ ...fields, context: form.elements.context.value }, setCopyNotice);
  }

  function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const title = fields.get('title').trim();
    if (!title) {
      const titleField = event.currentTarget.elements.namedItem('title');
      titleField.setCustomValidity('Enter a task title.');
      titleField.reportValidity();
      return;
    }

    const savedContext = task?.context ?? '';
    const enteredContext = event.currentTarget.elements.context.value;
    // Textareas normalize line endings. Preserve the stored Markdown on unrelated edits.
    const contextChanged = enteredContext !== savedContext.replace(/\r\n?/g, '\n');

    onSave({
      ...task,
      id: task?.id ?? (globalThis.crypto?.randomUUID?.() ?? String(Date.now())),
      title,
      description: fields.get('description').trim(),
      type,
      status: fields.get('status'),
      assignee: fields.get('assignee'),
      dueDate: fields.get('dueDate') || null,
      createdDate: task?.createdDate ?? new Date().toISOString().slice(0, 10),
      context: contextChanged ? enteredContext : savedContext,
      contextTool: fields.get('contextTool') || null,
      contextUpdatedAt: contextChanged ? new Date().toISOString() : (task?.contextUpdatedAt ?? null),
    });
    dialog.current.close();
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="task-dialog-title"
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto border-2 border-border-frame bg-surface-card p-1 text-text-primary shadow-[5px_5px_0_#0D0B13] backdrop:bg-surface-page/80"
    >
      <h2 id="task-dialog-title" className="bg-[#3A2D48] px-3 py-2 font-mono text-sm font-medium text-text-primary">
        {task ? 'Edit task' : 'Add task'}
      </h2>
      <form onSubmit={submit} className="grid gap-4 p-3 sm:p-4">
        <label className="grid gap-1.5 text-sm">
          Title
          <input name="title" required autoFocus defaultValue={task?.title} onInput={(event) => event.currentTarget.setCustomValidity('')} className={FIELD} />
        </label>
        <label className="grid gap-1.5 text-sm">
          Description
          <textarea name="description" rows={3} defaultValue={task?.description} className={FIELD} />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <label htmlFor="task-type" className="text-sm">Type</label>
            <div className="flex items-center gap-2">
              <select id="task-type" name="type" value={type} onChange={(event) => setType(event.target.value)} className={FIELD}>
                {Object.entries(TASK_TYPES).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
              </select>
              <TypeBadge type={type} />
            </div>
          </div>
          <label className="grid gap-1.5 text-sm">
            Status
            <select name="status" defaultValue={task?.status ?? STAGES[0].id} className={FIELD}>
              {STAGES.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm">
            Assignee
            <select name="assignee" defaultValue={task?.assignee ?? TEAM[0]} className={FIELD}>
              {TEAM.map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm">
            Due date
            <input name="dueDate" type="date" defaultValue={task?.dueDate ?? ''} className={FIELD} />
          </label>
        </div>
        <fieldset className="grid min-w-0 gap-3 border border-brand-accent p-3">
          <legend className="px-1.5 font-mono text-sm font-medium text-action-primary">Task Context</legend>
          <div className="grid gap-1.5">
            <label htmlFor="task-context" className="text-sm">Context (Markdown)</label>
            <textarea
              id="task-context"
              name="context"
              rows={8}
              defaultValue={task ? (task.context ?? '') : CONTEXT_TEMPLATE}
              aria-describedby="task-context-updated"
              className={`${FIELD} font-mono leading-relaxed shadow-[inset_2px_2px_0_#0D0B13]`}
            />
            <p id="task-context-updated" className="font-mono text-xs text-text-muted">
              <ContextTimestamp timestamp={task?.contextUpdatedAt} now={now} />
            </p>
          </div>
          <label className="grid gap-1.5 text-sm">
            AI tool (optional)
            <select name="contextTool" defaultValue={task?.contextTool ?? ''} className={FIELD}>
              <option value="">None selected</option>
              {CONTEXT_TOOLS.map((tool) => <option key={tool}>{tool}</option>)}
            </select>
          </label>
        </fieldset>
        <Toast notice={copyNotice} />
        <div className="flex flex-wrap justify-end gap-3">
          <CopyContextButton onClick={copyDraft} className="mr-auto" />
          <button type="button" onClick={() => dialog.current.close()} className={`border border-brand-accent px-3 py-1.5 font-mono text-xs ${FOCUS_RING}`}>Cancel</button>
          <button type="submit" className={PRIMARY_BUTTON}>Save task</button>
        </div>
      </form>
    </dialog>
  );
}

export default function App() {
  const [savedTasks, setTasks] = useLocalStorage('vibetracker.tasks', () => createDemoTasks(TEAM));
  const [savedAnchors, setAnchors] = useLocalStorage('vibetracker.anchors', EMPTY_ANCHORS);
  const [plant, setPlant] = useLocalStorage('vibetracker.greenhousePlant', 'monstera');
  const [editor, setEditor] = useState(null);
  const [drag, setDrag] = useState(null);
  const [notice, setNotice] = useNotice();
  const [, setClock] = useState(Date.now);
  const now = new Date();
  const tasks = Array.isArray(savedTasks) ? savedTasks : [];
  const anchors = restoreAnchors(savedAnchors);

  function saveAnchor(id, url) {
    setAnchors((current) => restoreAnchors(current).map((anchor) =>
      anchor.id === id ? { ...anchor, url } : anchor,
    ));
  }

  useEffect(() => {
    const refresh = () => setClock(Date.now());
    const timer = window.setInterval(refresh, 1000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  function handOffTask(task, assignee) {
    if (!TEAM.includes(assignee) || task.assignee === assignee) return;

    setTasks((current) => current.map((item) => item?.id === task.id ? { ...item, assignee } : item));
    setNotice({ message: `Task handed off to ${assignee}.` });
  }

  function dropTask(status) {
    if (drag && drag.status !== status) {
      setTasks((current) => current.map((task) => task?.id === drag.id ? { ...task, status } : task));
    }
    setDrag(null);
  }

  function saveTask(task) {
    setTasks((current) => {
      const list = Array.isArray(current) ? current : [];
      return editor.task
        ? list.map((item) => item?.id === task.id ? task : item)
        : [...list, task];
    });
    if (editor.task && editor.task.assignee !== task.assignee) {
      setNotice({ message: `Task handed off to ${task.assignee}.` });
    }
  }

  return (
    <div className="isolate min-h-screen bg-surface-page bg-[radial-gradient(#66567538_1px,transparent_1px)] bg-[size:14px_14px] font-sans text-text-primary">
      <a
        href="#task-board"
        className={`sr-only z-20 bg-action-primary px-4 py-2 font-mono text-surface-page focus:not-sr-only focus:absolute focus:left-4 focus:top-2 ${FOCUS_RING}`}
      >
        Skip to task board
      </a>

      <header className="relative z-10 border-b border-border-frame bg-surface-card shadow-[0_2px_0_#0D0B13]">
        <div className="relative mx-auto flex min-h-14 max-w-[1680px] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-2.5 sm:px-8">
          <div className="flex items-center gap-2.5">
            <img src={flowstateMark} alt="" className="size-8 shrink-0" />
            <h1 className="font-display text-lg font-semibold uppercase leading-none tracking-[0.12em] text-brand-primary sm:text-xl">Flowstate</h1>
          </div>
          <a
            href="#task-board"
            className={`flex items-center gap-2 border border-[#493B58] border-b-[#A891CE] border-r-[#A891CE] bg-surface-page px-2.5 py-1.5 font-mono text-xs text-brand-primary shadow-[inset_1px_1px_0_#0D0B13] hover:bg-[#382C46] ${FOCUS_RING}`}
          >
            <PixelIcon name="board" />
            Task Board
          </a>
          <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 hidden w-16 -translate-x-1/2 justify-center border-b-2 border-[#4A3F57] lg:flex">
            <DesktopPlant species="philodendron" className="size-12" />
          </div>
          <p className="ml-auto hidden border-l border-border-frame pl-4 font-mono text-xs text-text-muted md:block">
            From first prompt to final product.
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1680px] gap-5 px-4 pb-10 pt-5 sm:gap-6 sm:px-8 sm:pt-7 lg:pb-24">
        <AnchorBoard anchors={anchors} onSave={saveAnchor} />
        <div className="grid min-w-0 items-start gap-5 sm:gap-6 min-[1280px]:grid-cols-[260px_minmax(0,1fr)]">
          <aside aria-labelledby="greenhouse-title" className="min-w-0 self-start [@media(min-width:1280px)_and_(min-height:560px)]:sticky [@media(min-width:1280px)_and_(min-height:560px)]:top-5">
            <Greenhouse
              tasks={tasks}
              now={now}
              plant={plant}
              onPlantChange={setPlant}
              onUpdate={(id, changes) => setTasks((current) => current.map((task) => task?.id === id ? { ...task, ...changes } : task))}
              onDelete={(id) => setTasks((current) => current.filter((task) => task?.id !== id))}
            />
          </aside>
          <main
            id="task-board"
            tabIndex={-1}
            aria-labelledby="board-title"
            className={`relative flex min-w-0 flex-col border-2 border-border-frame border-b-[#393046] border-r-[#393046] bg-surface-card p-1 shadow-[5px_5px_0_#0D0B13] lg:min-h-[min(530px,calc(100svh-11rem))] ${FOCUS_RING}`}
          >
            <div className="relative flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border border-brand-accent border-b-[#665675] border-r-[#665675] bg-[#3A2D48] px-4 py-2.5 text-text-primary shadow-[inset_1px_1px_0_#554263] sm:px-5">
              <h2 id="board-title" className="flex items-center gap-2.5 font-mono text-base font-semibold">
                <PixelIcon name="board" className="size-5 shrink-0" />
                Task Board
              </h2>
              <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 hidden w-16 -translate-x-1/2 justify-center border-b-2 border-border-frame bg-[#A891CE]/20 md:flex">
                <DesktopPlant species="monstera" className="size-12" />
              </div>
              <div className="flex items-center gap-3">
                <p className="border border-border-frame border-b-[#A891CE] border-r-[#A891CE] bg-surface-elevated px-2 py-0.5 font-mono text-xs">
                  {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
                </p>
                <button type="button" onClick={() => setEditor({ task: null })} className={PRIMARY_BUTTON}>+ Add task</button>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-3 bg-surface-card p-3 sm:grid-cols-2 md:grid-cols-4 lg:gap-4 lg:p-4 xl:gap-5 xl:p-5">
              {STAGES.map((stage) => (
                <BoardColumn
                  key={stage.id}
                  stage={stage}
                  tasks={tasks.filter((task) => task?.status === stage.id)}
                  now={now}
                  onEdit={(task) => setEditor({ task })}
                  onHandoff={handOffTask}
                  onCopy={(task) => copyTaskContext(task, setNotice)}
                  drag={drag}
                  onDragStart={({ id, status }) => setDrag({ id, status, target: null })}
                  onDragEnd={() => setDrag(null)}
                  onDragTarget={(target) => setDrag((current) => current && { ...current, target })}
                  onDropTask={dropTask}
                />
              ))}
            </div>

            <footer className="flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-2 border border-border-frame border-b-[#A891CE] border-r-[#A891CE] bg-surface-card px-4 py-2">
              <p className="font-mono text-xs text-text-muted">Welcome back, creator.</p>
              <ul aria-label="Deadline legend" className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs">
                {Object.values(DEADLINE_STYLES).filter(({ legend }) => legend).map(({ icon, legend, tone }) => (
                  <li key={legend} className={`flex items-center gap-1 ${tone}`}>
                    <PixelIcon name={icon} className="size-3.5" />
                    {legend}
                  </li>
                ))}
              </ul>
            </footer>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 top-full hidden h-16 items-end justify-between border-x border-border-frame bg-surface-card px-3 shadow-[0_3px_0_#0D0B13] after:absolute after:inset-x-0 after:bottom-0 after:h-1.5 after:border-y after:border-border-frame after:bg-surface-elevated lg:flex">
              <div className="flex items-end pb-1.5">
                <DesktopPlant species="monstera-mint" className="size-14" />
                <DesktopPlant species="alocasia-black-velvet" className="-ml-2 size-11" />
                <span className="mb-1 ml-1 h-2.5 w-4 -rotate-6 border border-brand-accent/50 bg-surface-elevated after:mx-0.5 after:mt-[3px] after:block after:border-t after:border-brand-accent/50" />
              </div>
              <div className="flex items-end pb-1.5">
                <DesktopPlant species="philodendron" className="size-12" />
                <HangingPlant species="scindapsus" className="-mb-6 -ml-1 size-14" />
              </div>
            </div>
          </main>
        </div>
      </div>
      {editor && <TaskDialog task={editor.task} now={now} onSave={saveTask} onClose={() => setEditor(null)} />}
      <Toast notice={notice} className="pointer-events-none fixed inset-x-4 bottom-4 z-20 flex justify-end" />
    </div>
  );
}

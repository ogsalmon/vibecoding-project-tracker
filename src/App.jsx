import { useEffect, useRef, useState } from 'react';
import { DesktopPlant, PixelIcon } from './DesktopArt.jsx';
import { getDeadline } from './deadline.js';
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
  [TEAM[1]]: { initials: 'CX', tone: 'bg-[#c5e1fb]' },
  [TEAM[2]]: { initials: 'CL', tone: 'bg-brand-primary' },
};

/** @type {Task[]} */
const SAMPLE_TASKS = [
  {
    id: '65d6d4bb-6c47-43d2-8e98-5f5ece4919bd',
    title: 'Outline the pitch demo',
    description: 'Map the demo from opening the board to resuming work in an AI chat.',
    type: 'feature',
    status: 'todo',
    assignee: TEAM[0],
    dueDate: null,
    createdDate: '2026-12-10',
  },
  {
    id: 'ce64247b-85c6-40cf-8ae6-5353bdeae1a7',
    title: 'Build the task editor',
    description: 'Create a keyboard-friendly form for task details.',
    type: 'feature',
    status: 'in-progress',
    assignee: TEAM[1],
    dueDate: '2026-12-14',
    createdDate: '2026-12-10',
  },
  {
    id: '8e07526e-0e61-4542-a490-fea1fdb1a4fe',
    title: 'Verify long task titles wrap',
    description: 'Check that long titles stay inside their cards at desktop widths.',
    type: 'bug',
    status: 'review',
    assignee: TEAM[2],
    dueDate: '2026-12-12',
    createdDate: '2026-12-09',
  },
  {
    id: '00ce6386-a8ef-4e16-a1c3-b77902d91af4',
    title: 'Define the Flowstate palette',
    description: 'Add the lavender, dusty pink, and acid-green design tokens.',
    type: 'feature',
    status: 'done',
    assignee: TEAM[0],
    dueDate: null,
    createdDate: '2026-12-08',
  },
];

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? initialValue : JSON.parse(raw);
    } catch {
      return initialValue;
    }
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
  todo: 'bg-[#203c50] text-[#c5e1fb]',
  'in-progress': 'bg-[#195153] text-[#b6f1e7]',
  review: 'bg-[#323d63] text-[#e1dbff]',
  done: 'bg-[#244c46] text-[#c6f3d9]',
};

const TASK_TYPES = {
  feature: { label: 'Feature', icon: 'sparkle', tone: 'text-type-feature' },
  bug: { label: 'Bug', icon: 'bug', tone: 'text-type-bug' },
};

const DEADLINE_STYLES = {
  calm: { icon: 'clock', legend: 'Calm', tone: 'text-due-safe', card: 'border-due-safe/70 bg-[#142e33]' },
  warning: { icon: 'warning', legend: 'Under 24h', tone: 'text-due-warning', card: 'border-due-warning/70 bg-[#302b22]' },
  overdue: { icon: 'overdue', legend: 'Overdue', tone: 'text-due-overdue', card: 'border-due-overdue/70 bg-[#33242f]' },
  done: { icon: 'done', legend: 'Done', tone: 'text-due-neutral', card: 'border-due-neutral/70 bg-[#252832]' },
  none: { icon: 'no-deadline', tone: 'text-[#b5cbd6]', card: 'border-[#426273] border-b-[#172b39] border-r-[#172b39] bg-[#132630]' },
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

function TaskCard({ task, now, onEdit, onHandoff, onCopy }) {
  const deadline = getDeadline(task, now);
  const { icon, tone, card } = DEADLINE_STYLES[deadline.state];

  return (
    <li className={`relative isolate min-w-0 break-words border p-3.5 shadow-[2px_2px_0_#07121b] xl:p-4 ${card}`}>
      <h4 className="pr-8 text-base font-semibold leading-snug text-text-primary">
        <button
          type="button"
          aria-label={`Edit task: ${task.title}`}
          onClick={() => onEdit(task)}
          className="group cursor-pointer text-left [overflow-wrap:anywhere] after:absolute after:inset-0 after:content-[''] hover:underline hover:after:shadow-[inset_0_0_0_1px_#8ed8d1] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-action-primary"
        >
          {task.title}
          <span className="absolute right-2.5 top-2.5 grid size-6 place-items-center border border-[#638999] bg-[#0b1924] text-botanical-aqua group-hover:bg-[#244753]">
            <PixelIcon name="edit" />
          </span>
        </button>
      </h4>
      <div className="mt-2"><TypeBadge type={task.type} /></div>
      {task.description && (
        <p className="mt-2 text-sm leading-relaxed text-[#b5cbd6]">{task.description}</p>
      )}
      <dl className="mt-4 grid gap-2 border-t border-[#3b5866] pt-3 font-mono text-xs">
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
            {deadline.date && <time dateTime={deadline.date} className="text-[#b5cbd6]">{deadline.date}</time>}
          </dd>
        </div>
      </dl>
      <select
        aria-label={`Hand off to… (${task.title})`}
        value=""
        onChange={(event) => onHandoff(task, event.target.value)}
        className={`${FIELD} relative z-10 mt-3 font-mono`}
      >
        <option value="" disabled>Hand off to…</option>
        {TEAM.filter((name) => name !== task.assignee).map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
      <CopyContextButton onClick={() => onCopy(task)} className="relative z-10 mt-2" />
    </li>
  );
}

function BoardColumn({ stage, tasks, now, onEdit, onHandoff, onCopy }) {
  return (
    <section
      aria-labelledby={`stage-${stage.id}`}
      className="min-w-0 border border-[#476e7e] border-b-[#09141e] border-r-[#09141e] bg-[#0b1924] shadow-[inset_1px_1px_0_#080f17,2px_2px_0_#080f17]"
    >
      <div className={`flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 border-b border-[#638999] px-2.5 py-2 shadow-[inset_0_1px_0_#ffffff26,inset_0_-2px_0_#020c1855] lg:px-3 ${STAGE_STYLES[stage.id]}`}>
        <PixelIcon name={stage.id} className="size-4 shrink-0" />
        <h3 id={`stage-${stage.id}`} className="min-w-0 break-words font-mono text-sm font-medium">{stage.label}</h3>
        <span className="ml-auto border border-[#547887] bg-[#0b1924] px-1.5 font-mono text-xs text-[#dcf1f2]" aria-label={`${tasks.length} tasks`}>
          {String(tasks.length).padStart(2, '0')}
        </span>
      </div>
      {tasks.length > 0 ? (
        <ul className="grid gap-3 p-2.5 xl:p-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} now={now} onEdit={onEdit} onHandoff={onHandoff} onCopy={onCopy} />
          ))}
        </ul>
      ) : (
        <p className="m-2.5 border border-dashed border-[#476e7e] p-3 text-sm text-[#b5cbd6]">
          Every creation starts with an idea.
        </p>
      )}
    </section>
  );
}

const FOCUS_RING = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-primary';
const PRIMARY_BUTTON = `border border-[#ddf3e1] border-b-[#5a826d] border-r-[#5a826d] bg-action-primary px-3 py-1.5 font-mono text-xs font-medium text-surface-page hover:bg-[#d6f1db] ${FOCUS_RING}`;
const FIELD = `w-full min-w-0 border border-[#638999] bg-[#0b1924] px-2.5 py-2 text-sm text-text-primary ${FOCUS_RING}`;

function CopyContextButton({ onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 border border-[#638999] bg-[#0b1924] px-2 py-1.5 font-mono text-xs font-medium text-botanical-aqua hover:bg-[#244753] ${FOCUS_RING} ${className}`}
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
        <p className={`flex items-center gap-2 border border-[#709aaa] bg-[#142b39] px-4 py-2.5 font-mono text-sm shadow-[3px_3px_0_#030a13] ${notice.error ? 'text-due-overdue' : 'text-action-primary'}`}>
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
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto border-2 border-[#709aaa] bg-[#142b39] p-1 text-text-primary shadow-[5px_5px_0_#030a13] backdrop:bg-surface-page/80"
    >
      <h2 id="task-dialog-title" className="bg-[#91d1cc] px-3 py-2 font-mono text-sm font-medium text-[#082c35]">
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
        <fieldset className="grid min-w-0 gap-3 border border-[#638999] p-3">
          <legend className="px-1.5 font-mono text-sm font-medium text-action-primary">Task Context</legend>
          <div className="grid gap-1.5">
            <label htmlFor="task-context" className="text-sm">Context (Markdown)</label>
            <textarea
              id="task-context"
              name="context"
              rows={8}
              defaultValue={task ? (task.context ?? '') : CONTEXT_TEMPLATE}
              aria-describedby="task-context-updated"
              className={`${FIELD} font-mono leading-relaxed shadow-[inset_2px_2px_0_#07121b]`}
            />
            <p id="task-context-updated" className="font-mono text-xs text-[#b5cbd6]">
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
          <button type="button" onClick={() => dialog.current.close()} className={`border border-[#638999] px-3 py-1.5 font-mono text-xs ${FOCUS_RING}`}>Cancel</button>
          <button type="submit" className={PRIMARY_BUTTON}>Save task</button>
        </div>
      </form>
    </dialog>
  );
}

export default function App() {
  const [savedTasks, setTasks] = useLocalStorage('vibetracker.tasks', SAMPLE_TASKS);
  const [savedAnchors, setAnchors] = useLocalStorage('vibetracker.anchors', EMPTY_ANCHORS);
  const [plant, setPlant] = useLocalStorage('vibetracker.greenhousePlant', 'monstera');
  const [editor, setEditor] = useState(null);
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
    <div className="isolate min-h-screen bg-[#07141d] bg-[radial-gradient(#3a697b66_1px,transparent_1px)] bg-[size:12px_12px] font-sans text-text-primary">
      <a
        href="#task-board"
        className={`sr-only z-20 bg-action-primary px-4 py-2 font-mono text-surface-page focus:not-sr-only focus:absolute focus:left-4 focus:top-2 ${FOCUS_RING}`}
      >
        Skip to task board
      </a>

      <header className="relative z-10 border-y border-t-[#618c9d] border-b-[#437b87] bg-[#142c3c] shadow-[0_3px_0_#040d17]">
        <div className="mx-auto flex min-h-14 max-w-[1680px] flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 sm:px-7">
          <div className="flex items-center gap-2.5">
            <PixelIcon name="moon" className="size-5 shrink-0 text-action-primary" />
            <h1 className="font-display text-2xl font-semibold leading-none text-brand-primary sm:text-[1.7rem]">Flowstate</h1>
          </div>
          <a
            href="#task-board"
            className={`flex items-center gap-2 border border-[#183749] border-b-[#88b2ba] border-r-[#88b2ba] bg-[#0c1c29] px-2.5 py-1.5 font-mono text-xs text-[#c6f0ea] shadow-[inset_1px_1px_0_#050e17] hover:bg-[#244753] ${FOCUS_RING}`}
          >
            <PixelIcon name="board" />
            Task Board
          </a>
          <p className="ml-auto hidden border-l border-[#507286] pl-4 font-mono text-xs text-[#b5cbd6] md:block">
            From first prompt to final product.
          </p>
        </div>
      </header>

      <div className="relative mx-auto max-w-[1680px] px-4 pb-8 pt-7 sm:px-7 sm:pb-20 sm:pt-9">
        <DesktopPlant species="pothos" className="pointer-events-none absolute right-8 top-0 z-10 hidden h-[72px] w-24 md:block" />
        <Greenhouse
          tasks={tasks}
          now={now}
          plant={plant}
          onPlantChange={setPlant}
          onUpdate={(id, changes) => setTasks((current) => current.map((task) => task?.id === id ? { ...task, ...changes } : task))}
          onDelete={(id) => setTasks((current) => current.filter((task) => task?.id !== id))}
        />
        <AnchorBoard anchors={anchors} onSave={saveAnchor} />
        <main
          id="task-board"
          tabIndex={-1}
          aria-labelledby="board-title"
          className={`relative flex min-w-0 flex-col border-2 border-[#709aaa] border-b-[#284757] border-r-[#284757] bg-[#142b39] p-1 shadow-[5px_5px_0_#030a13] lg:min-h-[min(530px,calc(100svh-11rem))] ${FOCUS_RING}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border border-[#a5d9d3] border-b-[#1e5b62] border-r-[#1e5b62] bg-[#91d1cc] px-3 py-2 text-[#082c35] shadow-[inset_1px_1px_0_#c8eeea] md:pr-36">
            <h2 id="board-title" className="flex items-center gap-2.5 font-mono text-sm font-semibold">
              <PixelIcon name="board" className="size-5 shrink-0" />
              Task Board
            </h2>
            <div className="flex items-center gap-3">
              <p className="border border-[#39777b] border-b-[#c9e8e1] border-r-[#c9e8e1] bg-[#b3ded8] px-2 py-0.5 font-mono text-xs">
                {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
              </p>
              <button type="button" onClick={() => setEditor({ task: null })} className={PRIMARY_BUTTON}>+ Add task</button>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-2.5 bg-[#142b39] p-2.5 sm:grid-cols-2 md:grid-cols-4 lg:gap-3.5 lg:p-3.5">
            {STAGES.map((stage) => (
              <BoardColumn
                key={stage.id}
                stage={stage}
                tasks={tasks.filter((task) => task?.status === stage.id)}
                now={now}
                onEdit={(task) => setEditor({ task })}
                onHandoff={handOffTask}
                onCopy={(task) => copyTaskContext(task, setNotice)}
              />
            ))}
          </div>

          <footer className="relative flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-2 overflow-visible border border-[#557c8f] border-b-[#99b6be] border-r-[#99b6be] bg-[#0c1d28] px-3 py-1.5 sm:px-[8.75rem]">
            <p className="font-mono text-xs text-[#bfd9df]">Welcome back, creator.</p>
            <ul aria-label="Deadline legend" className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs">
              {Object.values(DEADLINE_STYLES).filter(({ legend }) => legend).map(({ icon, legend, tone }) => (
                <li key={legend} className={`flex items-center gap-1 ${tone}`}>
                  <PixelIcon name={icon} className="size-3.5" />
                  {legend}
                </li>
              ))}
            </ul>
            <DesktopPlant species="monstera" className="pointer-events-none absolute -bottom-16 left-1 hidden h-24 w-32 sm:block" />
            <DesktopPlant species="philodendron" className="pointer-events-none absolute -bottom-16 right-1 hidden h-24 w-32 sm:block" />
          </footer>
        </main>
      </div>
      {editor && <TaskDialog task={editor.task} now={now} onSave={saveTask} onClose={() => setEditor(null)} />}
      <Toast notice={notice} className="pointer-events-none fixed inset-x-4 bottom-4 z-20 flex justify-end" />
    </div>
  );
}

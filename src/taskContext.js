export function formatTaskContext(task) {
  const title = task.title?.trim().replace(/\s*\r?\n\s*/g, ' ') || 'Untitled task';
  const details = [
    ['Type', task.type],
    ['Status', task.status?.replaceAll('-', ' ')],
    ['Assignee', task.assignee],
    ['Due date', task.dueDate],
    ['AI tool', task.contextTool],
  ].filter(([, value]) => value).map(([label, value]) => `- **${label}:** ${value}`);

  return [
    `# ${title}`,
    details.join('\n'),
    `## Description\n\n${task.description?.trim() || 'No description provided.'}`,
    `## Task Context\n\n${task.context?.trim() ? task.context : 'No task context provided.'}`,
  ].filter(Boolean).join('\n\n');
}

function localDateOffset(now, days) {
  const date = new Date(now);
  date.setDate(date.getDate() + days);
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

const KEYBOARD_CONTEXT = `## Background
The usability walkthrough found that keyboard users can reach the task editor, but lose their place on the board after saving. The pitch demo should show opening a task, changing its status, and continuing through the board with the keyboard.

## Constraints
- Keep the native dialog and the existing four Kanban columns.
- Preserve visible focus on the opener. If the task moves, focus its edit button in the destination column or the destination heading.
- Use React and Tailwind without adding dependencies.

## Tried so far
Verified Tab and Escape with the native dialog. Focus returns to the opener after Cancel. Saving a status change moves the card and removes the original focus target. Reproduced in Edge with a task moving from To Do to Review.

## Pick up
Capture the task ID before saving and verify focus after React renders the destination column. Test Save, Cancel, and Escape with the keyboard, including a task near the bottom of the board.
`;

export function createDemoTasks([designer, codingPartner, reviewPartner], now = new Date()) {
  const samples = [
    { status: 'todo', type: 'feature', assignee: designer, created: -10, due: null,
      title: 'Synthesize usability findings', description: 'Turn walkthrough notes into three prioritized changes and include one supporting observation for each.' },
    { status: 'todo', type: 'bug', assignee: codingPartner, created: -8, due: -2,
      title: 'Restore keyboard focus after moving a task', description: 'Return keyboard users to the board after saving a task into a different column.', context: KEYBOARD_CONTEXT },
    { status: 'todo', type: 'feature', assignee: reviewPartner, created: -2, due: 4,
      title: 'Write the first-run onboarding copy', description: 'Explain the board and prompt handoff in two short sentences, then check the copy against the product voice.' },
    { status: 'in-progress', type: 'feature', assignee: designer, created: -4, due: 0,
      title: 'Storyboard the live pitch', description: 'Build a three-minute flow from adding a task to handing off its context and pinning the demo link.' },
    { status: 'in-progress', type: 'bug', assignee: codingPartner, created: -5, due: -1,
      title: 'Fix long titles in narrow desktop columns', description: 'Check the title wrapping and focus outline at 1024 px using a long pasted task title.' },
    { status: 'in-progress', type: 'feature', assignee: reviewPartner, created: -2, due: 3,
      title: 'Draft a prompt handoff for UI QA', description: 'Document the expected keyboard behavior, success criteria, and the shortest reproduction path.' },
    { status: 'review', type: 'feature', assignee: designer, created: -5, due: 0,
      title: 'Review the task creation flow', description: 'Walk through feature and bug entry with a classmate and note where field labels need clarification.' },
    { status: 'review', type: 'bug', assignee: reviewPartner, created: -6, due: 2,
      title: 'Verify rejected deliverable URLs keep the saved link', description: 'Try a malformed URL, confirm the error is readable, then refresh and open the previously saved link.' },
    { status: 'review', type: 'feature', assignee: codingPartner, created: -3, due: 5,
      title: 'Check the demo board with reduced motion', description: 'Confirm plant growth, keyboard focus, and status changes remain clear with reduced motion enabled.' },
    { status: 'done', type: 'feature', assignee: designer, created: -13, due: -9,
      title: 'Define the project scope and user flow', description: 'Agree on the primary user, four board stages, and the deliverables needed for the pitch.' },
    { status: 'done', type: 'feature', assignee: reviewPartner, created: -10, due: -6,
      title: 'Document the visual system', description: 'Record typography, color roles, component states, and accessibility decisions for the build.' },
    { status: 'done', type: 'bug', assignee: codingPartner, created: -8, due: null,
      title: 'Preserve an intentionally empty board on reload', description: 'Verify an existing empty task array stays empty after refreshing the app.' },
  ];

  return samples.map(({ created, due, context, ...task }, index) => ({
    id: `1d551c8a-0f65-48ec-b4f3-${String(index + 1).padStart(12, '0')}`,
    ...task,
    createdDate: localDateOffset(now, created),
    dueDate: due === null ? null : localDateOffset(now, due),
    context: context ?? '',
    contextTool: null,
    contextUpdatedAt: context ? now.toISOString() : null,
  }));
}

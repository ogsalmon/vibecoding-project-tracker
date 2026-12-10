const DAY_MS = 24 * 60 * 60 * 1000;

export function getDeadline({ dueDate, status }, now) {
  const completed = status === 'done';
  const withoutDate = completed
    ? { state: 'done', label: 'Done' }
    : { state: 'none', label: 'No deadline' };

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate ?? '')) return withoutDate;
  const calendarDate = new Date(dueDate);
  if (!Number.isFinite(+calendarDate) || calendarDate.toISOString().slice(0, 10) !== dueDate) {
    return withoutDate;
  }
  if (completed) return { state: 'done', label: 'Done', date: dueDate };

  // The next local midnight is the first instant after the selected deadline day.
  const cutoff = new Date(`${dueDate}T00:00:00`);
  cutoff.setDate(cutoff.getDate() + 1);
  cutoff.setHours(0, 0, 0, 0);
  const remaining = cutoff - now;

  // Compare calendar dates in UTC so daylight-saving changes don't affect day labels.
  const today = new Date(0);
  today.setUTCFullYear(now.getFullYear(), now.getMonth(), now.getDate());
  const days = (calendarDate - today) / DAY_MS;

  if (remaining <= 0) {
    const overdueDays = Math.max(1, -days);
    return {
      state: 'overdue',
      label: `${overdueDays} ${overdueDays === 1 ? 'day' : 'days'} overdue`,
      date: dueDate,
    };
  }

  const label = days === 0 ? 'Due today' : days === 1 ? 'Due tomorrow' : `In ${days} days`;
  return { state: remaining < DAY_MS ? 'warning' : 'calm', label, date: dueDate };
}

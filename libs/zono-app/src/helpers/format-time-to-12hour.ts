export function formatTo12Hour(timeString: string | undefined | null): string {
  if (!timeString?.trim()) {
    return 'N/A';
  }

  const periodMatch = timeString.match(/(\s*)([AP]M)\s*$/i);
  if (periodMatch) {
    const [fullMatch, whitespace, period] = periodMatch;
    return timeString.replace(
      fullMatch,
      `${whitespace}${period.toUpperCase()}`
    );
  }

  const timeParts = timeString.split(':');
  if (timeParts.length < 2 || timeParts.length > 3) {
    return 'N/A';
  }

  const [hoursStr, minutesStr] = timeParts;
  const hours = parseInt(hoursStr, 10);
  const minutes = parseInt(minutesStr, 10);

  if (
    isNaN(hours) ||
    isNaN(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    return 'N/A';
  }

  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  const displayMinutes = minutes.toString().padStart(2, '0');

  return `${displayHours}:${displayMinutes} ${period}`;
}

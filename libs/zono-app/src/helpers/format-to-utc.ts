/**
 * Converts a date string (DD/MM/YYYY) and time string (HH:MM AM/PM) to UTC ISO format.
 * @param dateStr - Date in DD/MM/YYYY format (e.g., "20/10/2024")
 * @param timeStr - Time in HH:MM AM/PM format (e.g., "6:20 PM")
 * @returns ISO string in UTC (e.g., "2024-10-20T18:20:00.000Z")
 */
export const convertToUTC = (dateStr: string, timeStr: string): string => {
  // 1. Parse the date (DD/MM/YYYY → YYYY-MM-DD)
  const [day, month, year] = dateStr.split('/');
  const formattedDate = `${year}-${month}-${day}`;

  // 2. Parse the time (HH:MM AM/PM → 24-hour format)
  const [time, modifier] = timeStr.split(' ');
  let [hours, minutes] = time.split(':');

  if (modifier === 'PM' && hours !== '12') {
    hours = String(parseInt(hours, 10) + 12);
  } else if (modifier === 'AM' && hours === '12') {
    hours = '00';
  }

  // 3. Create a UTC date string (avoids local timezone issues)
  const utcDate = new Date(`${formattedDate}T${hours}:${minutes}:00Z`);

  // 4. Return ISO string (already in UTC due to 'Z' in input)
  return utcDate.toISOString();
};

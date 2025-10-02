export function formatDateTime(datetime: string): string {
  if (!datetime) return '';
  const thedate = new Date(datetime);
  const day = thedate.getDate();
  const month = thedate.toLocaleString('default', { month: 'long' });
  const year = thedate.getFullYear();
  const hours = thedate.getHours().toString().padStart(2, '0');
  const minutes = thedate.getMinutes().toString().padStart(2, '0');
  return `${day} ${month} ${year} ${hours}:${minutes}`;
}

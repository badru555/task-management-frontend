export function formatDate(date: string): string {
  if (!date) return '';
  const thedate = new Date(date);
  const day = thedate.getDate();
  const month = thedate.toLocaleString('default', { month: 'long' });
  const year = thedate.getFullYear();
  return `${day} ${month} ${year}`;
}
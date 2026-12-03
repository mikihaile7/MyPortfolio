// Dates are stored as midnight UTC, so format them in UTC - otherwise Toronto shows the day before
export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const formatYear = (d) => new Date(d).getUTCFullYear();

export const completionLabel = (d) => (new Date(d) > new Date() ? 'Expected' : 'Completed');

const padTwo = (value: number) => String(value).padStart(2, '0');

export const toLocalDateInputValue = (date: Date): string => {
  return `${date.getFullYear()}-${padTwo(date.getMonth() + 1)}-${padTwo(date.getDate())}`;
};

export const toDateInputValue = (value: string): string => {
  if (/^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  return toLocalDateInputValue(new Date(value));
};

export const getTodayInputValue = (): string => toLocalDateInputValue(new Date());

export const addDaysInputValue = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return toLocalDateInputValue(date);
};

export const toMiddayIsoDate = (dateInput: string): string => `${dateInput}T12:00:00.000Z`;

export const formatDisplayDate = (value: string): string => {
  return new Date(value).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
};

const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  if (returnDate.getTime() <= dueDate.getTime()) {
    return 0; // on time: no fine
  }
  // any part of a day late counts as a full day
  const daysLate = Math.ceil((returnDate.getTime() - dueDate.getTime()) / MS_PER_DAY);
  return daysLate * ratePerDay;
}
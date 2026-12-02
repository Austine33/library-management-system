import { describe, it, expect } from 'vitest';
import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  const due = new Date('2026-12-01T12:00:00Z');

  it('returns 0 for an on-time return', () => {
    expect(calculateFine(due, new Date('2026-12-01T10:00:00Z'), 10)).toBe(0);
  });

  it('charges per day for a late return', () => {
    expect(calculateFine(due, new Date('2026-12-04T12:00:00Z'), 10)).toBe(30);
  });

  it('rounds a partial late day up to a full day', () => {
    expect(calculateFine(due, new Date('2026-12-01T18:00:00Z'), 10)).toBe(10);
  });
});
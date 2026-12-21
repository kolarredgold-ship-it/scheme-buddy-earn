import { describe, expect, it } from 'vitest';
import { generationsLeft, quickGenerationsLeft, referralProgress } from './dashboardGenerations';
describe('dashboard generation allowances', () => {
  it('keeps one free generation per tool', () => {
    expect(generationsLeft(false, 8, 0)).toBe(1);
    expect(generationsLeft(false, 8, 1)).toBe(0);
  });
  it('uses stored Pro credits, including zero, and the existing missing-row allowance', () => {
    expect(generationsLeft(true, 0, 9)).toBe(0);
    expect(generationsLeft(true, undefined, 9)).toBe(3);
  });
  it('shows added top-up generations without resetting the current balance', () => {
    expect(generationsLeft(true, 2 + 3, 7)).toBe(5);
    expect(generationsLeft(true, 1 + 5, 7)).toBe(6);
  });
  it('keeps legacy quick-report credits separate', () => {
    expect(quickGenerationsLeft(true, 2, 8)).toBe(2);
    expect(quickGenerationsLeft(false, 0, 0)).toBe(1);
  });
});
describe('paid-referral career points', () => {
  it('adds one per distinct paid referral, not per day', () => {
    expect(referralProgress(4, 3).points).toBe(3);
  });
  it('does not count pending signups as paid points', () => {
    expect(referralProgress(10, 0)).toEqual({ points: 0, conversion: 0, eligible: false });
  });
  it('retains both eligibility thresholds', () => {
    expect(referralProgress(37, 30).eligible).toBe(true);
    expect(referralProgress(38, 30).eligible).toBe(false);
    expect(referralProgress(29, 29).eligible).toBe(false);
  });
});

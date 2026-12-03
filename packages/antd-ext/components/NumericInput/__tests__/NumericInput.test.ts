import { describe, expect, it } from 'vitest';
import { formatNumber } from '../formatNumber';

describe('formatNumber', () => {
  it('returns empty string for non-string input', () => {
    expect(formatNumber(123, undefined, 0)).toBe('');
    expect(formatNumber(null, undefined, 0)).toBe('');
    expect(formatNumber(undefined, undefined, 0)).toBe('');
  });

  it('returns empty string for empty input', () => {
    expect(formatNumber('', undefined, 0)).toBe('');
  });

  it('strips non-numeric chars (integer mode precision=0)', () => {
    expect(formatNumber('abc123', 0, 0)).toBe('123');
    expect(formatNumber('12.34', 0, 0)).toBe('1234');
  });

  it('strips non-numeric chars (decimal mode)', () => {
    expect(formatNumber('abc1.23def', undefined, 0)).toBe('1.23');
  });

  it('preserves negative sign', () => {
    expect(formatNumber('-123', undefined, 0)).toBe('-123');
    expect(formatNumber('-12.5', undefined, 0)).toBe('-12.5');
  });

  it('removes redundant leading zeroes', () => {
    expect(formatNumber('0123', undefined, 0)).toBe('123');
    expect(formatNumber('00123', undefined, 0)).toBe('123');
  });

  it('deduplicates multiple dots', () => {
    expect(formatNumber('1..2', undefined, 0)).toBe('1.2');
    expect(formatNumber('1.2.3', undefined, 0)).toBe('1.23');
  });

  // Leading dot is stripped by replace(/^\./g, ''), so '.5' becomes '5'
  it('strips leading dot', () => {
    expect(formatNumber('.5', undefined, 0)).toBe('5');
  });

  it('clamps decimal precision', () => {
    expect(formatNumber('1.2345', 2, 0)).toBe('1.23');
    expect(formatNumber('1.2', 4, 0)).toBe('1.2');
  });

  it('adds thousands separator (division=3)', () => {
    expect(formatNumber('1234567', undefined, 3)).toBe('1,234,567');
  });

  it('adds thousands separator with decimals', () => {
    expect(formatNumber('1234567.89', undefined, 3)).toBe('1,234,567.89');
  });

  it('no separator when division=0', () => {
    expect(formatNumber('1234567', undefined, 0)).toBe('1234567');
  });

  it('plain integer passes through', () => {
    expect(formatNumber('123', undefined, 0)).toBe('123');
  });

  it('treats Chinese full-width period as decimal point', () => {
    expect(formatNumber('123。', 2, 3)).toBe('123.');
    expect(formatNumber('123。5', 2, 3)).toBe('123.5');
    expect(formatNumber('1。2。3', 2, 3)).toBe('1.23');
  });
});

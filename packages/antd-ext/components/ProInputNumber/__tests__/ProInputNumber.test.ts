import { describe, expect, it } from 'vitest';
import { formatNumber } from '../ProInputNumber';

describe('formatNumber', () => {
  it('returns empty string for non-string input', () => {
    expect(formatNumber(123 as any, undefined, 0)).toBe('');
    expect(formatNumber(null as any, undefined, 0)).toBe('');
    expect(formatNumber(undefined as any, undefined, 0)).toBe('');
  });

  it('returns empty string for empty input', () => {
    expect(formatNumber('', undefined, 0)).toBe('');
  });

  it('strips non-numeric chars (integer mode fixedNumber=0)', () => {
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

  // The function uses result.replace('0', '') — replaces only the FIRST '0'
  // so '0123' → '123' but '00123' → '0123'
  it('removes single leading zero', () => {
    expect(formatNumber('0123', undefined, 0)).toBe('123');
    expect(formatNumber('00123', undefined, 0)).toBe('0123');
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

  it('adds thousands separator (devision=3)', () => {
    expect(formatNumber('1234567', undefined, 3)).toBe('1,234,567');
  });

  it('adds thousands separator with decimals', () => {
    expect(formatNumber('1234567.89', undefined, 3)).toBe('1,234,567.89');
  });

  it('no separator when devision=0', () => {
    expect(formatNumber('1234567', undefined, 0)).toBe('1234567');
  });

  it('plain integer passes through', () => {
    expect(formatNumber('123', undefined, 0)).toBe('123');
  });
});

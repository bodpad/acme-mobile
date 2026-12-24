import { formatCurrency, formatDate } from '../format';

describe('formatCurrency', () => {
  it('formats dollars with two decimals', () => {
    expect(formatCurrency(12)).toBe('$12.00');
  });

  it('rounds to cents', () => {
    expect(formatCurrency(9.999)).toBe('$10.00');
  });

  it('formats euros', () => {
    expect(formatCurrency(5.5, 'EUR')).toBe('€5.50');
  });
});

describe('formatDate', () => {
  it('prints month, day and year', () => {
    expect(formatDate('2024-03-07T10:00:00Z')).toBe('Mar 7, 2024');
  });
});

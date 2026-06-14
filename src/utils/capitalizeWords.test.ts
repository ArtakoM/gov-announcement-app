import { describe, expect, it } from 'vitest';
import { capitalizeWords } from './capitalizeWords';

describe('capitalizeWords', () => {
  it('capitalizes the first letter of each word', () => {
    expect(capitalizeWords('sunt aut facere')).toBe('Sunt Aut Facere');
  });

  it('preserves internal spacing and leaves the rest of each word untouched', () => {
    expect(capitalizeWords('a  b')).toBe('A  B');
    expect(capitalizeWords('eos USA report')).toBe('Eos USA Report');
  });

  it('handles the empty string', () => {
    expect(capitalizeWords('')).toBe('');
  });
});

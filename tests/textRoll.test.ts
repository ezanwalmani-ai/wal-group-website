import { describe, it, expect } from 'vitest';
import { TextRoll } from '../src/components/core/text-roll';
import { TextRoll as TextRollRoot } from '../components/core/text-roll';

describe('TextRoll Component Exports', () => {
  it('should export TextRoll component properly from src/components/core/text-roll', () => {
    expect(TextRoll).toBeDefined();
    expect(typeof TextRoll).toBe('function');
  });

  it('should export TextRoll component properly from root components/core/text-roll', () => {
    expect(TextRollRoot).toBeDefined();
    expect(typeof TextRollRoot).toBe('function');
    expect(TextRollRoot).toBe(TextRoll);
  });
});

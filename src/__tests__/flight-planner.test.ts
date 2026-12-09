import { describe, expect, it } from 'vitest';
import { ping } from '../flight-planner.js';

describe('ping', () => {
  it('answers pong', () => {
    expect(ping()).toBe('pong');
  });
});

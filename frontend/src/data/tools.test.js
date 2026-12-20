import { describe, it, expect } from 'vitest';
import { tools } from './tools';
describe('AI tools', () => {
  it('defines seven unique tools', () => {
    expect(tools).toHaveLength(7);
    expect(new Set(tools.map(tool => tool.id)).size).toBe(7);
  });
});

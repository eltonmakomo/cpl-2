import { describe, expect, it } from 'vitest';
import { toMilestones } from '../components/history-timeline';

describe('toMilestones', () => {
  it('pairs each year with its description, oldest first, keeping the intro', () => {
    const r = toMilestones(['CPL', 'is Zimbabwean owned.', '2022', 'New press.', '1959', 'Branch opened.']);
    expect(r.intro).toBe('CPL is Zimbabwean owned.');
    expect(r.milestones).toEqual([{ year: '1959', text: 'Branch opened.' }, { year: '2022', text: 'New press.' }]);
  });
});

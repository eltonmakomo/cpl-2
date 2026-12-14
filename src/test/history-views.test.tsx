import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { HistoryTimeline } from '../components/history-timeline';

afterEach(cleanup);

describe('history views', () => {
  it('switches a single set of milestones between timeline and grid without losing content', () => {
    render(<HistoryTimeline milestones={[{ year: '1959', text: 'Branch opened.' }, { year: '2022', text: 'New press.' }]} />);
    expect(screen.getByRole('button', { name: 'Timeline view' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Grid view' }));
    expect(screen.getByRole('button', { name: 'Grid view' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('list')).toHaveLength(1);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Branch opened.')).toBeVisible();
    expect(screen.getByText('New press.')).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Next milestones' })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Timeline view' }));
    expect(screen.getByRole('button', { name: 'Next milestones' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
});
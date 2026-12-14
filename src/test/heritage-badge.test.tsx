import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { HeritageBadge } from '../components/heritage-badge';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it('allows circular text rotation to be paused and resumed', () => {
  render(<HeritageBadge/>);
  fireEvent.click(screen.getByRole('button', { name: 'Pause circular text' }));
  expect(screen.getByRole('button', { name: 'Play circular text' })).toHaveAttribute('data-playing', 'false');
  fireEvent.click(screen.getByRole('button', { name: 'Play circular text' }));
  expect(screen.getByRole('button', { name: 'Pause circular text' })).toHaveAttribute('data-playing', 'true');
});

it('keeps circular text still by default for reduced motion', () => {
  vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
  render(<HeritageBadge/>);
  expect(screen.getByRole('button', { name: 'Play circular text' })).toHaveAttribute('data-playing', 'false');
});
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { HeritageBadge } from '../components/heritage-badge';

afterEach(cleanup);

it('follows the shared playback state without a badge control', () => {
  const { rerender } = render(<HeritageBadge playing={true}/>);
  expect(screen.getByRole('img', { name: 'Proudly Zimbabwean. Since 1959.' })).toHaveAttribute('data-playing', 'true');
  expect(screen.queryByRole('button')).toBeNull();
  rerender(<HeritageBadge playing={false}/>);
  expect(screen.getByRole('img', { name: 'Proudly Zimbabwean. Since 1959.' })).toHaveAttribute('data-playing', 'false');
});

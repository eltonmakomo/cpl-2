import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ClientLogos } from '../components/client-logos';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('Client logo motion', () => {
  it('starts automatically and can be paused and resumed', () => {
    render(<ClientLogos logos={[]}/>);
    expect(screen.getByTestId('client-logo-track')).toHaveAttribute('data-playing', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Pause logos' }));
    expect(screen.getByTestId('client-logo-track')).toHaveAttribute('data-playing', 'false');
    fireEvent.click(screen.getByRole('button', { name: 'Play logos' }));
    expect(screen.getByTestId('client-logo-track')).toHaveAttribute('data-playing', 'true');
  });

  it('does not start automatically when reduced motion is preferred', () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
    render(<ClientLogos logos={[]}/>);
    expect(screen.getByTestId('client-logo-track')).toHaveAttribute('data-playing', 'false');
    fireEvent.click(screen.getByRole('button', { name: 'Play logos' }));
    expect(screen.getByTestId('client-logo-track')).toHaveAttribute('data-playing', 'true');
  });
});
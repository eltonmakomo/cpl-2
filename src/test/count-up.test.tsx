import { act, cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CountUp } from '../components/count-up';

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe('Statistic count-up', () => {
  it.each([60, 1000, 3])('counts from zero to %i only after becoming visible', (value) => {
    let reveal = () => {};
    const disconnect = vi.fn();
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback: IntersectionObserverCallback) {
        reveal = () => callback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
      }
      observe() {}
      disconnect = disconnect;
    });
    let tick: FrameRequestCallback = () => {};
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => { tick = callback; return 1; });
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
    const { container } = render(<CountUp value={value}/>);
    const number = container.querySelector('strong');
    expect(number?.textContent).toBe('0');
    act(() => reveal());
    act(() => tick(0));
    expect(number?.textContent).toBe('0');
    act(() => tick(400));
    const middle = Number(number?.textContent?.replaceAll(',', ''));
    expect(middle).toBeGreaterThan(0);
    expect(middle).toBeLessThan(value);
    act(() => tick(1600));
    expect(number?.textContent).toBe(value.toLocaleString('en-US'));
    expect(disconnect).toHaveBeenCalled();
  });

  it('shows final values without animation for reduced motion', () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
    const animate = vi.fn();
    vi.stubGlobal('requestAnimationFrame', animate);
    const { container } = render(<CountUp value={1000} suffix="+"/>);
    expect(container.querySelector('strong')?.textContent).toBe('1,000+');
    expect(animate).not.toHaveBeenCalled();
  });
});
import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export function HeritageBadge() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPlaying(!preference.matches);
    const update = () => setPlaying(!preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  return <button type="button" className="heritage-badge" data-playing={playing}
    aria-label={playing ? 'Pause circular text' : 'Play circular text'}
    title={playing ? 'Pause circular text' : 'Play circular text'}
    onClick={() => setPlaying((current) => !current)}>
    <span className="sr-only">Proudly Zimbabwean. Since 1959.</span>
    <svg className="heritage-text" data-testid="heritage-text" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="heritage-circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"/></defs><text><textPath href="#heritage-circle" textLength="232" lengthAdjust="spacing">PROUDLY ZIMBABWEAN. SINCE 1959. • </textPath></text></svg>
    <span className="heritage-center" aria-hidden="true">CPL</span>
    {playing ? <Pause className="heritage-control" size={9} aria-hidden="true"/> : <Play className="heritage-control" size={9} aria-hidden="true"/>}
  </button>;
}
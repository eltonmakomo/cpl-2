import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export function ClientLogos({ logos }: { logos: [string, string][] }) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPlaying(!preference.matches);
    const update = () => setPlaying(!preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  return <section className="clients container" aria-label="Client brands">
    <p>THE BRANDS YOU KNOW. THE PACKAGING WE MAKE.</p>
    <div className="client-logos">
      <div className="client-logo-track" data-testid="client-logo-track" data-playing={playing}>
        {[false, true].map((duplicate) => <div className="client-logo-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
          {logos.map(([u, url]) => <img key={u} src={url} width="135" height="62" loading="lazy" alt={duplicate ? '' : u.includes('unilever') ? 'Unilever' : u.includes('nestle') ? 'Nestlé' : u.includes('surrey') ? 'Surrey' : u.includes('kefalos') ? 'Kefalos' : u.includes('irvines') ? 'Irvine’s' : 'Dandy'} />)}
        </div>)}
      </div>
    </div>
    <button className="client-logo-toggle" type="button" onClick={() => setPlaying((current) => !current)}>
      {playing ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
      {playing ? 'Pause logos' : 'Play logos'}
    </button>
  </section>;
}
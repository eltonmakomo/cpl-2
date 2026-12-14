import { Pause, Play } from 'lucide-react';

export function ClientLogos({ logos, playing, onToggle }: { logos: [string, string][]; playing: boolean; onToggle: () => void }) {

  return <section className="clients" aria-label="Client brands">
    <p>THE BRANDS YOU KNOW. THE PACKAGING WE MAKE.</p>
    <div className="client-logos">
      <div className="client-logo-track" data-testid="client-logo-track" data-playing={playing}>
        {[false, true].map((duplicate) => <div className="client-logo-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
          {logos.map(([u, url]) => <img key={u} src={url} width="135" height="62" loading="lazy" alt={duplicate ? '' : u.includes('unilever') ? 'Unilever' : u.includes('nestle') ? 'Nestlé' : u.includes('surrey') ? 'Surrey' : u.includes('kefalos') ? 'Kefalos' : u.includes('irvines') ? 'Irvine’s' : 'Dandy'} />)}
        </div>)}
      </div>
    </div>
    <button className="client-logo-toggle" type="button" aria-label={playing ? 'Pause logos' : 'Play logos'} title={playing ? 'Pause animations' : 'Play animations'} onClick={onToggle}>
      {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
    </button>
  </section>;
}
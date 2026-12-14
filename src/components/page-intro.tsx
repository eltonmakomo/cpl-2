import type { ReactNode } from 'react';
import { ArrowDownRight } from 'lucide-react';

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  actionLabel: string;
  image: { url: string };
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
};

export function PageIntro({
  eyebrow,
  title,
  description,
  actionLabel,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
}: PageIntroProps) {
  return <section className="page-intro" aria-labelledby="page-title">
    <div className="container page-intro-grid">
      <div className="page-intro-title">
        <span className="eyebrow">{eyebrow}</span>
        <h1 id="page-title">{title}</h1>
      </div>
      <div className="page-intro-side">
        <p>{description}</p>
        <a className="page-intro-action" href="#page-content">
          <span className="page-intro-action-label">{actionLabel}</span>
          <span className="page-intro-action-icon" aria-hidden="true"><ArrowDownRight size={20}/></span>
        </a>
      </div>
    </div>
    <div className="container page-intro-media">
      <img src={image.url} alt={imageAlt} width={imageWidth} height={imageHeight} loading="eager" fetchPriority="high" decoding="async"/>
    </div>
  </section>;
}

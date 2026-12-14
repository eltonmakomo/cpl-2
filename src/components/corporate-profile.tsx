import profileImage from '../assets/corporate-profile-design.jpg.asset.json';

export function CorporateProfile({ paragraphs }: { paragraphs: string[] }) {
  const missionIndex = paragraphs.indexOf('Mission Statement');
  const visionIndex = paragraphs.indexOf('Vision');
  const executiveIndex = paragraphs.indexOf('Executive Profile');
  const offerIndex = paragraphs.indexOf('What we offer:');
  const modelIndex = paragraphs.indexOf('Our Model');

  return <>
    <div className="corporate-profile-grid">
      <article className="corporate-profile-photo" aria-labelledby="executive-profile-heading">
        <img src={profileImage.url} alt="Packaging box diagrams, prototypes and drawing tools on a white desk" width="1920" height="1280" fetchPriority="high" decoding="async"/>
        <div className="corporate-profile-copy">
          <h2 id="executive-profile-heading">Executive Profile</h2>
          {paragraphs.slice(executiveIndex + 1, offerIndex).map(p => <p key={p}>{p}</p>)}
        </div>
      </article>
      <div className="corporate-profile-statements">
        <article className="corporate-statement corporate-mission" aria-labelledby="mission-heading">
          <h2 id="mission-heading">Mission Statement</h2>
          <p>{paragraphs[missionIndex + 1]}</p>
        </article>
        <article className="corporate-statement corporate-vision" aria-labelledby="vision-heading">
          <h2 id="vision-heading">Vision</h2>
          <p>{paragraphs[visionIndex + 1]}</p>
        </article>
      </div>
    </div>
    <div className="corporate-profile-details">
      <section aria-labelledby="profile-offer-heading">
        <span className="eyebrow">What we offer</span>
        <h2 id="profile-offer-heading">Product</h2>
        <ul>{paragraphs.slice(offerIndex + 2, modelIndex).map(p => <li key={p}>{p}</li>)}</ul>
      </section>
      <section aria-labelledby="profile-model-heading">
        <h2 id="profile-model-heading">Our Model</h2>
        <ul>{paragraphs.slice(modelIndex + 1, -1).map(p => <li key={p}>{p}</li>)}</ul>
        <p>{paragraphs[paragraphs.length - 1]}</p>
      </section>
    </div>
  </>;
}
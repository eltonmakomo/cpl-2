export function HeritageBadge({ playing }: { playing: boolean }) {
  return <div className="heritage-badge" data-playing={playing} role="img" aria-label="Proudly Zimbabwean. Since 1959.">
    <svg className="heritage-text" data-testid="heritage-text" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="heritage-circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"/></defs><text><textPath href="#heritage-circle" textLength="232" lengthAdjust="spacing">PROUDLY ZIMBABWEAN. SINCE 1959. • </textPath></text></svg>
    <span className="heritage-center" aria-hidden="true">CPL</span>
  </div>;
}
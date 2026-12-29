/**
 * Text wordmark placeholder for "LK CNI" until the owner supplies a logo.
 * The only place that renders the brand name as a graphic: replace the body of this
 * component with the real logo (keep the props) and nothing else needs to change.
 */
export function Wordmark({ showFullName = false }: { showFullName?: boolean }) {
  return (
    <span className="wordmark">
      <span className="wordmark__short">LK CNI</span>
      {showFullName ? (
        // Hidden below the tablet breakpoint (see components.css) where space is tight.
        <span className="wordmark__full">LK Congo Nexus International</span>
      ) : null}
    </span>
  );
}

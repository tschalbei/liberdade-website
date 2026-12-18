/**
 * Fixed, animated colour backdrop that sits behind every page.
 * The glass surfaces (cards, nav, footer) blur these colour blobs.
 */
const GlassBackdrop = () => (
  <div className="glass-backdrop" aria-hidden="true">
    <div className="blob blob-1" />
    <div className="blob blob-2" />
    <div className="blob blob-3" />
    <div className="blob blob-4" />
    <div className="grain" />
  </div>
);

export default GlassBackdrop;

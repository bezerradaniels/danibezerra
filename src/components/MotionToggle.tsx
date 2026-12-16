export function MotionToggle({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  const label = paused ? 'Retomar animações' : 'Pausar animações';
  return (
    <button className="motion-toggle" type="button" aria-label={label} title={label} onClick={onToggle}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {paused ? <path d="M8 5.5v13l10.5-6.5z" /> : <path d="M9 6v12M15 6v12" />}
      </svg>
    </button>
  );
}

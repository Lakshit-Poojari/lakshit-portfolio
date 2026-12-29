type GeometricIllustrationProps = {
  className?: string;
};

export default function GeometricIllustration({
  className = "",
}: GeometricIllustrationProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative aspect-square w-full max-w-xs ${className}`}
    >
      <div className="absolute inset-0 border border-border" />
      <div className="absolute inset-y-0 left-1/2 border-l border-border" />
      <div className="absolute inset-x-0 top-1/2 border-t border-border" />
      <div className="absolute top-0 right-0 size-1/2 border border-border-strong bg-surface" />
      <div className="absolute bottom-1/4 left-1/4 size-1/2 rounded-full border border-border-strong" />
      <div className="absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 bg-accent-decorative" />
    </div>
  );
}
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";

const colors = [
  { name: "background", className: "bg-background" },
  { name: "surface", className: "bg-surface" },
  { name: "foreground", className: "bg-foreground" },
  { name: "muted", className: "bg-muted" },
  { name: "border", className: "bg-border" },
  { name: "border-strong", className: "bg-border-strong" },
  { name: "accent", className: "bg-accent" },
  { name: "accent-decorative", className: "bg-accent-decorative" },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-content px-gutter py-section">
      <p className="font-mono text-meta text-accent">Design system preview</p>
      <h1 className="text-hero font-semibold">Think deeply.</h1>
      <h2 className="mt-8 text-section font-semibold">Section heading</h2>
      <ThemeSwitcher></ThemeSwitcher>
      <h3 className="mt-4 text-card font-medium">Card heading</h3>
      <p className="mt-4 max-w-prose">
        Body text set in DM Sans. Understanding is just as important as
        implementation.
      </p>
      <p className="mt-2 text-muted">Muted text for supporting details.</p>

      <ul className="mt-section grid grid-cols-4 gap-grid md:grid-cols-8 lg:grid-cols-12">
        {colors.map((color) => (
          <li key={color.name} className="col-span-2">
            <div
              className={`h-20 rounded-sm border border-border-strong ${color.className}`}
            />
            <p className="mt-2 font-mono text-meta">{color.name}</p>
          </li>
        ))}
      </ul>

      <label className="mt-section block">
        Focus test
        <input
          type="text"
          className="mt-2 block w-full max-w-sm rounded-sm border border-border-strong bg-background p-3"
        />
      </label>
    </main>
  );
}
import React from "react";

export default function Filters({
  types,
  selectedTypes,
  onToggle,
  onQuickTag,
}: {
  types: string[];
  selectedTypes: Set<string>;
  onToggle: (t: string) => void;
  onQuickTag?: (tag: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <div className="text-sm font-semibold">Filter by type</div>
        <div className="mt-2 flex gap-2 flex-wrap">
          {types.map((t) => {
            const active = selectedTypes.has(t);
            return (
              <button
                key={t}
                onClick={() => onToggle(t)}
                className={`px-3 py-1.5 rounded-md text-sm ${active ? "bg-accent text-accent-foreground" : "bg-background/30 text-white/80"} border border-border/40`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="text-sm font-semibold">Quick tags</div>
        <div className="mt-2 flex gap-2 flex-wrap">
          {["Pentest", "SOC 2", "Policy", "Microsoft ISV", "Odoo", "KYC"].map(
            (tag) => (
              <button
                key={tag}
                onClick={() => onQuickTag?.(tag)}
                className="px-3 py-1.5 rounded-md text-sm bg-background/30 text-white/80 border border-border/40 hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {tag}
              </button>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

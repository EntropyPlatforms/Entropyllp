import { Minus, Plus } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export function Faq({
  items,
  columns = 1,
  defaultOpen = 0,
}: {
  items: { q: string; a: string }[];
  columns?: 1 | 2;
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className={cn("grid gap-3", columns === 2 && "md:grid-cols-2")}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="rounded-2xl border border-line bg-white/60">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-semibold text-night">{item.q}</span>
              {isOpen ? (
                <Minus className="h-4 w-4 shrink-0 text-night" />
              ) : (
                <Plus className="h-4 w-4 shrink-0 text-night" />
              )}
            </button>
            {isOpen && (
              <p className="px-5 pb-5 text-sm leading-relaxed text-muted-light">{item.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

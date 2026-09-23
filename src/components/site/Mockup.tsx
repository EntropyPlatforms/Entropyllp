import { Check, Mic, Phone, Search } from "lucide-react";

import { cn } from "@/lib/utils";

/* Lightweight "screens" built from HTML so case studies have visuals
   without fabricated screenshots. */

function Laptop({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("w-full", className)}>
      <div className="overflow-hidden rounded-t-xl border-[6px] border-night bg-white">
        <div className="flex items-center gap-1.5 border-b border-line bg-bone px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-flare" />
          <span className="h-2 w-2 rounded-full bg-lilac" />
          <span className="h-2 w-2 rounded-full bg-night/30" />
        </div>
        {children}
      </div>
      <div className="mx-auto h-2.5 w-[108%] -translate-x-[4%] rounded-b-xl bg-night" />
    </div>
  );
}

function Phone_({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "w-36 overflow-hidden rounded-[22px] border-[5px] border-night bg-white",
        className,
      )}
    >
      <div className="mx-auto mt-1.5 h-1 w-10 rounded-full bg-night/30" />
      <div className="p-2.5">{children}</div>
    </div>
  );
}

function Sidebar({ items }: { items: string[] }) {
  return (
    <div className="w-1/4 border-r border-line bg-bone p-2">
      <div className="mb-2 h-2 w-12 rounded bg-night" />
      {items.map((i, n) => (
        <div
          key={i}
          className={cn(
            "mb-1.5 rounded px-1.5 py-1 text-[8px]",
            n === 0 ? "bg-lilac/60 font-medium" : "text-night/60",
          )}
        >
          {i}
        </div>
      ))}
    </div>
  );
}

function Bars({ values, accent = "bg-lilac" }: { values: number[]; accent?: string }) {
  return (
    <div className="flex h-14 items-end gap-1">
      {values.map((v, i) => (
        <span
          key={i}
          className={cn("flex-1 rounded-sm", i === values.length - 1 ? "bg-night" : accent)}
          style={{ height: `${v}%` }}
        />
      ))}
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line bg-white px-2 py-1.5">
      <div className="text-[7px] text-night/50">{label}</div>
      <div className="font-display text-[11px] font-bold text-night">{value}</div>
    </div>
  );
}

export function WorkMock({
  kind,
  className,
  compact = false,
}: {
  kind: "logistics" | "manufacturing" | "voice" | "web" | "social" | "datalens" | "sportlens";
  className?: string;
  compact?: boolean;
}) {
  const wrap = cn(
    "relative flex items-center justify-center overflow-hidden rounded-xl bg-haze",
    className,
  );

  if (kind === "logistics")
    return (
      <div className={wrap}>
        <Laptop className={cn("mx-6 mb-2 mt-6", compact ? "max-w-[280px]" : "max-w-[440px]")}>
          <div className="flex h-40">
            <Sidebar items={["Quotes", "Shipments", "Payments", "Fleet"]} />
            <div className="flex-1 p-3">
              <div className="font-display text-[11px] font-bold">New quotation</div>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                <Kpi label="Origin" value="Delhi" />
                <Kpi label="Destination" value="Mumbai" />
                <Kpi label="Cargo" value="12 t steel" />
              </div>
              <div className="mt-2 flex items-center justify-between rounded-md bg-night px-2.5 py-2 text-bone">
                <div>
                  <div className="text-[7px] text-muted-dark">AI recommended price</div>
                  <div className="font-display text-[13px] font-bold">₹ 48,200</div>
                </div>
                <span className="rounded-full bg-lilac px-2 py-0.5 text-[8px] font-medium text-night">
                  Escrow · Razorpay
                </span>
              </div>
              <Bars values={[40, 55, 45, 70, 60, 85, 90]} />
            </div>
          </div>
        </Laptop>
      </div>
    );

  if (kind === "manufacturing")
    return (
      <div className={wrap}>
        <Laptop className={cn("mx-6 mb-2 mt-6", compact ? "max-w-[280px]" : "max-w-[440px]")}>
          <div className="flex h-40">
            <Sidebar items={["Production", "Inventory", "Quotations", "Quality"]} />
            <div className="flex-1 p-3">
              <div className="flex items-center justify-between">
                <div className="font-display text-[11px] font-bold">Plant overview</div>
                <span className="text-[8px] text-night/50">This week</span>
              </div>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                <Kpi label="Units in progress" value="1,240" />
                <Kpi label="On-time dispatch" value="↑ 18%" />
                <Kpi label="Open quotations" value="36" />
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-md border border-line p-1.5">
                  <div className="text-[7px] text-night/50">Throughput</div>
                  <Bars values={[30, 50, 45, 65, 80, 75, 95]} />
                </div>
                <div className="space-y-1 rounded-md border border-line p-1.5">
                  {["Winding", "Core assembly", "Testing"].map((s, i) => (
                    <div key={s} className="flex items-center justify-between text-[8px]">
                      <span>{s}</span>
                      <span
                        className={cn("h-1.5 w-10 rounded-full", i === 2 ? "bg-flare" : "bg-lilac")}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Laptop>
      </div>
    );

  if (kind === "voice")
    return (
      <div className={wrap}>
        <div className="flex items-center gap-6 py-6">
          <Phone_>
            <div className="flex items-center gap-1.5 text-[9px] font-medium">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#25D366] text-white">
                <Phone className="h-2.5 w-2.5" />
              </span>
              Outbound · 00:42
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="rounded-lg rounded-tl-none bg-haze px-2 py-1 text-[8px]">
                नमस्ते! क्या आप इस हफ्ते INOR Fresh से खरीदारी करेंगे?
              </div>
              <div className="ml-6 rounded-lg rounded-tr-none bg-night px-2 py-1 text-[8px] text-bone">
                Haan, Thursday ko.
              </div>
              <div className="rounded-lg rounded-tl-none bg-haze px-2 py-1 text-[8px]">
                Great — kaunse products?
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1">
              {[3, 6, 10, 7, 12, 5, 9, 4].map((h, i) => (
                <span key={i} className="w-1 rounded-full bg-flare" style={{ height: h * 2 }} />
              ))}
              <Mic className="ml-auto h-3 w-3 text-night" />
            </div>
          </Phone_>
          {!compact && (
            <div className="w-40 rounded-lg border border-line bg-white p-2.5">
              <div className="eyebrow text-[8px] text-night/60">Structured record</div>
              {[
                ["Intent", "Purchase"],
                ["Day", "Thursday"],
                ["Products", "Milk, curd"],
                ["Language", "Hindi"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="mt-1.5 flex items-center justify-between border-b border-line pb-1 text-[9px]"
                >
                  <span className="text-night/50">{k}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
              <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-lilac px-2 py-0.5 text-[8px] font-medium">
                Saved to DB <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </div>
            </div>
          )}
        </div>
      </div>
    );

  if (kind === "web")
    return (
      <div className={wrap}>
        <Laptop className={cn("mx-6 mb-2 mt-6", compact ? "max-w-[280px]" : "max-w-[440px]")}>
          <div className="h-40 bg-white p-3">
            <div className="flex items-center justify-between">
              <div className="font-serif text-[12px] italic">Om Astrology</div>
              <div className="flex gap-2 text-[7px] text-night/60">
                <span>Services</span>
                <span>About</span>
                <span className="rounded-full bg-flare px-1.5 py-0.5 font-medium text-white">
                  Book
                </span>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <div className="font-display text-[14px] font-bold leading-tight">
                  Guidance you can book in a minute.
                </div>
                <div className="mt-1 text-[7px] text-night/60">
                  Online consultations · Local search optimised
                </div>
                <div className="mt-2 inline-block rounded-full bg-night px-2 py-1 text-[7px] text-bone">
                  Book consultation →
                </div>
              </div>
              <div className="rounded-md border border-line p-2">
                <div className="text-[7px] font-medium">Consultation request</div>
                {["Name", "Phone", "Preferred slot"].map((f) => (
                  <div
                    key={f}
                    className="mt-1 h-3.5 rounded border border-line bg-bone px-1 text-[6px] text-night/40"
                  >
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Laptop>
      </div>
    );

  if (kind === "social")
    return (
      <div className={wrap}>
        <div className="flex items-center gap-5 py-6">
          {!compact && (
            <div className="rounded-lg border border-line bg-white p-2.5">
              <div className="eyebrow text-[8px] text-night/60">n8n workflow</div>
              <div className="mt-2 flex items-center gap-1.5">
                {["Trends", "LLM", "Image", "Post"].map((n, i) => (
                  <div key={n} className="flex items-center gap-1.5">
                    <span
                      className={cn(
                        "rounded-md px-2 py-1 text-[8px] font-medium",
                        i === 3 ? "bg-flare" : "bg-haze",
                      )}
                    >
                      {n}
                    </span>
                    {i < 3 && <span className="h-px w-3 bg-night/40" />}
                  </div>
                ))}
              </div>
              <div className="mt-2 text-[8px] text-night/60">Runs daily · 09:00 IST</div>
            </div>
          )}
          <Phone_>
            <div className="flex items-center gap-1.5 text-[9px] font-semibold">
              <span className="h-4 w-4 rounded-full bg-lilac" /> textile.brand
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1">
              {[..."abcdefghi"].map((k, i) => (
                <span
                  key={k}
                  className={cn(
                    "aspect-square rounded-sm",
                    i % 4 === 0 ? "bg-night" : i % 3 === 0 ? "bg-flare" : "bg-lilac/70",
                  )}
                />
              ))}
            </div>
            <div className="mt-2 text-[8px] text-night/60">Scheduled: 3 posts</div>
          </Phone_>
        </div>
      </div>
    );

  if (kind === "datalens")
    return (
      <div className={wrap}>
        <Laptop className={cn("mx-6 mb-2 mt-6", compact ? "max-w-[280px]" : "max-w-[440px]")}>
          <div className="flex h-40">
            <div className="w-1/3 border-r border-line bg-bone p-2">
              <div className="mb-1.5 text-[8px] font-medium">sales_q3.xlsx</div>
              <div className="grid grid-cols-3 gap-px bg-line">
                {Array.from({ length: 18 }).map((_, i) => (
                  <span key={i} className={cn("h-3 bg-white", i < 3 && "bg-haze")} />
                ))}
              </div>
            </div>
            <div className="flex-1 p-3">
              <div className="flex items-center gap-1.5 rounded-full border border-line px-2 py-1 text-[8px] text-night/70">
                <Search className="h-2.5 w-2.5" /> Which region grew fastest last quarter?
              </div>
              <div className="mt-2 grid grid-cols-[1fr_auto] gap-2">
                <div className="rounded-md border border-line p-1.5">
                  <div className="text-[7px] text-night/50">Revenue by region</div>
                  <Bars values={[40, 60, 50, 90]} />
                </div>
                <div className="w-24 rounded-md bg-night p-2 text-[8px] text-bone">
                  <span className="text-lilac">DataLens:</span> West grew 32% — driven by two new
                  distributors.
                </div>
              </div>
            </div>
          </div>
        </Laptop>
      </div>
    );

  // sportlens
  return (
    <div className={wrap}>
      <div className="flex items-center gap-6 py-6">
        <Phone_>
          <div className="text-[9px] font-semibold">SportLens</div>
          <div className="mt-2 flex h-20 items-center justify-center rounded-md bg-haze">
            <svg viewBox="0 0 60 90" className="h-16" aria-hidden>
              <path
                d="M30 4c12 0 20 10 20 26 0 12-6 22-6 34 0 10-4 22-14 22S16 74 16 64c0-12-6-22-6-34C10 14 18 4 30 4z"
                fill="none"
                stroke="#071a3f"
                strokeWidth="1.5"
              />
              <path d="M12 40h36M14 56h32" stroke="#1f5be0" strokeWidth="1" strokeDasharray="2 2" />
            </svg>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-md bg-night px-2 py-1.5 text-bone">
            <span className="text-[8px]">Compatibility</span>
            <span className="font-display text-[12px] font-bold text-lilac">87%</span>
          </div>
          <div className="mt-1.5 text-[7px] text-night/60">
            Wide forefoot · medium arch · size up ½
          </div>
        </Phone_>
        {!compact && (
          <div className="w-40 space-y-1.5 rounded-lg border border-line bg-white p-2.5">
            <div className="eyebrow text-[8px] text-night/60">Fit report</div>
            {[
              ["Width", "Good"],
              ["Arch support", "Good"],
              ["Toe box", "Tight"],
              ["Heel lock", "Good"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex items-center justify-between border-b border-line pb-1 text-[9px]"
              >
                <span className="text-night/50">{k}</span>
                <span className={cn("font-medium", v === "Tight" && "text-flare")}>{v}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

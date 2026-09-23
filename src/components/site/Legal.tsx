import { FooterMinimal } from "./Footer";
import { useReveal } from "./motion";
import { Nav } from "./Nav";

export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: [string, string][];
}) {
  useReveal();
  return (
    <div className="flex min-h-screen flex-col bg-bone">
      <Nav />
      <main className="container-x flex-1 py-14">
        <div className="mx-auto max-w-2xl">
          <span className="eyebrow text-muted-light">Last updated {updated}</span>
          <h1 className="mt-3 text-[40px]">{title}</h1>
          {sections.map(([h, p]) => (
            <section key={h} className="mt-8">
              <h2 className="text-[22px]">{h}</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-night/80">{p}</p>
            </section>
          ))}
        </div>
      </main>
      <FooterMinimal />
    </div>
  );
}

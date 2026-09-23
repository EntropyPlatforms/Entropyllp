import { ButtonA, ButtonLink } from "./ui";
import { WHATSAPP } from "@/lib/site";

export function CtaBand({
  eyebrow = "Let's build",
  title = "Have something to build?",
  text = "Tell us where you are. We'll tell you honestly if we're the right fit.",
  secondary = "whatsapp",
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
  secondary?: "whatsapp" | "call" | "none";
}) {
  return (
    <section className="bg-flare text-white">
      <div className="container-x flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:py-12">
        <div className="lg:max-w-md">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="mt-2 text-[32px] sm:text-[40px]">{title}</h2>
        </div>
        <div className="hidden h-14 w-px bg-white/30 lg:block" />
        <p className="max-w-xs text-sm leading-relaxed text-white/85">{text}</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/contact" variant="night" arrow>
            Start a project
          </ButtonLink>
          {secondary === "whatsapp" && (
            <ButtonA href={WHATSAPP} target="_blank" rel="noreferrer" variant="outline-dark">
              WhatsApp us
            </ButtonA>
          )}
          {secondary === "call" && (
            <ButtonLink to="/contact" variant="outline-dark">
              Book a call
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}

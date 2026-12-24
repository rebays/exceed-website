import Link from "next/link";
import { ArrowRight, Car, CodeXml, Hammer, Palette, Printer, Signpost, type LucideIcon } from "lucide-react";
import ProjectMedia from "@/components/ProjectMedia";
import { Container, Reveal, Section, SectionHeading } from "@/components/ui";
import { services, type ServiceIcon } from "@/lib/content";

const ICONS: Record<ServiceIcon, LucideIcon> = {
  brand: Palette,
  signage: Signpost,
  wrap: Car,
  software: CodeXml,
  print: Printer,
  fabrication: Hammer,
};

/**
 * What we do, as panels that stack while you scroll — the same layout and size as "What we've done" (Work.tsx).
 * A service with `media` (lib/content.ts) fills its panel with that photo or video.
 * The Solutions page reuses it without the link back to itself.
 */
export default function Services({ showSolutionsLink = true }: { showSolutionsLink?: boolean }) {
  return (
    <Section id="services" className={showSolutionsLink ? "pb-0! md:pb-0!" : ""}>
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title="Build the brand. Then give it somewhere to live."
        />
      </Container>

      <div className="mx-auto max-w-[1400px] px-3 md:px-6">
        {services.map((service, idx) => {
          const Icon = ICONS[service.icon];
          return (
            <article
              key={service.title}
              className="sticky mb-6 md:mb-10 bg-black h-[78svh] min-h-[520px] rounded-[28px] md:rounded-[36px] overflow-hidden border border-border shadow-[0_-30px_80px_rgba(0,0,0,0.6)]"
              style={{ top: `calc(5rem + ${idx * 1.25}rem)` }}
            >
              {service.media ? (
                <>
                  <ProjectMedia media={service.media} sizes="(min-width: 1400px) 1400px, 100vw" />
                  {/* Same darkening as the Work panels, so the text stays readable over any photo. */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
                </>
              ) : (
                <>
                  {/* No photography yet: a soft brand glow and an oversized outline icon carry the panel. */}
                  <div
                    aria-hidden
                    className="absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full blur-[100px] opacity-30"
                    style={{ background: "radial-gradient(closest-side, #0cb0d0, rgba(80,114,231,0.5), transparent)" }}
                  />
                  <Icon
                    aria-hidden
                    className="absolute right-6 top-6 md:right-14 md:top-12 w-20 h-20 sm:w-28 sm:h-28 md:w-44 md:h-44 text-primary/15"
                    strokeWidth={1}
                  />
                </>
              )}

              <div className="absolute inset-x-0 bottom-0 p-8 md:p-14 flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8">
                <div className="max-w-2xl">
                  <span className="mb-5 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-3xl md:text-5xl text-foreground">{service.title}</h3>
                  <p className="mt-4 text-base md:text-lg text-foreground/70 max-w-xl">{service.desc}</p>
                </div>
                <span className="eyebrow text-foreground/50 shrink-0">
                  {String(idx + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {showSolutionsLink && (
        <Container className="py-24 md:py-32">
          <Reveal className="flex justify-center">
            <Link
              href="/solutions"
              className="group inline-flex items-center gap-2 text-primary text-lg hover:underline underline-offset-4"
            >
              Explore all solutions
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </Container>
      )}
    </Section>
  );
}

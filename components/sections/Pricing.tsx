"use client";

import { useCallback, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button, Container, Reveal, Section, SectionHeading, TiltCard } from "@/components/ui";
import { CUSTOM_TIER, QuoteWizard } from "@/components/sections/QuoteWizard";
import { serviceTracks, tiers, type ServiceTrack } from "@/lib/content";

/** Two-option segmented pill; the highlight slides between halves. */
function TrackToggle({ value, onChange }: { value: ServiceTrack; onChange: (track: ServiceTrack) => void }) {
  const activeIndex = serviceTracks.findIndex((t) => t.id === value);

  return (
    <div
      role="group"
      aria-label="Service track"
      className="relative grid grid-cols-2 rounded-full border border-border bg-[#111111] p-1"
    >
      <span
        aria-hidden
        className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-primary transition-transform duration-500 ease-out-expo motion-reduce:transition-none"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {serviceTracks.map((track) => {
        const active = track.id === value;
        return (
          <button
            key={track.id}
            type="button"
            onClick={() => onChange(track.id)}
            aria-pressed={active}
            className={`relative h-10 px-1.5 min-[400px]:px-2 sm:px-6 rounded-full text-xs tracking-tight min-[400px]:tracking-normal min-[400px]:text-[13px] sm:text-sm font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              active ? "text-black" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {track.label}
          </button>
        );
      })}
    </div>
  );
}

export default function Pricing() {
  const [track, setTrack] = useState<ServiceTrack>(serviceTracks[0].id);
  const [quote, setQuote] = useState<{ track: ServiceTrack; tier: string } | null>(null);
  const close = useCallback(() => setQuote(null), []);

  // Every track has the same tiers in the same order; names and highlight come from the active one.
  const cards = tiers[track];

  return (
    <Section id="pricing" className="scroll-mt-12">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="The right scope builds the right work."
          lead="Every quote is scoped to the project before anything moves. No hidden overages."
          className="mb-8! md:mb-10!"
        />

        <Reveal className="flex justify-center mb-16 md:mb-24">
          <TrackToggle value={track} onChange={setTrack} />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((tier, idx) => (
            <Reveal key={tier.name} delay={idx * 100}>
              <TiltCard
                max={4}
                // lg:px-9 (4px under p-10) is the slack the longest bullet needs to stay on one line on desktop.
                className={`p-8 md:p-10 lg:px-9 flex flex-col ${tier.featured ? "ring-1 ring-primary/60 shadow-[0_0_80px_-20px_rgba(12,176,208,0.45)]" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl text-foreground">{tier.name}</h3>
                  {tier.featured && <span className="eyebrow text-primary">Popular</span>}
                </div>

                {/* Both tracks share one grid cell so the card keeps the taller one's height and never jumps. */}
                <div className="grid flex-1">
                  {serviceTracks.map(({ id }) => {
                    const t = tiers[id][idx];
                    const active = id === track;
                    return (
                      <div
                        key={id}
                        aria-hidden={!active}
                        className={`[grid-area:1/1] flex flex-col transition-[opacity,visibility] duration-300 motion-reduce:transition-none ${
                          active ? "opacity-100" : "opacity-0 invisible"
                        }`}
                      >
                        <p className="mt-3 text-muted-foreground md:min-h-12">{t.desc}</p>
                        <ul className="mt-8 flex flex-col gap-4 flex-1 border-t border-border pt-8">
                          {t.features.map((feature) => (
                            <li key={feature} className="flex items-center gap-3 text-foreground/90">
                              <Check className="w-4 h-4 text-primary shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                <Button
                  onClick={() => setQuote({ track, tier: tier.name })}
                  variant={tier.featured ? "primary" : "secondary"}
                  className="mt-10 w-full relative"
                >
                  Get a quote
                </Button>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Escape hatch for work that fits none of the tiers; deliberately quieter than a card. */}
        <Reveal delay={300} className="mt-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 md:gap-10 rounded-[28px] border border-border bg-white/[0.02] px-6 py-6 md:px-10 md:py-7 text-center md:text-left transition-colors duration-300 hover:border-primary/30">
            <p className="text-muted-foreground leading-relaxed max-w-2xl">
              Not listed here? Tell us what you need.
            </p>
            <button
              type="button"
              onClick={() => setQuote({ track, tier: CUSTOM_TIER })}
              className="group/custom shrink-0 self-center inline-flex items-center gap-2 h-11 px-6 rounded-full border border-border text-[15px] font-medium text-foreground transition-all duration-300 hover:border-primary/60 hover:text-primary hover:shadow-[0_0_40px_-12px_rgba(12,176,208,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Request a custom scope
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/custom:translate-x-0.5" />
            </button>
          </div>
        </Reveal>
      </Container>

      {quote && (
        <QuoteWizard key={`${quote.track}-${quote.tier}`} onClose={close} initialTier={quote.tier} track={quote.track} />
      )}
    </Section>
  );
}

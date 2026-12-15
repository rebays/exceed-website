import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectMedia from "@/components/ProjectMedia";
import { Container, Reveal, Section, SectionHeading } from "@/components/ui";
import { projects } from "@/lib/content";

/** Full-bleed project panels that stack on top of each other as you scroll, each titled by its service tags. */
export default function Work() {
  const shown = projects.slice(0, 4);

  return (
    <Section id="work" className="pb-0! md:pb-0!">
      <Container>
        <SectionHeading eyebrow="What we've done" title="Built for the street, the screen and the stadium." />
      </Container>

      <div className="mx-auto max-w-[1400px] px-3 md:px-6">
        {shown.map((project, idx) => (
          <article
            key={idx}
            className="sticky mb-6 md:mb-10 bg-black h-[78svh] min-h-[520px] rounded-[28px] md:rounded-[36px] overflow-hidden border border-border shadow-[0_-30px_80px_rgba(0,0,0,0.6)]"
            style={{ top: `calc(5rem + ${idx * 1.25}rem)` }}
          >
            <ProjectMedia media={project.media} sizes="(min-width: 1400px) 1400px, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />

            <div className="absolute inset-x-0 bottom-0 p-8 md:p-14 flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-2xl">
                {/* Styled like the old tag line (teal, uppercase, wide letter-spacing), but bold and larger. */}
                <h3 className="text-lg md:text-2xl font-bold uppercase tracking-[0.2em] text-primary leading-snug">
                  {project.tags.join(" · ")}
                </h3>
              </div>
              <span className="eyebrow text-foreground/50 shrink-0">
                {String(idx + 1).padStart(2, "0")} / {String(shown.length).padStart(2, "0")}
              </span>
            </div>
          </article>
        ))}
      </div>

      <Container className="py-24 md:py-32">
        <Reveal className="flex justify-center">
          <Link href="/portfolio" className="group inline-flex items-center gap-2 text-primary text-lg hover:underline underline-offset-4">
            All projects
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}

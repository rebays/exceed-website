import { ReactNode } from "react";
import { TiltCard } from "./tilt-card";

interface ContentCardProps {
  /** Optional media band across the top (e.g. a project photo). */
  media?: ReactNode;
  /** Optional small line above the title, such as an icon. */
  meta?: ReactNode;
  /** The card's main text; pass an element to style it (e.g. bold). */
  title: ReactNode;
  /** Optional muted line under the title. */
  description?: string;
}

/**
 * The card used for projects on the Work page: same surface, radius, padding,
 * hover accent and type scale as the rest of the site.
 */
export function ContentCard({ media, meta, title, description }: ContentCardProps) {
  return (
    <TiltCard
      max={4}
      className="flex flex-col transition-[transform,border-color] duration-500 hover:border-primary/40"
    >
      {media && (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
          <div className="absolute inset-0 transition-transform duration-[1.5s] ease-out-expo group-hover/tilt:scale-105">
            {media}
          </div>
        </div>
      )}
      <div className="relative flex flex-col flex-1 p-7 md:p-8">
        {meta && <div className="mb-5">{meta}</div>}
        <h3 className="text-xl md:text-2xl text-foreground">{title}</h3>
        {description && <p className="mt-2 text-muted-foreground leading-relaxed">{description}</p>}
      </div>
    </TiltCard>
  );
}

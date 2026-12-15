import ProjectMedia from "@/components/ProjectMedia";
import { ContentCard } from "@/components/ui";
import type { projects } from "@/lib/content";

/** A project as proof of delivery: its photo, titled in bold by every service it used. */
export default function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <ContentCard
      media={<ProjectMedia media={project.media} sizes="(min-width: 768px) 600px, 100vw" />}
      title={
        <span className="block text-base md:text-lg font-bold uppercase tracking-[0.2em] text-primary leading-snug">
          {project.tags.join(" · ")}
        </span>
      }
    />
  );
}

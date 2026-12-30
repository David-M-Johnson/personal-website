import type { Metadata } from "next";
import { ProjectsGallery } from "../../components/projects/projects-gallery";
import { projects } from "../../content/projects";
import { getProjectImageForSlug } from "../../lib/project-images";

export const metadata: Metadata = {
  title: "Projects - David McQueston Johnson"
};

export default async function ProjectsPage() {
  const items = await Promise.all(
    projects.map(async (project) => {
      const image = await getProjectImageForSlug(project.slug);
      return {
        ...project,
        imageSrc: image?.src ?? project.imageSrc
      };
    })
  );

  return (
    <section className="page-shell mx-auto w-full max-w-[90rem] px-4 py-5 md:px-8 md:py-8">
      <ProjectsGallery items={items} />
    </section>
  );
}

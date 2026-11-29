import { categoryLabel, type Project } from "@/data/portfolio";

/** Kategori utama proyek, diikuti kategori tambahan (bila ada) dengan warna lebih redup. */
export function CategoryLabels({ project }: { project: Project }) {
  return (
    <>
      {categoryLabel[project.category]}
      {project.also?.map((id) => (
        <span key={id} className="text-muted">
          {" · "}
          {categoryLabel[id]}
        </span>
      ))}
    </>
  );
}

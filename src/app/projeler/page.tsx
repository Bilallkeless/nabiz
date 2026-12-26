import Link from "next/link";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <Link href="/gorevlerim" className="text-sm text-blue-600 underline">
        Görevlerim
      </Link>
      <h1 className="mb-6 text-2xl font-bold">Projeler</h1>
      <ul className="flex flex-col gap-3">
        {projects.map((project) => (
          <li key={project.id} className="rounded border p-4">
            <Link
              href={`/projeler/${project.id}`}
              className="font-semibold hover:underline"
            >
              {project.name}
            </Link>

            <p className="text-sm text-zinc-600">{project.clientName}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

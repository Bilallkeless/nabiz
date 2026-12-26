import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";

export async function generateStaticParams() {
  return projects.map((project) => ({ id: String(project.id) }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((project) => project.id === Number(id));
  if (project === undefined) {
    notFound();
  }
  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <Link href="/projeler" className="text-sm text-blue-600 underline">
        ← Projeler
      </Link>
      <h1 className="mb-6 text-2xl font-bold">{project.name}</h1>
      <p className="text-sm text-zinc-600">Müşteri: {project.clientName}</p>
    </main>
  );
}

import { TaskList } from "@/components/TaskList";
import Link from "next/link";

// Şimdilik örnek veri. Faz 3'te veritabanından gelecek.
const tasks = [
  {
    id: 1,
    title: "Ana sayfa tasarımı",
    projectName: "Sulax web sitesi",
    dueDate: "22.12.2026",
    status: "yapılıyor",
  },
  {
    id: 2,
    title: "İletişim formu API'si",
    projectName: "Okito",
    status: "bekliyor",
  },
  {
    id: 3,
    title: "Hız optimizasyonu",
    projectName: "Sulax web sitesi",
    dueDate: "30.12.2026",
    status: "tamamlandı",
  },
];

export default function MyTasksPage() {
  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <Link href="/projeler" className="text-sm text-blue-600 underline">
        Projeler
      </Link>
      <h1 className="mb-6 text-2xl font-bold">Görevlerim</h1>
      <TaskList initialTasks={tasks} />
    </main>
  );
}

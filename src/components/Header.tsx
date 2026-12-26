import Link from "next/link";

export function Header() {
  return (
    <header className="border-b">
      <nav className="mx-auto flex max-w-2xl items-center gap-6 p-4">
        <Link href="/" className="font-bold">
          Nabız
        </Link>
        <Link href="/gorevlerim" className="text-sm hover:underline">
          Görevlerim
        </Link>
        <Link href="/projeler" className="text-sm hover:underline">
          Projeler
        </Link>
      </nav>
    </header>
  );
}

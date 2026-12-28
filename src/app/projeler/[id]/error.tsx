"use client";

export default function Error({ retry }: { retry: () => void }) {
  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <h2 className="text-lg font-semibold">Bir şeyler ters gitti.</h2>
      <button onClick={retry} className="mt-4 rounded border px-3 py-1 text-sm">
        Tekrar dene
      </button>
    </main>
  );
}

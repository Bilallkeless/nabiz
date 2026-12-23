"use client";

import { useState } from "react";

type TaskStatusProps = {
  initialStatus: string;
};

export function TaskStatus({ initialStatus }: TaskStatusProps) {
  const [status, setStatus] = useState(initialStatus);

  const isDone = status === "tamamlandı";

  return (
    <div className="mt-3 flex items-center gap-3">
      <span className="text-sm">Durum: {status}</span>
      <button
        className="rounded border px-3 py-1 text-sm"
        onClick={() => setStatus(isDone ? "bekliyor" : "tamamlandı")}
      >
        {isDone ? "Geri al" : "Tamamla"}
      </button>
    </div>
  );
}

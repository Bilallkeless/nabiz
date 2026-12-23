"use client";

import { useState } from "react";

type TaskStatusProps = {
  initialStatus: string;
};

export function TaskStatus({ initialStatus }: TaskStatusProps) {
  const [status, setStatus] = useState(initialStatus);

  return (
    <label className="mt-3 flex items-center gap-3 text-sm">
      Durum:
      <select
        className="rounded border px-2 py-1 text-sm"
        value={status}
        onChange={(event) => setStatus(event.target.value)}
      >
        <option value="bekliyor">Bekliyor</option>
        <option value="yapılıyor">Yapılıyor</option>
        <option value="tamamlandı">Tamamlandı</option>
      </select>
    </label>
  );
}

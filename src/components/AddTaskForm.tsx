import { useState } from "react";

type AddTaskFormProps = {
  onAdd: (newTitle: string) => void;
};

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (trimmedTitle === "") {
      return;
    }
    onAdd(trimmedTitle);
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
      <input
        className="flex-1 rounded border px-2 py-1 text-sm"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Yeni görev başlığı"
        aria-label="Yeni görev başlığı"
      />
      <button type="submit" className="rounded border px-3 py-1 text-sm">
        Ekle
      </button>
    </form>
  );
}

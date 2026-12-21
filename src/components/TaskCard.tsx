type TaskCardProps = {
  title: string;
  assignee: string;
  dueDate?: string;
};

export function TaskCard({
  title,
  assignee,
  dueDate = "belirtilmemiş",
}: TaskCardProps) {
  return (
    <div className="rounded-lg border border-zinc-200 p-4">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-zinc-600">Sorumlu: {assignee}</p>
      <p className="text-sm text-zinc-500">Son tarih: {dueDate}</p>
    </div>
  );
}

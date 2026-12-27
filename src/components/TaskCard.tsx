import { TaskStatus } from "@/components/TaskStatus";
import { Status } from "@/components/TaskList";

type TaskCardProps = {
  title: string;
  projectName?: string;
  assignee?: string;
  dueDate?: string;
  status: Status;
  onStatusChange: (newStatus: Status) => void;
};

export function TaskCard({
  title,
  projectName,
  assignee,
  dueDate,
  status,
  onStatusChange,
}: TaskCardProps) {
  return (
    <div className="rounded-lg border border-zinc-200 p-4">
      <h3 className="font-semibold">{title}</h3>
      {projectName && (
        <p className="text-sm text-zinc-600">Proje: {projectName}</p>
      )}
      {assignee && <p className="text-sm text-zinc-600">Sorumlu: {assignee}</p>}
      {dueDate && <p className="text-sm text-zinc-500">Son tarih: {dueDate}</p>}
      <TaskStatus status={status} onStatusChange={onStatusChange} />
    </div>
  );
}

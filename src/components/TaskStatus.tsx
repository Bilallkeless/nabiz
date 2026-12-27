import { Status } from "@/components/TaskList";

type TaskStatusProps = {
  status: Status;
  onStatusChange: (newStatus: Status) => void;
};

export function TaskStatus({ status, onStatusChange }: TaskStatusProps) {
  return (
    <label className="mt-3 flex items-center gap-3 text-sm">
      Durum:
      <select
        className="rounded border px-2 py-1 text-sm"
        value={status}
        onChange={(event) => onStatusChange(event.target.value as Status)}
      >
        <option value="bekliyor">Bekliyor</option>
        <option value="yapılıyor">Yapılıyor</option>
        <option value="tamamlandı">Tamamlandı</option>
      </select>
    </label>
  );
}

"use client";

import { useState } from "react";
import { TaskCard } from "@/components/TaskCard";

export type Task = {
  id: number;
  title: string;
  projectName?: string;
  dueDate?: string;
  status: string;
};

type TaskListProps = {
  initialTasks: Task[];
};

export function TaskList({ initialTasks }: TaskListProps) {
  const [tasks, setTasks] = useState(initialTasks);

  function changeStatus(id: number, newStatus: string) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task,
      ),
    );
  }

  const doneCount = tasks.filter((task) => task.status === "tamamlandı").length;

  return (
    <>
      <p className="mb-4 text-sm text-zinc-600">
        Tamamlanan: {doneCount} / {tasks.length}
      </p>
      <div className="flex flex-col gap-4">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            title={task.title}
            projectName={task.projectName}
            dueDate={task.dueDate}
            status={task.status}
            onStatusChange={(newStatus) => changeStatus(task.id, newStatus)}
          />
        ))}
      </div>
    </>
  );
}

"use client";

import { useState, useEffect } from "react";
import { TaskCard } from "@/components/TaskCard";
import { AddTaskForm } from "@/components/AddTaskForm";

export type Status = "bekliyor" | "yapılıyor" | "tamamlandı";

export type Task = {
  id: number;
  title: string;
  projectName?: string;
  dueDate?: string;
  status: Status;
};

type TaskListProps = {
  initialTasks: Task[];
};

export function TaskList({ initialTasks }: TaskListProps) {
  const [tasks, setTasks] = useState(initialTasks);

  function changeStatus(id: number, newStatus: Status) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task,
      ),
    );
  }

  function addTask(title: string) {
    setTasks([...tasks, { id: Date.now(), title: title, status: "bekliyor" }]);
  }

  const doneCount = tasks.filter((task) => task.status === "tamamlandı").length;

  const hasChanges = tasks !== initialTasks;
  useEffect(() => {
    if (!hasChanges) {
      return;
    }

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
    }

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasChanges]);

  return (
    <>
      <AddTaskForm onAdd={addTask} />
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

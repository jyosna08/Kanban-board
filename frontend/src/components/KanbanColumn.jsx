import { useState } from "react";
import TaskCard from "./TaskCard";

function KanbanColumn({
  status,
  title,
  tasks,
  onMoveTask,
  onDropTask,
  onDragStartTask,
}) {
  const [isOver, setIsOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (!isOver) setIsOver(true);
  };

  const handleDragLeave = () => {
    setIsOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsOver(false);
    const rawId = e.dataTransfer.getData("text/plain");
    const taskId = Number(rawId);
    if (!Number.isNaN(taskId) && taskId > 0) {
      onDropTask(taskId, status);
    }
  };

  return (
    <section
      aria-label={`${title} column`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`rounded-lg border p-3.5 flex flex-col gap-3 min-h-[360px] transition-colors ${
        isOver
          ? "border-neutral-500 bg-neutral-900/90"
          : "border-neutral-800 bg-neutral-900"
      }`}
    >
      <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
        <h2 className="text-sm font-semibold tracking-wide text-neutral-200">
          {title}
        </h2>
        <span className="rounded-full border border-neutral-700 bg-neutral-950 px-2.5 py-0.5 text-xs font-medium text-neutral-300">
          {tasks.length}
        </span>
      </div>

      <div className="space-y-2.5 flex-1">
        {tasks.length === 0 ? (
          <div className="rounded-md border border-dashed border-neutral-800 p-4 text-center text-xs text-neutral-500">
            No tasks in {title}
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onMoveTask={onMoveTask}
              onDragStartTask={onDragStartTask}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default KanbanColumn;
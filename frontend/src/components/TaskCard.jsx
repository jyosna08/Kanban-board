const ALLOWED_ACTIONS = {
  TODO: [{ targetStatus: "IN_PROGRESS", label: "Start Progress" }],
  IN_PROGRESS: [
    { targetStatus: "TODO", label: "Move to To Do" },
    { targetStatus: "DONE", label: "Mark Done" },
  ],
  DONE: [{ targetStatus: "IN_PROGRESS", label: "Reopen" }],
};

function TaskCard({ task, onMoveTask, onDragStartTask }) {
  const actions = ALLOWED_ACTIONS[task.status] || [];

  const handleDragStart = (e) => {
    e.dataTransfer.setData("text/plain", String(task.id));
    e.dataTransfer.effectAllowed = "move";
    if (onDragStartTask) {
      onDragStartTask(task.id);
    }
  };

  return (
    <article
      draggable
      onDragStart={handleDragStart}
      className="rounded-lg border border-neutral-800 bg-neutral-950 p-3.5 space-y-3 cursor-grab active:cursor-grabbing"
    >
      <div className="space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-medium text-neutral-100 break-words">
            {task.title}
          </h3>
          <span className="text-[11px] text-neutral-500 shrink-0">
            #{task.id}
          </span>
        </div>

        {task.updatedAt && (
          <p className="text-[11px] text-neutral-500">
            Updated: {new Date(task.updatedAt).toLocaleTimeString()}
          </p>
        )}
      </div>

      {actions.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1 border-t border-neutral-800/80">
          {actions.map((action) => (
            <button
              key={action.targetStatus}
              type="button"
              onClick={() => onMoveTask(task.id, action.targetStatus)}
              className="rounded-md border border-neutral-700 bg-neutral-900 px-2.5 py-1 text-xs font-medium text-neutral-200 hover:border-neutral-500 hover:bg-neutral-800"
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </article>
  );
}

export default TaskCard;
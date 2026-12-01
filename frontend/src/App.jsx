import { useEffect, useState } from "react";
import {
  createTaskApi,
  fetchTasks,
  updateTaskStatusApi,
} from "./api/tasksApi";
import KanbanColumn from "./components/KanbanColumn";
import TaskForm from "./components/TaskForm";

const COLUMNS = [
  { status: "TODO", title: "To Do" },
  { status: "IN_PROGRESS", title: "In Progress" },
  { status: "DONE", title: "Done" },
];

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorBanner, setErrorBanner] = useState("");
  const [draggedTaskId, setDraggedTaskId] = useState(null);

  const loadTasks = async () => {
    setLoading(true);
    setErrorBanner("");
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setErrorBanner(err.message || "Could not load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreateTask = async (title) => {
    setErrorBanner("");
    try {
      const created = await createTaskApi(title);
      setTasks((prev) => [...prev, created]);
      return created;
    } catch (err) {
      setErrorBanner(err.message || "Could not create task");
      return null;
    }
  };

  const handleMoveTask = async (taskId, nextStatus) => {
    const existingTask = tasks.find((t) => t.id === taskId);
    if (!existingTask || existingTask.status === nextStatus) {
      return;
    }

    setErrorBanner("");
    const previousTasks = tasks;

    // Optimistic update
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? { ...t, status: nextStatus, updatedAt: new Date().toISOString() }
          : t
      )
    );

    try {
      const updatedFromServer = await updateTaskStatusApi(taskId, nextStatus);
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? updatedFromServer : t))
      );
    } catch (err) {
      // Rollback to previous state when API rejects move (422, 409, 404, 400)
      setTasks(previousTasks);
      setErrorBanner(err.message || "Move rejected");
    }
  };

  const handleDropTask = async (taskId, targetStatus) => {
    const idToMove = taskId || draggedTaskId;
    setDraggedTaskId(null);
    if (!idToMove) return;
    await handleMoveTask(idToMove, targetStatus);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="border-b border-neutral-800 pb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-100">
              Kanban Board
            </h1>
            <p className="text-sm text-neutral-400 mt-1">
              Rules: TODO → IN_PROGRESS → DONE, IN_PROGRESS → TODO, DONE → IN_PROGRESS (Max 3 In Progress).
            </p>
          </div>
          <div className="text-xs text-neutral-400">
            Total Tasks: <span className="font-semibold text-neutral-200">{tasks.length}</span>
          </div>
        </header>

        <TaskForm
          onCreateTask={handleCreateTask}
          onClearError={() => setErrorBanner("")}
        />

        {errorBanner && (
          <div
            role="alert"
            className="rounded-lg border border-red-500/50 bg-neutral-900 px-4 py-3 flex items-center justify-between gap-4"
          >
            <p className="text-sm text-red-300">{errorBanner}</p>
            <button
              type="button"
              onClick={() => setErrorBanner("")}
              className="text-xs text-neutral-400 hover:text-neutral-200"
            >
              Dismiss
            </button>
          </div>
        )}

        {loading ? (
          <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-8 text-center text-sm text-neutral-400">
            Loading tasks...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {COLUMNS.map((col) => {
              const columnTasks = tasks.filter((t) => t.status === col.status);
              return (
                <KanbanColumn
                  key={col.status}
                  status={col.status}
                  title={col.title}
                  tasks={columnTasks}
                  onMoveTask={handleMoveTask}
                  onDropTask={handleDropTask}
                  onDragStartTask={setDraggedTaskId}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
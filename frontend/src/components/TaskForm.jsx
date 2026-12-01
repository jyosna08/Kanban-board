import { useState } from "react";

function TaskForm({ onCreateTask, onClearError }) {
  const [title, setTitle] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setTitle(e.target.value);
    if (formError) setFormError("");
    if (onClearError) onClearError();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();

    if (!trimmed) {
      setFormError("Title is required");
      return;
    }

    setSubmitting(true);
    try {
      const created = await onCreateTask(trimmed);
      if (created) {
        setTitle("");
        setFormError("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-neutral-800 bg-neutral-900 p-4 flex flex-col sm:flex-row gap-3"
    >
      <div className="flex-1">
        <label htmlFor="task-title" className="sr-only">
          Task title
        </label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={handleChange}
          placeholder="Add a new task to To Do..."
          className="w-full rounded-md border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 placeholder-neutral-500 focus:border-neutral-400 focus:outline-none"
        />
        {formError && (
          <p className="mt-1.5 text-xs text-red-400" role="alert">
            {formError}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="h-fit rounded-md bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-950 hover:bg-neutral-200 disabled:opacity-50 shrink-0"
      >
        {submitting ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
}

export default TaskForm;
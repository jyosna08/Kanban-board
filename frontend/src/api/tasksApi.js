const API_BASE_URL = "http://localhost:8080/api/tasks";

export async function fetchTasks() {
  const response = await fetch(API_BASE_URL);
  if (!response.ok) {
    throw new Error("Failed to load tasks");
  }
  return response.json();
}

export async function createTaskApi(title) {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Failed to create task");
  }
  return data;
}

export async function updateTaskStatusApi(id, status) {
  const response = await fetch(`${API_BASE_URL}/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Failed to update task status");
  }
  return data;
}
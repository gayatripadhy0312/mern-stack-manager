import { useState, useEffect } from "react";
import "./App.css";

const API = "http://127.0.0.1:5000/api/tasks";

async function request(url, options) {
  const res = await fetch(url, options);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  // Get tasks from MongoDB
  useEffect(() => {
    request(API)
      .then(setTasks)
      .catch((err) => setError(err.message));
  }, []);

  // Add task
  const addTask = async () => {
    if (!task.trim()) return;

    try {
      setError("");

      const newTask = await request(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: task.trim(),
          completed: false
        })
      });

      setTasks((prev) => [...prev, newTask]);
      setTask("");
    } catch (err) {
      setError(err.message);
    }
  };

  // Complete task
  const completeTask = async (id, completed) => {
    try {
      setError("");

      const updatedTask = await request(`${API}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          completed: !completed
        })
      });

      setTasks((prev) => prev.map((t) =>
        t._id === id ? updatedTask : t
      ));
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      setError("");

      await request(`${API}/${id}`, {
        method: "DELETE"
      });

      setTasks((prev) =>
        prev.filter((t) => t._id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <h1>Task Manager</h1>
      <p>Organize your daily tasks</p>

      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {tasks.map((t) => (
        <div className="task" key={t._id}>
          <span style={{
            textDecoration: t.completed
              ? "line-through" : "none"
          }}>
            {t.title}
          </span>

          <button onClick={() =>
            completeTask(t._id, t.completed)
          }>
            {t.completed ? "Undo" : "Complete"}
          </button>

          <button onClick={() => deleteTask(t._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
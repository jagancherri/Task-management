import { useEffect, useState } from "react";
import "./App.css";

import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import SearchBar from "./components/SearchBar";
import Filter from "./components/Filter";
import TaskList from "./components/TaskList";

const API_URL = "/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setTasks(data);
      } catch (error) {
        console.error("Failed to load tasks", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const addTask = async (title) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, completed: false }),
      });

      const newTask = await response.json();
      setTasks([newTask, ...tasks]);
    } catch (error) {
      console.error("Failed to add task", error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setTasks(tasks.filter((item) => item._id !== id));
    } catch (error) {
      console.error("Failed to delete task", error);
    }
  };

  const toggleTask = async (id) => {
    const taskToUpdate = tasks.find((item) => item._id === id);
    if (!taskToUpdate) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !taskToUpdate.completed }),
      });

      const updatedTask = await response.json();
      setTasks(tasks.map((item) => (item._id === id ? updatedTask : item)));
    } catch (error) {
      console.error("Failed to update task", error);
    }
  };

  const editTask = async (id) => {
    const text = prompt("Edit Task");
    if (!text) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: text }),
      });

      const updatedTask = await response.json();
      setTasks(tasks.map((item) => (item._id === id ? updatedTask : item)));
    } catch (error) {
      console.error("Failed to edit task", error);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all"
        ? true
        : filter === "completed"
        ? task.completed
        : !task.completed;

    return matchesSearch && matchesFilter;
  });

  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = tasks.length - completedTasks;
  const progress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  return (
    <div className="app-shell">
      <div className="app-card">
        <Header />

        <div className="stats">
          <div className="stat-card">
            <span className="stat-label">Total</span>
            <strong>{tasks.length}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Done</span>
            <strong>{completedTasks}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Pending</span>
            <strong>{pendingTasks}</strong>
          </div>
        </div>

        <div className="progress-bar" aria-label="Task progress">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="progress-text">{progress}% completed</p>

        <TaskForm addTask={addTask} />

        <SearchBar search={search} setSearch={setSearch} />

        <Filter filter={filter} setFilter={setFilter} />

        {loading ? (
          <div className="empty-state">Loading tasks...</div>
        ) : (
          <TaskList
            tasks={filteredTasks}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
            editTask={editTask}
          />
        )}
      </div>
    </div>
  );
}

export default App;

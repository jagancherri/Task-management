import { useState } from "react";

function TaskForm({ addTask }) {
  const [task, setTask] = useState("");

  const submit = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    addTask(task.trim());
    setTask("");
  };

  return (
    <form onSubmit={submit} className="form">
      <input
        placeholder="Enter a new task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;
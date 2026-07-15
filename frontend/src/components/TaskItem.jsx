function TaskItem({
  task,
  deleteTask,
  toggleTask,
  editTask,
}) {
  const taskId = task._id || task.id;

  return (
    <div className="task">
      <span
        onClick={() => toggleTask(taskId)}
        className={`task-text ${task.completed ? "done" : ""}`}
      >
        {task.title}
      </span>

      <div className="action-buttons">
        <button onClick={() => editTask(taskId)}>Edit</button>
        <button onClick={() => deleteTask(taskId)}>Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;
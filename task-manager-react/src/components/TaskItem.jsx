function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="task-checkbox"
      />
      <label 
        className={task.completed ? 'task-label completed' : 'task-label'}
        onClick={() => onToggle(task.id)}
      >
        {task.text}
      </label>
      <button 
        onClick={() => onDelete(task.id)}
        className="delete-btn"
      >
        Delete
      </button>
    </li>
  )
}

export default TaskItem
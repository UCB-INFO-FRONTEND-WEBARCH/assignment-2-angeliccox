function TaskCounter({ tasks, filteredTasks }) {
  const completedCount = tasks.filter(task => task.completed).length
  const totalCount = tasks.length

  return (
    <output className="task-counter">
      {completedCount}/{totalCount}
    </output>
  )
}

export default TaskCounter
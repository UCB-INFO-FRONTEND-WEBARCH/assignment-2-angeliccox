import { useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskCounter from './components/TaskCounter'
import TaskList from './components/TaskList'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Call Mom", completed: false },
    { id: 2, text: "Buy the new issue of Scientific American", completed: false },
    { id: 3, text: "Return the textbook to Josie", completed: false },
    { id: 4, text: "Buy the new album by Rake", completed: false },
    { id: 5, text: "Buy a gift card for Dad", completed: false }
  ])
  
  const [filter, setFilter] = useState('all')

  // Add a new task
  const addTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false
    }
    setTasks([...tasks, newTask])
  }

  // Toggle task completion
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  // Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  // Filter tasks based on active filter
  const getFilteredTasks = () => {
    if (filter === 'active') return tasks.filter(task => !task.completed)
    if (filter === 'completed') return tasks.filter(task => task.completed)
    return tasks // 'all'
  }

  const filteredTasks = getFilteredTasks()

  return (
    <div className="app">
      <header className="header">
        <img src="/assets/menu_icon.png" alt="menu" className="icon" />
        <div className="search-container">
          <img src="/assets/search_icon.png" alt="magnifying glass" className="icon" />
          <input type="search" placeholder="Quick Find" className="searchbar" />
        </div>
        <img src="/assets/check_icon.png" alt="check" className="icon icon-check" />
        <TaskCounter tasks={tasks} filteredTasks={filteredTasks} />
      </header>

      <div className="content-wrapper">
        <nav className="sidebar">
          <ul className="nav-list">
            <li className="nav-item">
              <img src="/assets/inbox_icon.png" alt="inbox" className="nav-icon" />
              <span className="nav-label">Inbox</span>
              <span className="count">{tasks.length}</span>
            </li>
            <li className="nav-item">
              <img src="/assets/calendar_icon.png" alt="today" className="nav-icon" />
              <span className="nav-label">Today</span>
              <span className="count">5</span>
            </li>
            <li className="nav-item">
              <img src="/assets/upcoming_icon.png" alt="upcoming" className="nav-icon" />
              <span className="nav-label">Upcoming</span>
            </li>
          </ul>
        </nav>

        <main className="main-content">
          <h1 className="content-heading">Inbox</h1>
          
          {/* Filter Buttons */}
          <div className="filter-buttons">
            <button 
              className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={filter === 'active' ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button 
              className={filter === 'completed' ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>

          <TaskForm onAddTask={addTask} />
          <TaskList 
            tasks={filteredTasks} 
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        </main>
      </div>
    </div>
  )
}

export default App
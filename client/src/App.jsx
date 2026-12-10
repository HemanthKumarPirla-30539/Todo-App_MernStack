
import { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState('');
  const [description, setDescription] = useState('');
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch tasks from MongoDB
  async function fetchTasks() {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Unable to fetch tasks');
      }

      const data = await response.json();
      setTasks(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);


  async function addTask(e) {
    e.preventDefault();

    if (!taskName.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: taskName,
          description: description
        })
      });

      if (!response.ok) {
        throw new Error('Failed to add task');
      }

      setTaskName('');
      setDescription('');
      await fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function updateStatus(task) {
    const newStatus =
      task.status === 'Completed' ? 'Pending' : 'Completed';

    try {
      const response = await fetch(`${API_URL}/${task._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!response.ok) {
        throw new Error('Failed to update task');
      }

      await fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  }

async function editTask(task) {
  const newTitle = window.prompt('Enter task title:', task.title);

  if (newTitle === null) return;

  if (!newTitle.trim()) {
    setError('Task title cannot be empty');
    return;
  }

  const newDescription = window.prompt(
    'Enter task description:',
    task.description || ''
  );

  if (newDescription === null) return;

  try {
    const response = await fetch(`${API_URL}/${task._id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: newTitle.trim(),
        description: newDescription
      })
    });

    if (!response.ok) {
      throw new Error('Failed to edit task');
    }

    setError('');
    await fetchTasks();
  } catch (err) {
    setError(err.message);
  }
}


  
  async function deleteTask(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to delete task');
      }

      await fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredTasks = tasks.filter(task =>
    filter === 'All' || task.status === filter
  );

  return (
    <div className="app">
      <header className="header">
        <h1>TaskFlow</h1>
        <p>Organize your work. Achieve your goals.</p>
      </header>

      <main className="container">
        <h2>My Dashboard</h2>
        <p className="subtitle">Manage your daily activities</p>

        <div className="summary">
          <div className="summary-card">
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="summary-card">
            <h3>{tasks.filter(t => t.status === 'Pending').length}</h3>
            <p>Pending</p>
          </div>

          <div className="summary-card">
            <h3>{tasks.filter(t => t.status === 'Completed').length}</h3>
            <p>Completed</p>
          </div>
        </div>

        <section className="task-form">
          <h2>Add New Task</h2>

          <form onSubmit={addTask}>
            <input
              type="text"
              placeholder="Enter task name"
              value={taskName}
              onChange={e => setTaskName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Enter task description"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />

            <button type="submit">Add Task</button>
          </form>
        </section>

        <section className="task-section">
          <div className="task-heading">
            <h2>My Tasks</h2>

            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
            >
              <option value="All">All Tasks</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {error && <p className="empty">{error}</p>}

          {loading ? (
            <p className="empty">Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="empty">No tasks found. Add a new task!</p>
          ) : (
            filteredTasks.map(task => (
              <div className="task-card" key={task._id}>
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>

                  <span className={
                    task.status === 'Completed'
                      ? 'completed'
                      : 'pending'
                  }>
                    {task.status}
                  </span>
                </div>

                <div className="actions">
                <button onClick={() => editTask(task)}>
  Edit
</button>
                  <button onClick={() => updateStatus(task)}>
                    {task.status === 'Completed' ? 'Undo' : 'Complete'}
                  </button>

                  <button
                    className="delete"
                    onClick={() => deleteTask(task._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;

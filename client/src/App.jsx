import React, { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './styles/App.css';

// ✅ Backend API URL (Render)
const API_BASE_URL = "https://taskflow-api-h0qb.onrender.com";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/tasks`);
        if (!res.ok) {
          throw new Error('Failed to load tasks');
        }
        const data = await res.json();
        setTasks(data);
      } catch (err) {
        console.error(err);
        setError('Unable to load tasks. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleAddTask = async (title) => {
    setError('');
    try {
      const res = await fetch(`${API_BASE_URL}/api/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title })
      });

      if (!res.ok) {
        throw new Error('Failed to add task');
      }

      const newTask = await res.json();
      setTasks((prev) => [newTask, ...prev]);
    } catch (err) {
      console.error(err);
      setError('Unable to add task. Please try again.');
    }
  };

  const handleDeleteTask = async (id) => {
    setError('');
    try {
      const res = await fetch(`${API_BASE_URL}/api/tasks/${id}`, {
        method: 'DELETE'
      });

      if (!res.ok && res.status !== 204) {
        throw new Error('Failed to delete task');
      }

      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
      setError('Unable to delete task. Please try again.');
    }
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>TaskFlow</h1>
        <p className="app-subtitle">
          Stay on top of your day, one task at a time.
        </p>
      </header>

      <main className="app-main">
        <section className="card">
          <TaskForm onAddTask={handleAddTask} />

          {error && <div className="alert alert-error">{error}</div>}

          {loading ? (
            <div className="status-text">Loading tasks...</div>
          ) : tasks.length === 0 ? (
            <div className="status-text">
              No tasks yet. Start by adding one above.
            </div>
          ) : (
            <TaskList tasks={tasks} onDeleteTask={handleDeleteTask} />
          )}
        </section>
      </main>

      <footer className="app-footer">
        <small>TaskFlow · Minimal task manager</small>
      </footer>
    </div>
  );
}

export default App;
import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import {
  createTask,
  fetchTasks,
  removeTask,
  updateTask,
} from './api/tasksApi';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAllTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetchTasks();
      setTasks(response.data);
    } catch {
      setError(
        'Could not reach JSON Server on http://localhost:3001. Run "npm run server" in session-21/1.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllTasks();
  }, []);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPriority('Medium');
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Title required',
        text: 'Please enter a task title.',
      });
      return;
    }

    try {
      if (editingId) {
        const res = await updateTask(editingId, {
          title: title.trim(),
          description: description.trim(),
          priority,
        });
        setTasks((prev) =>
          prev.map((item) => (item.id === editingId ? res.data : item))
        );
        resetForm();
        Swal.fire({
          icon: 'success',
          title: 'Task updated',
          timer: 1400,
          showConfirmButton: false,
        });
      } else {
        const res = await createTask({
          title: title.trim(),
          description: description.trim(),
          priority,
          completed: false,
        });
        setTasks((prev) => [...prev, res.data]);
        resetForm();
        Swal.fire({
          icon: 'success',
          title: 'Task added',
          timer: 1400,
          showConfirmButton: false,
        });
      }
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Save failed',
        text: 'Make sure JSON Server is running (npm run server).',
      });
    }
  };

  const handleStartEdit = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description || '');
    setPriority(task.priority || 'Medium');
  };

  const handleToggleComplete = async (task) => {
    try {
      const res = await updateTask(task.id, { completed: !task.completed });
      setTasks((prev) =>
        prev.map((item) => (item.id === task.id ? res.data : item))
      );
      Swal.fire({
        icon: 'info',
        title: res.data.completed ? 'Marked Completed' : 'Marked Pending',
        timer: 1100,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Update failed',
        text: err.message,
      });
    }
  };

  const handleDelete = async (task) => {
    const result = await Swal.fire({
      title: 'Delete this task?',
      text: task.title,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      confirmButtonText: 'Yes, delete it',
    });

    if (!result.isConfirmed) return;

    try {
      await removeTask(task.id);
      setTasks((prev) => prev.filter((item) => item.id !== task.id));
      if (editingId === task.id) resetForm();
      Swal.fire({
        icon: 'success',
        title: 'Deleted',
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Delete failed',
        text: err.message,
      });
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Completed') return task.completed;
    if (filter === 'Pending') return !task.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center bg-dark text-white p-3 rounded-3 mb-4">
        <div>
          <h1 className="h3 mb-0">Task Manager</h1>
          <small className="text-secondary">
            React + useState + Bootstrap + SweetAlert2 + Axios + JSON Server
          </small>
        </div>
        <div className="d-flex gap-2 mt-2 mt-sm-0">
          <span className="badge text-bg-primary fs-6">
            Total: {tasks.length}
          </span>
          <span className="badge text-bg-success fs-6">
            Done: {completedCount}
          </span>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="h5 card-title mb-3">
                {editingId ? 'Edit Task' : 'Add New Task'}
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="task-title" className="form-label">
                    Title
                  </label>
                  <input
                    id="task-title"
                    type="text"
                    className="form-control"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter task title"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="task-desc" className="form-label">
                    Description
                  </label>
                  <textarea
                    id="task-desc"
                    rows="3"
                    className="form-control"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Task details..."
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="task-priority" className="form-label">
                    Priority
                  </label>
                  <select
                    id="task-priority"
                    className="form-select"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary flex-grow-1">
                    {editingId ? 'Update Task' : 'Add Task'}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={resetForm}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                <h2 className="h5 mb-0">Tasks</h2>
                <div className="btn-group" role="group">
                  {['All', 'Pending', 'Completed'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      className={`btn btn-sm ${
                        filter === tab ? 'btn-dark' : 'btn-outline-dark'
                      }`}
                      onClick={() => setFilter(tab)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {loading && <div className="alert alert-info">Loading tasks...</div>}
              {error && (
                <div className="alert alert-danger d-flex justify-content-between align-items-center">
                  <span>{error}</span>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={loadAllTasks}
                  >
                    Retry
                  </button>
                </div>
              )}

              {!loading && !error && filteredTasks.length === 0 && (
                <p className="text-muted mb-0">No tasks found.</p>
              )}

              {!loading && !error && filteredTasks.length > 0 && (
                <div className="list-group">
                  {filteredTasks.map((task) => (
                    <div
                      key={task.id}
                      className="list-group-item d-flex flex-wrap justify-content-between align-items-start gap-2"
                    >
                      <div>
                        <div className="d-flex align-items-center gap-2">
                          <strong
                            className={
                              task.completed
                                ? 'text-decoration-line-through text-muted'
                                : ''
                            }
                          >
                            {task.title}
                          </strong>
                          <span
                            className={`badge ${
                              task.priority === 'High'
                                ? 'text-bg-danger'
                                : task.priority === 'Medium'
                                  ? 'text-bg-warning'
                                  : 'text-bg-secondary'
                            }`}
                          >
                            {task.priority}
                          </span>
                          <span
                            className={`badge ${
                              task.completed
                                ? 'text-bg-success'
                                : 'text-bg-info'
                            }`}
                          >
                            {task.completed ? 'Completed' : 'Pending'}
                          </span>
                        </div>
                        {task.description && (
                          <p className="mb-0 mt-1 small text-muted">
                            {task.description}
                          </p>
                        )}
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          className={`btn btn-sm ${
                            task.completed
                              ? 'btn-outline-warning'
                              : 'btn-outline-success'
                          }`}
                          onClick={() => handleToggleComplete(task)}
                        >
                          {task.completed ? 'Reopen' : 'Complete'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => handleStartEdit(task)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(task)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

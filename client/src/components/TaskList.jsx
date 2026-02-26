import React from 'react';

function TaskList({ tasks, onDeleteTask }) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className="task-item">
          <div className="task-content">
            <span className="task-title">{task.title}</span>
            {task.createdAt && (
              <span className="task-meta">
                {new Date(task.createdAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            )}
          </div>
          <button
            className="btn-ghost"
            onClick={() => onDeleteTask(task.id)}
            aria-label={`Delete task: ${task.title}`}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;


const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'tasks.json');

function ensureDataFile() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, '[]', 'utf-8');
  }
}

function readTasks() {
  ensureDataFile();
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
}

function getTasks() {
  return readTasks();
}

function addTask(title) {
  const tasks = readTasks();
  const newTask = {
    id: Date.now().toString(),
    title,
    createdAt: new Date().toISOString()
  };
  tasks.push(newTask);
  writeTasks(tasks);
  return newTask;
}

function deleteTask(id) {
  const tasks = readTasks();
  const nextTasks = tasks.filter((t) => t.id !== id);
  if (nextTasks.length === tasks.length) {
    return false;
  }
  writeTasks(nextTasks);
  return true;
}

module.exports = {
  getTasks,
  addTask,
  deleteTask
};


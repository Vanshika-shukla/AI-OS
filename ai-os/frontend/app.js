import { renderChat } from './components/chat.ui.js';
import { renderTasks } from './components/task.ui.js';
import { renderMemory } from './components/memory.ui.js';
import { renderSystem } from './components/system.ui.js';

const initialized = {};

export function showTab(name, payload = null) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  document.getElementById(`tab-${name}`).classList.add('active');
  document.getElementById(`nav-${name}`).classList.add('active');

  const container = document.getElementById(`tab-${name}`);

  if (name === 'chat') {
    if (!initialized.chat || payload) {
      renderChat(container, payload);
      initialized.chat = true;
    }
  } else if (name === 'tasks') {
    if (!initialized.tasks) {
      renderTasks(container);
      initialized.tasks = true;
    }
  } else if (name === 'memory') {
    renderMemory(container); // always refresh
  } else if (name === 'system') {
    renderSystem(container); // always refresh live stats
  }
}

window.showTab = showTab;
window.restoreChat = (memory) => showTab('chat', memory);
showTab('chat');

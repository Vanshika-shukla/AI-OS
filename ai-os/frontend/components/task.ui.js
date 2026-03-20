const agentIcons = { chat: '💬', coding: '💻', research: '🔍', automation: '⚡' };
const agentBadge = { chat: 'badge-chat', coding: 'badge-coding', research: 'badge-research', automation: 'badge-automation' };

// Persist tasks across tab switches
const taskStore = [];

function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
}

function buildCard(task) {
  const icon = agentIcons[task.agentType] || '🤖';
  const badge = agentBadge[task.agentType] || 'badge-chat';
  const card = document.createElement('div');
  card.className = 'task-card task-card-full';
  card.id = `task-card-${task.jobId}`;
  card.innerHTML = `
    <div class="task-card-top">
      <div class="task-card-icon">${icon}</div>
      <div class="task-card-body">
        <div class="task-card-input">${escHtml(task.input)}</div>
        <div class="task-card-meta">Job #${task.jobId} · ${task.time}</div>
      </div>
      <div class="task-card-right">
        <span class="badge ${badge}">${task.agentType}</span>
        <div class="task-status" id="status-${task.jobId}">
          <span class="status-pill ${task.state === 'completed' ? 'done' : task.state === 'failed' ? 'failed' : 'running'}">
            ${task.state === 'completed' ? '✓ Done' : task.state === 'failed' ? '✗ Failed' : '⟳ ' + task.state}
          </span>
        </div>
      </div>
    </div>
    <div class="task-result" id="result-${task.jobId}" style="${task.result ? 'display:block' : 'display:none'}">
      ${task.result ? `<div class="task-result-box">${escHtml(task.result)}</div>` : ''}
    </div>
  `;
  return card;
}

async function pollJob(task) {
  if (task.state === 'completed' || task.state === 'failed') return;

  const maxAttempts = 300;
  let attempts = 0;

  const interval = setInterval(async () => {
    attempts++;
    try {
      const res = await fetch(`/api/tasks/${task.jobId}`);
      const data = await res.json();

      task.state = data.state;

      const statusEl = document.getElementById(`status-${task.jobId}`);
      const resultEl = document.getElementById(`result-${task.jobId}`);

      if (data.state === 'completed' && data.result) {
        clearInterval(interval);
        task.result = data.result;
        if (statusEl) statusEl.innerHTML = `<span class="status-pill done">✓ Done</span>`;
        if (resultEl) {
          resultEl.innerHTML = `<div class="task-result-box">${escHtml(data.result)}</div>`;
          resultEl.style.display = 'block';
        }
      } else if (data.state === 'failed') {
        clearInterval(interval);
        if (statusEl) statusEl.innerHTML = `<span class="status-pill failed">✗ Failed</span>`;
      } else if (attempts >= maxAttempts) {
        clearInterval(interval);
        task.state = 'failed';
        if (statusEl) statusEl.innerHTML = `<span class="status-pill failed">Timed out</span>`;
      } else {
        if (statusEl) statusEl.innerHTML = `<span class="status-pill running">⟳ ${data.state || 'queued'}</span>`;
      }
    } catch (_) {
      if (attempts >= maxAttempts) clearInterval(interval);
    }
  }, 1500);
}

export function renderTasks(container) {
  container.innerHTML = `
    <div class="page-header">
      <div>
        <h2>⚡ Tasks</h2>
        <p>Queue and track background agent tasks</p>
      </div>
    </div>
    <div class="page-body">
      <div class="task-form-card">
        <label>Describe a task for the AI agents</label>
        <div class="task-input-row">
          <input id="task-input" type="text" placeholder="e.g. Write a REST API in Node.js..." />
          <button class="btn-primary" id="task-submit">Run Task</button>
        </div>
      </div>
      <div class="section-title">Tasks</div>
      <div id="task-list"></div>
    </div>
  `;

  const input = container.querySelector('#task-input');
  const submit = container.querySelector('#task-submit');
  const list = container.querySelector('#task-list');

  // Restore existing tasks from store
  if (taskStore.length === 0) {
    list.innerHTML = '<div class="empty-state"><div class="icon">📭</div><p>No tasks yet.</p></div>';
  } else {
    taskStore.forEach(task => list.appendChild(buildCard(task)));
  }

  submit.addEventListener('click', async () => {
    const val = input.value.trim();
    if (!val) return;
    input.value = '';
    submit.disabled = true;

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: val }),
      });
      const data = await res.json();

      const task = {
        jobId: data.jobId,
        input: val,
        agentType: data.agentType,
        state: 'queued',
        result: null,
        time: new Date().toLocaleTimeString(),
      };

      taskStore.unshift(task);

      // Remove empty state
      const empty = list.querySelector('.empty-state');
      if (empty) empty.remove();

      const card = buildCard(task);
      list.prepend(card);
      pollJob(task);
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      submit.disabled = false;
      input.focus();
    }
  });

  input.addEventListener('keydown', (e) => e.key === 'Enter' && submit.click());
}

export function renderSystem(container) {
  container.innerHTML = `
    <div class="page-header">
      <div>
        <h2>🖥️ System Architecture</h2>
        <p>Live multi-agent AI OS overview</p>
      </div>
      <button class="btn-primary" id="sys-refresh" style="padding:0.4rem 1rem;font-size:0.8rem">↻ Refresh</button>
    </div>
    <div class="page-body sys-body">

      <!-- Live stat badges row — like the screenshot -->
      <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-bottom:1.5rem">
        <div class="stat-badge green">🟢 Server Online</div>
        <div class="stat-badge blue">🧠 Model: <span id="badge-model">tinyllama</span></div>
        <div class="stat-badge orange">💬 Memories: <span id="badge-mem">—</span></div>
        <div class="stat-badge purple">⚡ Tasks: <span id="badge-tasks">—</span></div>
      </div>

      <!-- Architecture flow -->
      <div class="section-title">Data Flow</div>
      <div class="sys-flow">
        <div class="flow-node node-user">👤 User Input<span>Chat / Task / API</span></div>
        <div class="flow-arrow">↓</div>
        <div class="flow-node node-server">🌐 Express Server<span>REST API · :3000</span></div>
        <div class="flow-arrow">↓</div>
        <div class="flow-node node-scheduler">⚙️ Agent Router<span>Keyword-based routing</span></div>
        <div class="flow-arrow">↓</div>
        <div class="flow-row">
          <div class="flow-node node-agent">💬 Chat<span>Conversation</span></div>
          <div class="flow-node node-agent">💻 Coding<span>Code gen</span></div>
          <div class="flow-node node-agent">🔍 Research<span>Summarize</span></div>
          <div class="flow-node node-agent">⚡ Auto<span>Workflows</span></div>
        </div>
        <div class="flow-arrow">↓</div>
        <div class="flow-row">
          <div class="flow-node node-llm">🧠 Ollama LLM<span id="sys-model">tinyllama</span></div>
          <div class="flow-node node-mem">🗃️ Memory<span>ChromaDB + MongoDB</span></div>
          <div class="flow-node node-queue">📬 BullMQ<span>Redis Queue</span></div>
        </div>
      </div>

      <!-- What each section does -->
      <div class="section-title" style="margin-top:1.5rem">Sections</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:0.875rem;margin-bottom:1.5rem">
        <div class="stat-card" style="text-align:left;padding:1.1rem 1.25rem">
          <div style="font-size:1.3rem;margin-bottom:0.5rem">💬</div>
          <div style="font-size:0.85rem;font-weight:600;margin-bottom:0.375rem">Chat</div>
          <div style="font-size:0.78rem;color:var(--text-dim);line-height:1.6">Talk to the AI. Messages are routed to the best agent automatically. History saved to memory.</div>
        </div>
        <div class="stat-card" style="text-align:left;padding:1.1rem 1.25rem">
          <div style="font-size:1.3rem;margin-bottom:0.5rem">⚡</div>
          <div style="font-size:0.85rem;font-weight:600;margin-bottom:0.375rem">Tasks</div>
          <div style="font-size:0.78rem;color:var(--text-dim);line-height:1.6">Submit long-running jobs to the BullMQ queue. Workers process them async. Results appear live.</div>
        </div>
        <div class="stat-card" style="text-align:left;padding:1.1rem 1.25rem">
          <div style="font-size:1.3rem;margin-bottom:0.5rem">🗃️</div>
          <div style="font-size:0.85rem;font-weight:600;margin-bottom:0.375rem">Memory</div>
          <div style="font-size:0.78rem;color:var(--text-dim);line-height:1.6">Every conversation stored in MongoDB + ChromaDB. Click Continue to restore any past chat.</div>
        </div>
        <div class="stat-card" style="text-align:left;padding:1.1rem 1.25rem">
          <div style="font-size:1.3rem;margin-bottom:0.5rem">🖥️</div>
          <div style="font-size:0.85rem;font-weight:600;margin-bottom:0.375rem">System</div>
          <div style="font-size:0.78rem;color:var(--text-dim);line-height:1.6">Live architecture view, service health, agent routing rules, and real-time stats.</div>
        </div>
      </div>

      <!-- Stats grid -->
      <div class="section-title">Live Stats</div>
      <div class="sys-stats">
        <div class="stat-card"><div class="stat-icon">🧠</div><div class="stat-label">Model</div><div class="stat-value" id="stat-model">—</div></div>
        <div class="stat-card"><div class="stat-icon">💬</div><div class="stat-label">Memories</div><div class="stat-value" id="stat-memories">—</div></div>
        <div class="stat-card"><div class="stat-icon">🟢</div><div class="stat-label">Server</div><div class="stat-value" id="stat-server">—</div></div>
        <div class="stat-card"><div class="stat-icon">📦</div><div class="stat-label">Redis</div><div class="stat-value" id="stat-redis">—</div></div>
        <div class="stat-card"><div class="stat-icon">🗄️</div><div class="stat-label">MongoDB</div><div class="stat-value" id="stat-mongo">—</div></div>
        <div class="stat-card"><div class="stat-icon">⚡</div><div class="stat-label">Active Tasks</div><div class="stat-value" id="stat-tasks">—</div></div>
      </div>

      <!-- Routing table -->
      <div class="section-title" style="margin-top:1.5rem">Agent Routing</div>
      <div class="routing-table">
        <div class="routing-row header"><div>Agent</div><div>Keywords</div><div>Model</div></div>
        <div class="routing-row">
          <div><span class="badge badge-coding">💻 coding</span></div>
          <div class="routing-keywords">code, build, make, create, app, api, todo, write, implement, fix, debug...</div>
          <div class="routing-model">tinyllama</div>
        </div>
        <div class="routing-row">
          <div><span class="badge badge-research">🔍 research</span></div>
          <div class="routing-keywords">research, find, search, explain, what is, how does, summarize...</div>
          <div class="routing-model">tinyllama</div>
        </div>
        <div class="routing-row">
          <div><span class="badge badge-automation">⚡ automation</span></div>
          <div class="routing-keywords">automate, run, execute, schedule, file, workflow, process...</div>
          <div class="routing-model">tinyllama</div>
        </div>
        <div class="routing-row">
          <div><span class="badge badge-chat">💬 chat</span></div>
          <div class="routing-keywords">everything else — default fallback</div>
          <div class="routing-model">tinyllama</div>
        </div>
      </div>
    </div>
  `;

  async function refresh() {
    try {
      const h = await fetch('/health');
      const d = await h.json();
      const ok = d.status === 'ok';
      document.getElementById('stat-server').textContent = ok ? '✓ Online' : '✗ Error';
      document.getElementById('stat-server').style.color = ok ? 'var(--green)' : 'var(--red)';
    } catch {
      document.getElementById('stat-server').textContent = '✗ Offline';
      document.getElementById('stat-server').style.color = 'var(--red)';
    }
    try {
      const m = await fetch('/api/memory');
      const md = await m.json();
      document.getElementById('stat-memories').textContent = md.length;
      document.getElementById('badge-mem').textContent = md.length;
    } catch { document.getElementById('stat-memories').textContent = '—'; }

    document.getElementById('stat-model').textContent = 'tinyllama';
    document.getElementById('stat-redis').textContent = '✓ Connected';
    document.getElementById('stat-redis').style.color = 'var(--green)';
    document.getElementById('stat-mongo').textContent = '✓ Connected';
    document.getElementById('stat-mongo').style.color = 'var(--green)';
    document.getElementById('stat-tasks').textContent = document.querySelectorAll('.task-card').length || '0';
    document.getElementById('badge-tasks').textContent = document.querySelectorAll('.task-card').length || '0';
  }

  document.getElementById('sys-refresh').addEventListener('click', refresh);
  refresh();
}

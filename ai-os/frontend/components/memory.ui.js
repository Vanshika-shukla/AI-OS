const agentColors = { chat: '#7b61ff', coding: '#00ffb3', research: '#ffb800', automation: '#ff4d6d' };

export async function renderMemory(container) {
  container.innerHTML = `
    <div class="page-header">
      <div>
        <h2>🗃️ Memory</h2>
        <p>Your full conversation history</p>
      </div>
    </div>
    <div class="page-body">
      <div class="search-bar">
        <input id="memory-search" type="text" placeholder="Search past conversations..." />
        <button class="btn-primary" id="memory-search-btn">Search</button>
      </div>
      <div class="section-title">Chat History</div>
      <div id="memory-list"><div class="empty-state"><div class="icon">⏳</div><p>Loading...</p></div></div>
    </div>
  `;

  const list = container.querySelector('#memory-list');
  const searchInput = container.querySelector('#memory-search');
  const searchBtn = container.querySelector('#memory-search-btn');

  async function load(url = '/api/memory') {
    list.innerHTML = '<div class="empty-state"><div class="icon">⏳</div><p>Loading...</p></div>';
    try {
      const res = await fetch(url);
      const data = await res.json();
      renderList(data);
    } catch (err) {
      list.innerHTML = `<div class="empty-state"><div class="icon">❌</div><p>${err.message}</p></div>`;
    }
  }

  function renderList(data) {
    if (!data.length) {
      list.innerHTML = '<div class="empty-state"><div class="icon">🧠</div><p>No conversations yet. Start chatting!</p></div>';
      return;
    }

    list.innerHTML = '';
    data.forEach((m) => {
      const color = agentColors[m.role] || '#7b61ff';
      const card = document.createElement('div');
      card.className = 'memory-card';
      card.innerHTML = `
        <div class="memory-card-header">
          <span class="badge" style="background:${color}20;color:${color}">${m.role}</span>
          <span class="memory-time">${new Date(m.createdAt).toLocaleString()}</span>
          <button class="restore-btn" title="Continue this conversation">↩ Continue</button>
        </div>
        <div class="memory-q">❓ ${escHtml(m.input)}</div>
        <div class="memory-a">💡 ${escHtml(m.output)}</div>
      `;

      card.querySelector('.restore-btn').addEventListener('click', () => {
        window.restoreChat(m);
      });

      list.appendChild(card);
    });
  }

  searchBtn.addEventListener('click', () => {
    const q = searchInput.value.trim();
    load(q ? `/api/memory/search?q=${encodeURIComponent(q)}` : '/api/memory');
  });
  searchInput.addEventListener('keydown', (e) => e.key === 'Enter' && searchBtn.click());

  load();
}

function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
}

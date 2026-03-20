const agentIcons = { chat: '💬', coding: '💻', research: '🔍', automation: '⚡' };
function timeStr() { return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }
function escHtml(str) { return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>'); }
let conversationHistory = [];

export function renderChat(container, restoredMemory = null) {
  container.innerHTML = `
    <div class="chat-header">
      <div class="chat-header-icon">💬</div>
      <div>
        <h2>Chat</h2>
        <p id="chat-session-label">Multi-agent AI assistant</p>
      </div>
      <div style="display:flex;gap:0.5rem;align-items:center;margin-left:auto">
        <button id="chat-clear" style="background:transparent;border:1px solid var(--border2);color:var(--text-muted);padding:0.3rem 0.75rem;border-radius:8px;cursor:pointer;font-size:0.75rem;font-family:inherit;transition:all 0.2s">+ New</button>
        <div class="model-badge">tinyllama</div>
      </div>
    </div>
    <div id="chat-messages"></div>
    <div class="chat-input-area">
      <div class="input-box">
        <textarea id="chat-input" rows="1" placeholder="Message AI OS..."></textarea>
        <button id="chat-send" title="Send">➤</button>
      </div>
      <div class="input-hint">Enter to send · Shift+Enter for new line</div>
    </div>
  `;

  const input = container.querySelector('#chat-input');
  const send = container.querySelector('#chat-send');
  const messages = container.querySelector('#chat-messages');
  const sessionLabel = container.querySelector('#chat-session-label');
  const clearBtn = container.querySelector('#chat-clear');

  input.addEventListener('input', () => { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 120) + 'px'; });

  function showWelcome() {
    messages.innerHTML = `
      <div class="welcome">
        <div class="welcome-icon">🧠</div>
        <h3>What can I help you with?</h3>
        <p>Ask anything — I route your request to the best agent automatically.</p>
        <div class="suggestions">
          <button class="suggestion-btn">Write a Python script</button>
          <button class="suggestion-btn">Research a topic</button>
          <button class="suggestion-btn">Explain a concept</button>
          <button class="suggestion-btn">Debug my code</button>
        </div>
      </div>`;
    container.querySelectorAll('.suggestion-btn').forEach(btn => {
      btn.addEventListener('click', () => { input.value = btn.textContent; input.focus(); });
    });
  }

  function appendUserMsg(text) {
    const welcome = messages.querySelector('.welcome');
    if (welcome) welcome.remove();
    const row = document.createElement('div');
    row.className = 'msg-row user';
    row.innerHTML = `<div><div class="msg user">${escHtml(text)}</div><div class="msg-time" style="text-align:right">${timeStr()}</div></div><div class="avatar user">👤</div>`;
    messages.appendChild(row); messages.scrollTop = messages.scrollHeight;
  }

  function appendThinking() {
    const row = document.createElement('div');
    row.className = 'msg-row'; row.id = 'thinking-row';
    row.innerHTML = `<div class="avatar ai">🧠</div><div class="msg ai thinking"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
    messages.appendChild(row); messages.scrollTop = messages.scrollHeight;
  }

  function replaceThinking(text, agentType) {
    const row = document.getElementById('thinking-row');
    if (!row) return;
    const icon = agentIcons[agentType] || '🧠';
    row.id = '';
    row.innerHTML = `<div class="avatar ai">${icon}</div><div><div class="msg ai">${escHtml(text)}</div><div class="msg-time">${agentType ? '['+agentType+'] · ' : ''}${timeStr()}</div></div>`;
    messages.scrollTop = messages.scrollHeight;
  }

  if (restoredMemory) {
    sessionLabel.textContent = `Restored · ${new Date(restoredMemory.createdAt).toLocaleDateString()}`;
    conversationHistory = [{ role: 'user', content: restoredMemory.input }, { role: 'assistant', content: restoredMemory.output }];
    messages.innerHTML = `
      <div class="restore-banner">↩ Restored from ${new Date(restoredMemory.createdAt).toLocaleString()}</div>
      <div class="msg-row user"><div><div class="msg user">${escHtml(restoredMemory.input)}</div><div class="msg-time" style="text-align:right">You</div></div><div class="avatar user">👤</div></div>
      <div class="msg-row"><div class="avatar ai">🧠</div><div><div class="msg ai">${escHtml(restoredMemory.output)}</div><div class="msg-time">[${restoredMemory.role}] · restored</div></div></div>`;
    messages.scrollTop = messages.scrollHeight; input.focus();
  } else {
    if (conversationHistory.length === 0) { showWelcome(); }
    else {
      messages.innerHTML = '';
      for (let i = 0; i < conversationHistory.length; i += 2) {
        const u = conversationHistory[i], a = conversationHistory[i+1];
        if (u) { const r = document.createElement('div'); r.className='msg-row user'; r.innerHTML=`<div><div class="msg user">${escHtml(u.content)}</div></div><div class="avatar user">👤</div>`; messages.appendChild(r); }
        if (a) { const r = document.createElement('div'); r.className='msg-row'; r.innerHTML=`<div class="avatar ai">🧠</div><div><div class="msg ai">${escHtml(a.content)}</div></div>`; messages.appendChild(r); }
      }
      messages.scrollTop = messages.scrollHeight;
    }
  }

  clearBtn.addEventListener('click', () => { conversationHistory = []; sessionLabel.textContent = 'Multi-agent AI assistant'; showWelcome(); });

  async function sendMessage() {
    const msg = input.value.trim();
    if (!msg || send.disabled) return;
    appendUserMsg(msg); input.value = ''; input.style.height = 'auto';
    send.disabled = true; appendThinking();
    conversationHistory.push({ role: 'user', content: msg });
    try {
      const res = await fetch('/api/chat/stream', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: msg, history: conversationHistory.slice(-10) }) });
      const data = await res.json();
      if (data.error) { replaceThinking('Error: ' + data.error, null); conversationHistory.pop(); }
      else { replaceThinking(data.response || '(no response)', data.agentType); conversationHistory.push({ role: 'assistant', content: data.response }); }
    } catch (err) { replaceThinking('Error: ' + err.message, null); conversationHistory.pop(); }
    finally { send.disabled = false; input.focus(); }
  }

  send.addEventListener('click', sendMessage);
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } });
}

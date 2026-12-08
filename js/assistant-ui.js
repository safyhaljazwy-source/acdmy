window.DSA = window.DSA || {};

(function () {
  let isOpen = false;
  let activeMode = 'chat'; // 'chat' | 'dictionary'

  function mountAssistant() {
    const root = document.getElementById('assistant-root');
    if (!root) return;

    root.innerHTML = `
      <button type="button" class="assistant-fab no-print" id="assistant-toggle-btn">
        🤖 المساعد التعليمي
      </button>
      <div class="assistant-drawer no-print hidden" id="assistant-drawer">
        <div class="assistant-header">
          <div>
            <strong style="display:block;font-size:0.98rem;">🤖 المساعد التعليمي الذكي</strong>
            <span style="font-size:0.75rem;color:#a5f3fc;">شرح المصطلحات الإنجليزية وتبسيط الدروس</span>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;" id="asst-mode-btn">📖 القاموس</button>
            <button type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;" id="asst-close-btn">✕</button>
          </div>
        </div>
        <div id="asst-body" style="flex:1;display:flex;flex-direction:column;overflow:hidden;"></div>
      </div>
    `;

    document.getElementById('assistant-toggle-btn').onclick = () => {
      isOpen = !isOpen;
      document.getElementById('assistant-drawer').classList.toggle('hidden', !isOpen);
      if (isOpen) renderBody();
    };
    document.getElementById('asst-close-btn').onclick = () => {
      isOpen = false;
      document.getElementById('assistant-drawer').classList.add('hidden');
    };
    document.getElementById('asst-mode-btn').onclick = () => {
      activeMode = activeMode === 'chat' ? 'dictionary' : 'chat';
      document.getElementById('asst-mode-btn').textContent = activeMode === 'chat' ? '📖 القاموس' : '💬 المحادثة';
      renderBody();
    };
  }

  function renderBody() {
    const body = document.getElementById('asst-body');
    const kb = window.DSA.DATA.assistantKB;
    if (!body || !kb) return;

    if (activeMode === 'dictionary') {
      body.innerHTML = `
        <div style="padding:10px;border-bottom:1px solid var(--border-color);background:#fff;">
          <input type="text" id="dict-search" class="form-control" placeholder="ابحث عن مصطلح إنجليزي أو عربي (مثل VLOOKUP, Ribbon)...">
        </div>
        <div id="dict-list" style="flex:1;overflow-y:auto;padding:12px;"></div>
      `;
      const drawList = (filter = '') => {
        const q = filter.trim().toLowerCase();
        const items = kb.terms.filter(t => !q || t.en.toLowerCase().includes(q) || t.ar.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q));
        document.getElementById('dict-list').innerHTML = items.map(t => `
          <div style="padding:10px;border:1px solid var(--border-color);border-radius:10px;margin-bottom:8px;background:#fff;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="term-en">${t.en}</span>
              <span class="badge badge-turquoise">${t.program}</span>
            </div>
            <strong style="display:block;margin:4px 0;">${t.ar}</strong>
            <div style="font-size:0.83rem;color:var(--text-secondary);">${t.desc}</div>
            <div style="font-size:0.8rem;color:#0891b2;margin-top:4px;">💡 ${t.example}</div>
          </div>
        `).join('') || '<p style="text-align:center;color:var(--text-muted);">لا توجد نتائج مطابقة.</p>';
      };
      document.getElementById('dict-search').oninput = e => drawList(e.target.value);
      drawList();
      return;
    }

    body.innerHTML = `
      <div class="assistant-messages" id="asst-messages">
        <div class="chat-bubble bot">
          مرحبًا! أنا <strong>المساعد التعليمي المدمج</strong> 🌟<br>
          اسألني عن أي مصطلح إنجليزي (مثل <span class="term-en">PivotTable</span> أو <span class="term-en">Primary Key</span>) أو اطلب تبسيط أي دالة أو اختصار.<br>
          <span style="font-size:0.76rem;color:#64748b;">ℹ️ يعمل بقاعدة معرفة تعليمية محلية فورية (لا يتطلب ربط AI خارجي مدفوع).</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${kb.quickPrompts.map(p => `<button type="button" class="btn btn-outline btn-sm" style="font-size:0.76rem;white-space:normal;text-align:right;" data-quick-q="${window.DSA.UI.escHtml(p)}">${window.DSA.UI.escHtml(p)}</button>`).join('')}
        </div>
      </div>
      <form id="asst-form" style="padding:10px;border-top:1px solid var(--border-color);background:#fff;display:flex;gap:8px;">
        <input type="text" id="asst-input" class="form-control" placeholder="اكتب سؤالك أو المصطلح هنا..." required>
        <button type="submit" class="btn btn-primary btn-sm">إرسال</button>
      </form>
    `;

    const appendMsg = (html, role) => {
      const list = document.getElementById('asst-messages');
      const div = document.createElement('div');
      div.className = `chat-bubble ${role}`;
      div.innerHTML = html;
      list.appendChild(div);
      list.scrollTop = list.scrollHeight;
    };

    body.querySelectorAll('[data-quick-q]').forEach(btn => {
      btn.onclick = () => {
        const q = btn.getAttribute('data-quick-q');
        appendMsg(window.DSA.UI.escHtml(q), 'user');
        appendMsg(kb.answerQuery(q), 'bot');
      };
    });

    document.getElementById('asst-form').onsubmit = (e) => {
      e.preventDefault();
      const inp = document.getElementById('asst-input');
      const q = inp.value.trim();
      if (!q) return;
      appendMsg(window.DSA.UI.escHtml(q), 'user');
      appendMsg(kb.answerQuery(q), 'bot');
      inp.value = '';
    };
  }

  window.DSA.AssistantUI = {
    mountAssistant
  };
})();

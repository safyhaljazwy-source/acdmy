window.DSA = window.DSA || {};

(function () {
  function escHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.innerHTML = `<div style="flex:1;">${message}</div>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(-20px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3800);
  }

  function showModal({ title, bodyHtml, footerHtml = '', size = '' }) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.innerHTML = `
      <div class="modal-backdrop" id="active-modal-backdrop">
        <div class="modal-box ${size}">
          <div class="modal-header">
            <h3>${title}</h3>
            <button class="btn btn-ghost btn-sm" id="modal-close-btn" aria-label="إغلاق">✕</button>
          </div>
          <div class="modal-body">${bodyHtml}</div>
          ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
        </div>
      </div>
    `;
    const close = () => { root.innerHTML = ''; };
    document.getElementById('modal-close-btn').onclick = close;
    document.getElementById('active-modal-backdrop').onclick = (e) => {
      if (e.target.id === 'active-modal-backdrop') close();
    };
    return { close };
  }

  function closeModal() {
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  }

  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#6c3ce9', '#06b6d4', '#fbbf24', '#10b981', '#ec4899'];
    const particles = Array.from({ length: 75 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 120,
      w: 7 + Math.random() * 6,
      h: 10 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (frame < 120) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  function renderYouTubeBlock(video) {
    if (!video || !video.watchUrl) return '';
    const isFileProtocol = window.location.protocol === 'file:';
    const embedSrc = video.embedUrl || '';
    return `
      <div class="lesson-section-card">
        <h3>🎬 الفيديو التعليمي باللغة العربية (YouTube)</h3>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <strong>${escHtml(video.title || 'شرح تطبيقي')}</strong>
            ${video.channel ? `<div style="font-size:0.84rem;color:var(--text-muted);">القناة: ${escHtml(video.channel)}</div>` : ''}
          </div>
          <a class="btn btn-danger btn-sm" href="${escHtml(video.watchUrl)}" target="_blank" rel="noopener noreferrer">
            ▶ فتح الفيديو على YouTube مباشرة
          </a>
        </div>
        ${embedSrc ? `
          <div class="video-container">
            <iframe
              src="${escHtml(embedSrc)}"
              title="${escHtml(video.title || 'فيديو تعليمي')}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
              referrerpolicy="strict-origin-when-cross-origin">
            </iframe>
          </div>
        ` : ''}
        <div class="notice notice-info" style="margin-top:12px;">
          <span>ℹ️</span>
          <div>
            <strong>ملاحظة حول تشغيل الفيديو:</strong> يتطلب تشغيل YouTube اتصالًا بالإنترنت.
            ${isFileProtocol
              ? 'بما أنك تفتح الأكاديمية مباشرة من ملف <code>index.html</code> على جهازك (بروتوكول <code>file://</code>)، فقد تحجب قيود YouTube التضمين داخل الإطار أحيانًا؛ في هذه الحالة اضغط زر <strong>"فتح الفيديو على YouTube مباشرة"</strong> أعلاه لمشاهدته فورًا بجودة كاملة.'
              : 'إذا تعذر تحميل المشغّل المدمج في متصفحك، استخدم زر <strong>"فتح الفيديو على YouTube مباشرة"</strong> أعلاه.'}
          </div>
        </div>
      </div>
    `;
  }

  window.DSA.UI = {
    escHtml,
    toast,
    showModal,
    closeModal,
    launchConfetti,
    renderYouTubeBlock
  };
})();

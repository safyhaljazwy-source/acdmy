window.DSA = window.DSA || {};

(function () {
  function renderDigitalLab(container, filterStation = 'all') {
    const state = window.DSA.Store.getState();
    const user = window.DSA.Store.getCurrentUser();
    const prog = user.role === 'student' ? window.DSA.Store.ensureStudentProgress(user) : { completedLabs: [] };
    const tasks = state.labTasks || [];

    container.innerHTML = `
      <div class="hero-banner" style="background:linear-gradient(135deg,#0b1530,#0891b2);">
        <div>
          <h1>🧪 المعمل الرقمي التفاعلي (Digital Lab)</h1>
          <p>طبّق المهارات عمليًا داخل محاكيات تفاعلية لبرامج Word و PowerPoint و Excel و Access و Windows واحصل على تقييم فوري!</p>
        </div>
        <div class="badge badge-turquoise" style="font-size:0.95rem;padding:8px 16px;">
          المهام المنجزة: ${prog.completedLabs.length} / ${tasks.length}
        </div>
      </div>

      <div class="admin-tabs" id="lab-station-tabs">
        ${tasks.map(t => {
          const st = state.stations.find(s => s.id === t.stationId);
          const done = prog.completedLabs.includes(t.id);
          return `
            <button type="button" class="admin-tab-btn ${filterStation === t.stationId || (filterStation === 'all' && t.stationId === 'word') ? 'active' : ''}" data-lab-station="${t.stationId}">
              ${done ? '✅' : '🧪'} ${st ? st.shortTitle : t.stationId}
            </button>
          `;
        }).join('')}
      </div>

      <div id="lab-active-stage"></div>
    `;

    const activeStation = filterStation === 'all' ? 'word' : filterStation;
    const renderStage = (stId) => {
      container.querySelectorAll('[data-lab-station]').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-lab-station') === stId);
      });
      const task = tasks.find(t => t.stationId === stId) || tasks[0];
      const stage = document.getElementById('lab-active-stage');
      if (!task || !stage) return;

      const isDone = prog.completedLabs.includes(task.id);
      stage.innerHTML = `
        <div class="card" style="margin-bottom:18px;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
            <div>
              <h2 style="margin:0 0 4px;">${window.DSA.UI.escHtml(task.title)}</h2>
              <p style="margin:0;color:var(--text-muted);">${window.DSA.UI.escHtml(task.subtitle)}</p>
            </div>
            <div>
              ${isDone
                ? '<span class="badge badge-success" style="font-size:0.9rem;">✓ تم إنجاز هذه المهمة بنجاح</span>'
                : `<span class="badge badge-purple" style="font-size:0.9rem;">المكافأة: +${task.pointsReward} نقطة و ⭐ +${task.starsReward}</span>`}
            </div>
          </div>
          <div style="background:#f8fafc;border:1px solid var(--border-color);border-radius:10px;padding:12px 16px;">
            <strong style="display:block;margin-bottom:6px;">📋 خطوات التنفيذ المطلوبة:</strong>
            <ol style="margin:0;padding-right:20px;">
              ${task.instructions.map(ins => `<li>${window.DSA.UI.escHtml(ins)}</li>`).join('')}
            </ol>
          </div>
        </div>
        <div id="lab-simulator-mount"></div>
      `;

      const mount = document.getElementById('lab-simulator-mount');
      if (stId === 'word') mountWordLab(mount, task, user);
      else if (stId === 'powerpoint') mountPptLab(mount, task, user);
      else if (stId === 'excel') mountExcelLab(mount, task, user);
      else if (stId === 'access') mountAccessLab(mount, task, user);
      else if (stId === 'windows') mountWindowsLab(mount, task, user);
    };

    container.querySelectorAll('[data-lab-station]').forEach(btn => {
      btn.onclick = () => renderStage(btn.getAttribute('data-lab-station'));
    });
    renderStage(activeStation);
  }

  async function completeLabTask(user, task) {
    if (!user || user.role !== 'student') {
      window.DSA.UI.toast('معاينة الأدمن: التقييم يعمل بنجاح! (+نقاط مخصصة للطلاب)', 'success');
      return;
    }
    const Store = window.DSA.Store;
    const prog = Store.ensureStudentProgress(user);
    if (prog.completedLabs.includes(task.id)) {
      window.DSA.UI.toast('🎉 عمل رائع! المهمة مكتملة بالفعل في حسابك.', 'success');
      return;
    }

    try {
      const res = await Store.performStudentAction('complete-lab', { taskId: task.id }, () => {
        prog.completedLabs.push(task.id);
        Store.save();
        window.DSA.Gamification.awardPointsAndStars(user, task.pointsReward, task.starsReward, `إتمام ${task.title}`);
        return { awarded: true };
      });
      if (res && res.awarded) {
        window.DSA.UI.launchConfetti();
        if (window.DSA.Firebase && !Store.isStudentPreviewMode()) {
          window.DSA.UI.toast(`✨ إتمام ${task.title}: +${task.pointsReward} نقطة و ⭐ +${task.starsReward} نجوم`, 'reward');
        }
        window.DSA.App.refreshTopbarStats();
      }
    } catch (err) {
      window.DSA.UI.toast((err && err.message) || 'تعذر حفظ إنجاز المعمل الرقمي.', 'danger');
    }
  }

  /* ========================================================================
     1. Word Interactive Lab
     ======================================================================== */
  function mountWordLab(mount, task, user) {
    const docState = {
      titleText: 'تقرير حول التحول الرقمي',
      bodyText: 'يعد التحول الرقمي ركيزة أساسية في تطوير التعليم وسوق العمل، حيث يساعد الطلاب على إتقان مهارات الحاسوب وإنتاج الأبحاث المنسقة.',
      heading1: false,
      titleCenter: false,
      bodyJustify: false,
      rtl: true,
      hasTable: false,
      hasHeader: false,
      hasWatermark: false
    };

    function draw() {
      mount.innerHTML = `
        <div class="lab-workspace">
          <div class="lab-toolbar">
            <button type="button" class="lab-tool-btn ${docState.heading1 ? 'active' : ''}" id="wl-h1">H1 نمط Heading 1</button>
            <button type="button" class="lab-tool-btn ${docState.titleCenter ? 'active' : ''}" id="wl-center">≡ توسيط العنوان</button>
            <button type="button" class="lab-tool-btn ${docState.bodyJustify ? 'active' : ''}" id="wl-justify">☰ ضبط الفقرة Justify</button>
            <button type="button" class="lab-tool-btn ${docState.rtl ? 'active' : ''}" id="wl-rtl">⇄ اتجاه عربي RTL</button>
            <button type="button" class="lab-tool-btn ${docState.hasTable ? 'active' : ''}" id="wl-table">⊞ إدراج جدول</button>
            <button type="button" class="lab-tool-btn ${docState.hasHeader ? 'active' : ''}" id="wl-header">📄 إضافة Header</button>
            <button type="button" class="lab-tool-btn ${docState.hasWatermark ? 'active' : ''}" id="wl-wm">💧 علامة مائية Watermark</button>
          </div>
          <div class="word-sim-canvas" style="position:relative;direction:${docState.rtl ? 'rtl' : 'ltr'};">
            ${docState.hasWatermark ? `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:2.4rem;font-weight:900;color:rgba(43,87,154,0.09);transform:rotate(-22deg);pointer-events:none;">أكاديمية المهارات الرقمية</div>` : ''}
            ${docState.hasHeader ? `<div style="border-bottom:1px solid #cbd5e1;padding-bottom:6px;margin-bottom:14px;font-size:0.82rem;color:#64748b;display:flex;justify-content:space-between;"><span>رأس الصفحة: بحث المهارات الرقمية</span><span>صفحة 1</span></div>` : ''}
            <div class="form-group">
              <label class="form-label">عنوان البحث:</label>
              <input type="text" id="wl-title-input" class="form-control" value="${window.DSA.UI.escHtml(docState.titleText)}"
                style="${docState.heading1 ? 'font-size:1.4rem;font-weight:800;color:#2b579a;' : ''} text-align:${docState.titleCenter ? 'center' : 'right'};">
            </div>
            <div class="form-group">
              <label class="form-label">فقرة الموضوع:</label>
              <textarea id="wl-body-input" class="form-control" style="text-align:${docState.bodyJustify ? 'justify' : 'right'};line-height:1.85;">${window.DSA.UI.escHtml(docState.bodyText)}</textarea>
            </div>
            ${docState.hasTable ? `
              <table class="data-table" style="margin-top:12px;">
                <thead><tr><th>المهارة</th><th>الأداة المستخدمة</th><th>الفائدة</th></tr></thead>
                <tbody>
                  <tr><td>الفهرس التلقائي</td><td>Styles + Table of Contents</td><td>ترقيم آلي للأبحاث</td></tr>
                  <tr><td>حماية التنسيق</td><td>Export PDF</td><td>ثبات الطباعة</td></tr>
                </tbody>
              </table>
            ` : ''}
          </div>
          <div style="padding:14px 18px;background:#f8fafc;border-top:1px solid var(--border-color);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div id="wl-eval-msg" style="font-size:0.9rem;color:var(--text-secondary);">طبّق الأدوات المطلوبة ثم اضغط زر التقييم.</div>
            <button type="button" class="btn btn-primary" id="wl-eval-btn">✅ تقييم مهمة Word</button>
          </div>
        </div>
      `;

      document.getElementById('wl-title-input').oninput = e => { docState.titleText = e.target.value; };
      document.getElementById('wl-body-input').oninput = e => { docState.bodyText = e.target.value; };
      document.getElementById('wl-h1').onclick = () => { docState.heading1 = !docState.heading1; draw(); };
      document.getElementById('wl-center').onclick = () => { docState.titleCenter = !docState.titleCenter; draw(); };
      document.getElementById('wl-justify').onclick = () => { docState.bodyJustify = !docState.bodyJustify; draw(); };
      document.getElementById('wl-rtl').onclick = () => { docState.rtl = !docState.rtl; draw(); };
      document.getElementById('wl-table').onclick = () => { docState.hasTable = !docState.hasTable; draw(); };
      document.getElementById('wl-header').onclick = () => { docState.hasHeader = !docState.hasHeader; draw(); };
      document.getElementById('wl-wm').onclick = () => { docState.hasWatermark = !docState.hasWatermark; draw(); };

      document.getElementById('wl-eval-btn').onclick = () => {
        const missing = [];
        if (docState.titleText.trim().length < 4) missing.push('كتابة عنوان واضح للبحث');
        if (docState.bodyText.trim().length < 30) missing.push('كتابة فقرة من سطرين على الأقل');
        if (!docState.heading1) missing.push('تطبيق نمط Heading 1 على العنوان');
        if (!docState.titleCenter) missing.push('توسيط العنوان (Center)');
        if (!docState.bodyJustify) missing.push('تطبيق الضبط الكامل (Justify) للفقرة');
        if (!docState.hasTable) missing.push('إدراج جدول مقارنة');
        if (!docState.hasHeader) missing.push('إضافة رأس الصفحة (Header)');
        if (!docState.hasWatermark) missing.push('إضافة علامة مائية (Watermark)');

        const msgEl = document.getElementById('wl-eval-msg');
        if (missing.length > 0) {
          msgEl.innerHTML = `<span style="color:var(--danger);font-weight:700;">⚠️ عناصر متبقية: ${missing.join(' • ')}</span>`;
          window.DSA.UI.toast('أكمل العناصر المتبقية في المستند أولًا!', 'warning');
        } else {
          msgEl.innerHTML = `<span style="color:var(--success);font-weight:800;">🎉 ممتاز! جميع متطلبات تنسيق البحث الأكاديمي مكتملة 100%.</span>`;
          completeLabTask(user, task);
        }
      };
    }
    draw();
  }

  /* ========================================================================
     2. PowerPoint Interactive Lab
     ======================================================================== */
  function mountPptLab(mount, task, user) {
    const pptState = {
      themeBg: '#0b1530',
      transition: 'Fade',
      animation: 'Fly In',
      previewed: false,
      activeIdx: 0,
      slides: [
        { title: 'مهارات المستقبل الرقمي', body: 'عرض تقديمي تفاعلي من إعداد الطالب' },
        { title: 'أهمية برامج Office', body: 'إتقان Word و PowerPoint و Excel يرفع فرص التوظيف والتميز الجامعي.' },
        { title: 'إحصائيات الإنتاجية', body: 'استخدام الاختصارات والدوال يختصر أكثر من 50% من وقت العمل المكتبي.' }
      ]
    };

    function draw() {
      const active = pptState.slides[pptState.activeIdx] || pptState.slides[0];
      mount.innerHTML = `
        <div class="lab-workspace">
          <div class="lab-toolbar">
            <button type="button" class="lab-tool-btn" id="pl-add">➕ شريحة جديدة (${pptState.slides.length})</button>
            <select id="pl-theme" class="form-control" style="width:auto;padding:5px 10px;">
              <option value="#0b1530" ${pptState.themeBg === '#0b1530' ? 'selected' : ''}>ثيم: أزرق داكن</option>
              <option value="#5227c7" ${pptState.themeBg === '#5227c7' ? 'selected' : ''}>ثيم: بنفسجي</option>
              <option value="#9a3412" ${pptState.themeBg === '#9a3412' ? 'selected' : ''}>ثيم: برتقالي PowerPoint</option>
            </select>
            <select id="pl-trans" class="form-control" style="width:auto;padding:5px 10px;">
              <option value="Fade" ${pptState.transition === 'Fade' ? 'selected' : ''}>Transition: Fade</option>
              <option value="Morph" ${pptState.transition === 'Morph' ? 'selected' : ''}>Transition: Morph</option>
              <option value="Push" ${pptState.transition === 'Push' ? 'selected' : ''}>Transition: Push</option>
            </select>
            <select id="pl-anim" class="form-control" style="width:auto;padding:5px 10px;">
              <option value="Fly In" ${pptState.animation === 'Fly In' ? 'selected' : ''}>Animation: Fly In</option>
              <option value="Zoom" ${pptState.animation === 'Zoom' ? 'selected' : ''}>Animation: Zoom</option>
            </select>
            <button type="button" class="btn btn-turquoise btn-sm" id="pl-preview">▶ تشغيل العرض (F5)</button>
          </div>
          <div style="display:grid;grid-template-columns:220px 1fr;gap:14px;padding:16px;">
            <div style="display:flex;flex-direction:column;gap:8px;max-height:300px;overflow-y:auto;">
              ${pptState.slides.map((s, i) => `
                <button type="button" class="btn ${i === pptState.activeIdx ? 'btn-primary' : 'btn-outline'} btn-sm" data-slide-idx="${i}" style="justify-content:flex-start;text-align:right;white-space:normal;">
                  ${i + 1}. ${window.DSA.UI.escHtml(s.title || 'شريحة بدون عنوان')}
                </button>
              `).join('')}
            </div>
            <div style="background:${pptState.themeBg};color:#ffffff;border-radius:14px;padding:24px;min-height:260px;display:flex;flex-direction:column;justify-content:center;gap:14px;">
              <input type="text" id="pl-slide-title" class="form-control" value="${window.DSA.UI.escHtml(active.title)}" placeholder="عنوان الشريحة" style="font-size:1.25rem;font-weight:800;">
              <textarea id="pl-slide-body" class="form-control" placeholder="محتوى الشريحة">${window.DSA.UI.escHtml(active.body)}</textarea>
              <div style="font-size:0.82rem;color:#cbd5e1;">
                الشريحة ${pptState.activeIdx + 1} من ${pptState.slides.length} • الانتقال: ${pptState.transition} • الحركة: ${pptState.animation}
              </div>
            </div>
          </div>
          <div style="padding:14px 18px;background:#f8fafc;border-top:1px solid var(--border-color);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div id="pl-eval-msg" style="font-size:0.9rem;">العدد الحالي: <strong>${pptState.slides.length}</strong> شرائح (المطلوب 5 شرائح فأكثر + معاينة العرض).</div>
            <button type="button" class="btn btn-primary" id="pl-eval-btn">✅ تقييم عرض PowerPoint</button>
          </div>
        </div>
      `;

      mount.querySelectorAll('[data-slide-idx]').forEach(b => {
        b.onclick = () => { pptState.activeIdx = Number(b.getAttribute('data-slide-idx')); draw(); };
      });
      document.getElementById('pl-slide-title').oninput = e => { pptState.slides[pptState.activeIdx].title = e.target.value; };
      document.getElementById('pl-slide-body').oninput = e => { pptState.slides[pptState.activeIdx].body = e.target.value; };
      document.getElementById('pl-theme').onchange = e => { pptState.themeBg = e.target.value; draw(); };
      document.getElementById('pl-trans').onchange = e => { pptState.transition = e.target.value; draw(); };
      document.getElementById('pl-anim').onchange = e => { pptState.animation = e.target.value; draw(); };
      document.getElementById('pl-add').onclick = () => {
        pptState.slides.push({ title: `الشريحة رقم ${pptState.slides.length + 1}`, body: 'اكتب نقاطًا مختصرة واضحة هنا...' });
        pptState.activeIdx = pptState.slides.length - 1;
        draw();
      };
      document.getElementById('pl-preview').onclick = () => {
        pptState.previewed = true;
        let idx = 0;
        const showModalSlide = () => {
          const sl = pptState.slides[idx];
          window.DSA.UI.showModal({
            title: `معاينة العرض التقديمي (${idx + 1} / ${pptState.slides.length})`,
            size: 'modal-lg',
            bodyHtml: `
              <div style="background:${pptState.themeBg};color:#fff;border-radius:14px;padding:48px 32px;text-align:center;min-height:290px;display:flex;flex-direction:column;justify-content:center;animation:fadeIn 0.4s ease;">
                <h1 style="margin:0 0 16px;font-size:2rem;">${window.DSA.UI.escHtml(sl.title)}</h1>
                <p style="font-size:1.15rem;color:#e2e8f0;max-width:620px;margin:0 auto;">${window.DSA.UI.escHtml(sl.body)}</p>
                <div style="margin-top:26px;font-size:0.82rem;color:#67e8f9;">Transition: ${pptState.transition} • Animation: ${pptState.animation}</div>
              </div>
            `,
            footerHtml: `
              <button type="button" class="btn btn-outline" id="pv-prev" ${idx === 0 ? 'disabled' : ''}>الشريحة السابقة</button>
              <button type="button" class="btn btn-primary" id="pv-next">${idx === pptState.slides.length - 1 ? 'إنهاء العرض' : 'الشريحة التالية ⬅'}</button>
            `
          });
          document.getElementById('pv-prev').onclick = () => { if (idx > 0) { idx--; showModalSlide(); } };
          document.getElementById('pv-next').onclick = () => {
            if (idx < pptState.slides.length - 1) { idx++; showModalSlide(); }
            else { window.DSA.UI.closeModal(); draw(); }
          };
        };
        showModalSlide();
      };

      document.getElementById('pl-eval-btn').onclick = () => {
        const missing = [];
        if (pptState.slides.length < 5) missing.push(`إضافة شرائح ليصبح المجموع 5 شرائح على الأقل (حاليًا ${pptState.slides.length})`);
        if (pptState.slides.some(s => !s.title.trim() || !s.body.trim())) missing.push('تعبئة العنوان والمحتوى في كل شريحة');
        if (!pptState.previewed) missing.push('تشغيل معاينة العرض (▶ تشغيل العرض)');
        const msgEl = document.getElementById('pl-eval-msg');
        if (missing.length > 0) {
          msgEl.innerHTML = `<span style="color:var(--danger);font-weight:700;">⚠️ متبقي: ${missing.join(' • ')}</span>`;
          window.DSA.UI.toast('أكمل الشروط المطلوبة للعرض التقديمي!', 'warning');
        } else {
          msgEl.innerHTML = `<span style="color:var(--success);font-weight:800;">🎉 رائع! عرض احترافي متكامل من ${pptState.slides.length} شرائح.</span>`;
          completeLabTask(user, task);
        }
      };
    }
    draw();
  }

  /* ========================================================================
     3. Excel Interactive Spreadsheet & Real Formula Engine
     ======================================================================== */
  function mountExcelLab(mount, task, user) {
    const sheet = {
      A2: 'سارة أحمد', B2: '90', C2: '85', D2: '95', E2: '', F2: '', G2: '',
      A3: 'عمر خالد', B3: '70', C3: '65', D3: '75', E3: '=SUM(B3:D3)', F3: '=AVERAGE(B3:D3)', G3: '=IF(E3>=150,"ناجح","راسب")',
      A4: 'ليلى حسن', B4: '40', C4: '45', D4: '50', E4: '=SUM(B4:D4)', F4: '=AVERAGE(B4:D4)', G4: '=IF(E4>=150,"ناجح","راسب")',
      E5: ''
    };

    function getRangeValues(rangeStr, visited) {
      const [start, end] = rangeStr.trim().toUpperCase().split(':');
      if (!end) return [toNum(evalCell(start, visited))];
      const col1 = start.charCodeAt(0), row1 = parseInt(start.slice(1), 10);
      const col2 = end.charCodeAt(0), row2 = parseInt(end.slice(1), 10);
      const vals = [];
      for (let c = Math.min(col1, col2); c <= Math.max(col1, col2); c++) {
        for (let r = Math.min(row1, row2); r <= Math.max(row1, row2); r++) {
          const ref = String.fromCharCode(c) + r;
          vals.push(evalCell(ref, visited));
        }
      }
      return vals;
    }

    function toNum(v) {
      const n = parseFloat(v);
      return isNaN(n) ? 0 : n;
    }

    function evalCell(ref, visited = new Set()) {
      ref = ref.toUpperCase();
      if (visited.has(ref)) return '#CYCLE!';
      const raw = (sheet[ref] ?? '').toString().trim();
      if (!raw.startsWith('=')) return raw;
      const nextVisited = new Set(visited);
      nextVisited.add(ref);
      const expr = raw.slice(1).trim();

      let m;
      if ((m = expr.match(/^SUM\(([^)]+)\)$/i))) {
        const vals = getRangeValues(m[1], nextVisited).map(toNum);
        return vals.reduce((a, b) => a + b, 0);
      }
      if ((m = expr.match(/^AVERAGE\(([^)]+)\)$/i))) {
        const vals = getRangeValues(m[1], nextVisited).map(toNum);
        return vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10 : 0;
      }
      if ((m = expr.match(/^MAX\(([^)]+)\)$/i))) {
        const vals = getRangeValues(m[1], nextVisited).map(toNum);
        return Math.max(...vals);
      }
      if ((m = expr.match(/^MIN\(([^)]+)\)$/i))) {
        const vals = getRangeValues(m[1], nextVisited).map(toNum);
        return Math.min(...vals);
      }
      if ((m = expr.match(/^COUNT\(([^)]+)\)$/i))) {
        const vals = getRangeValues(m[1], nextVisited).filter(v => v !== '' && !isNaN(parseFloat(v)));
        return vals.length;
      }
      if ((m = expr.match(/^IF\(\s*([A-Z]\d+)\s*(>=|<=|>|<|=)\s*(\d+)\s*,\s*"([^"]*)"\s*,\s*"([^"]*)"\s*\)$/i))) {
        const left = toNum(evalCell(m[1], nextVisited));
        const op = m[2], right = parseFloat(m[3]);
        let ok = false;
        if (op === '>=') ok = left >= right;
        else if (op === '<=') ok = left <= right;
        else if (op === '>') ok = left > right;
        else if (op === '<') ok = left < right;
        else if (op === '=') ok = left === right;
        return ok ? m[4] : m[5];
      }
      return '#SYNTAX?';
    }

    function refreshComputedCells() {
      ['E2', 'F2', 'G2', 'E3', 'F3', 'G3', 'E4', 'F4', 'G4', 'E5'].forEach(ref => {
        const disp = document.getElementById('disp-' + ref);
        if (disp) disp.textContent = evalCell(ref);
      });
    }

    mount.innerHTML = `
      <div class="lab-workspace">
        <div class="lab-toolbar">
          <span style="font-weight:800;color:#166534;">fx المحرك التفاعلي لدوال Excel:</span>
          <button type="button" class="lab-tool-btn" id="xl-fill-hint">💡 إدراج مثال جاهز للتجربة</button>
          <span style="font-size:0.82rem;color:var(--text-muted);">انقر داخل الخلايا الصفراء واكتب المعادلات مثل <code>=SUM(B2:D2)</code></span>
        </div>
        <div style="padding:16px;overflow-x:auto;">
          <table class="excel-sim-table">
            <thead>
              <tr>
                <th>#</th>
                <th>A (الطالب)</th>
                <th>B (Word)</th>
                <th>C (PPT)</th>
                <th>D (Access)</th>
                <th>E (المجموع =SUM)</th>
                <th>F (المتوسط =AVERAGE)</th>
                <th>G (الحالة =IF)</th>
              </tr>
            </thead>
            <tbody>
              ${[2, 3, 4].map(r => `
                <tr>
                  <th>${r}</th>
                  <td>${sheet['A' + r]}</td>
                  <td><input class="excel-cell-input" data-cell="B${r}" value="${sheet['B' + r]}"></td>
                  <td><input class="excel-cell-input" data-cell="C${r}" value="${sheet['C' + r]}"></td>
                  <td><input class="excel-cell-input" data-cell="D${r}" value="${sheet['D' + r]}"></td>
                  <td style="background:${r === 2 ? '#fef9c3' : '#f8fafc'};">
                    <input class="excel-cell-input" data-cell="E${r}" value="${window.DSA.UI.escHtml(sheet['E' + r])}" placeholder="=SUM(B${r}:D${r})">
                    <div id="disp-E${r}" style="font-size:0.78rem;color:#15803d;font-weight:800;"></div>
                  </td>
                  <td style="background:${r === 2 ? '#fef9c3' : '#f8fafc'};">
                    <input class="excel-cell-input" data-cell="F${r}" value="${window.DSA.UI.escHtml(sheet['F' + r])}" placeholder="=AVERAGE(B${r}:D${r})">
                    <div id="disp-F${r}" style="font-size:0.78rem;color:#0369a1;font-weight:800;"></div>
                  </td>
                  <td style="background:${r === 2 ? '#fef9c3' : '#f8fafc'};">
                    <input class="excel-cell-input" data-cell="G${r}" value='${window.DSA.UI.escHtml(sheet['G' + r])}' placeholder='=IF(E${r}>=150,"ناجح","راسب")'>
                    <div id="disp-G${r}" style="font-size:0.78rem;color:#6c3ce9;font-weight:800;"></div>
                  </td>
                </tr>
              `).join('')}
              <tr>
                <th>5</th>
                <td colspan="4" style="text-align:right;font-weight:800;background:#f1f5f9;">أعلى مجموع بالصف (استخدم دالة MAX في E5):</td>
                <td style="background:#fef9c3;">
                  <input class="excel-cell-input" data-cell="E5" value="${window.DSA.UI.escHtml(sheet.E5)}" placeholder="=MAX(E2:E4)">
                  <div id="disp-E5" style="font-size:0.82rem;color:#15803d;font-weight:900;"></div>
                </td>
                <td colspan="2" style="background:#f1f5f9;font-size:0.8rem;color:#64748b;">تتحدث النتائج تلقائيًا فور كتابة المعادلة</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div style="padding:14px 18px;background:#f8fafc;border-top:1px solid var(--border-color);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div id="xl-eval-msg" style="font-size:0.9rem;">اكتب المعادلات في الخلايا الصفراء (E2, F2, G2, E5) ثم اضغط تقييم.</div>
          <button type="button" class="btn btn-success" id="xl-eval-btn">✅ تقييم كشف الدرجات</button>
        </div>
      </div>
    `;

    mount.querySelectorAll('[data-cell]').forEach(inp => {
      inp.oninput = () => {
        sheet[inp.getAttribute('data-cell')] = inp.value;
        refreshComputedCells();
      };
    });

    document.getElementById('xl-fill-hint').onclick = () => {
      sheet.E2 = '=SUM(B2:D2)';
      sheet.F2 = '=AVERAGE(B2:D2)';
      sheet.G2 = '=IF(E2>=150,"ناجح","راسب")';
      sheet.E5 = '=MAX(E2:E4)';
      mount.querySelector('[data-cell="E2"]').value = sheet.E2;
      mount.querySelector('[data-cell="F2"]').value = sheet.F2;
      mount.querySelector('[data-cell="G2"]').value = sheet.G2;
      mount.querySelector('[data-cell="E5"]').value = sheet.E5;
      refreshComputedCells();
    };

    document.getElementById('xl-eval-btn').onclick = () => {
      const e2 = evalCell('E2'), f2 = evalCell('F2'), g2 = evalCell('G2'), e5 = evalCell('E5');
      const issues = [];
      if (!/^=SUM\(/i.test(sheet.E2.trim()) || Number(e2) !== (Number(sheet.B2) + Number(sheet.C2) + Number(sheet.D2))) {
        issues.push('الخلية E2 يجب أن تحتوي على =SUM(B2:D2)');
      }
      if (!/^=AVERAGE\(/i.test(sheet.F2.trim()) || isNaN(Number(f2))) {
        issues.push('الخلية F2 يجب أن تحتوي على =AVERAGE(B2:D2)');
      }
      if (!/^=IF\(/i.test(sheet.G2.trim()) || !['ناجح', 'راسب'].includes(String(g2))) {
        issues.push('الخلية G2 يجب أن تحتوي على =IF(E2>=150,"ناجح","راسب")');
      }
      if (!/^=MAX\(/i.test(sheet.E5.trim()) || isNaN(Number(e5))) {
        issues.push('الخلية E5 يجب أن تحتوي على =MAX(E2:E4)');
      }
      const msgEl = document.getElementById('xl-eval-msg');
      if (issues.length) {
        msgEl.innerHTML = `<span style="color:var(--danger);font-weight:700;">⚠️ راجع: ${issues.join(' • ')}</span>`;
        window.DSA.UI.toast('تأكد من كتابة المعادلات بالصيغة الصحيحة بدءًا بعلامة =', 'warning');
      } else {
        msgEl.innerHTML = `<span style="color:var(--success);font-weight:800;">🎉 ممتاز! جميع المعادلات تعمل بدقة: المجموع=${e2}، المتوسط=${f2}، التقدير=${g2}، أعلى مجموع=${e5}.</span>`;
        completeLabTask(user, task);
      }
    };

    refreshComputedCells();
  }

  /* ========================================================================
     4. Access Interactive Database Lab
     ======================================================================== */
  function mountAccessLab(mount, task, user) {
    const db = {
      primaryKeySet: false,
      studentIdType: 'Short Text',
      relationLinked: false,
      queryRan: false,
      minScoreFilter: 80,
      records: [
        { id: 101, name: 'ندى طارق', course: 'Excel', score: 94 },
        { id: 102, name: 'يوسف سامي', course: 'Word', score: 72 },
        { id: 103, name: 'مريم عادل', course: 'Access', score: 88 }
      ],
      addedRecord: false
    };

    function draw() {
      const filtered = db.records.filter(r => r.score >= db.minScoreFilter);
      mount.innerHTML = `
        <div class="lab-workspace" style="padding:18px;">
          <div class="form-row" style="margin-bottom:16px;">
            <div class="card">
              <h4 style="margin-top:0;color:#a4373a;">1️⃣ تصميم جدول الطلاب (Design View)</h4>
              <div class="form-group">
                <label class="form-label">نوع حقل StudentID:</label>
                <select id="ac-type" class="form-control">
                  <option value="Short Text" ${db.studentIdType === 'Short Text' ? 'selected' : ''}>Short Text</option>
                  <option value="AutoNumber" ${db.studentIdType === 'AutoNumber' ? 'selected' : ''}>AutoNumber (ترقيم تلقائي)</option>
                  <option value="Yes/No" ${db.studentIdType === 'Yes/No' ? 'selected' : ''}>Yes/No</option>
                </select>
              </div>
              <button type="button" class="btn ${db.primaryKeySet ? 'btn-success' : 'btn-outline'} btn-sm" id="ac-pk-btn">
                🔑 ${db.primaryKeySet ? 'تم تعيين StudentID كمفتاح أساسي' : 'تعيين StudentID كمفتاح أساسي Primary Key'}
              </button>
            </div>

            <div class="card">
              <h4 style="margin-top:0;color:#a4373a;">2️⃣ العلاقات بين الجداول (Relationships)</h4>
              <p style="font-size:0.86rem;color:var(--text-secondary);">اربط <code>tbl_Students.StudentID</code> مع <code>tbl_Grades.StudentID</code> بعلاقة رأس بأطراف (1:∞) مع التكامل المرجعي.</p>
              <button type="button" class="btn ${db.relationLinked ? 'btn-success' : 'btn-primary'} btn-sm" id="ac-rel-btn">
                🔗 ${db.relationLinked ? '✓ تم إنشاء علاقة 1:∞ بنجاح' : 'ربط الجدولين بعلاقة One-to-Many'}
              </button>
            </div>
          </div>

          <div class="form-row" style="margin-bottom:16px;">
            <div class="card">
              <h4 style="margin-top:0;">3️⃣ نموذج إدخال طالب جديد (Form)</h4>
              <div class="form-row">
                <input type="text" id="ac-new-name" class="form-control" placeholder="اسم الطالب">
                <input type="number" id="ac-new-score" class="form-control" placeholder="الدرجة (مثال 91)" min="0" max="100">
              </div>
              <button type="button" class="btn btn-turquoise btn-sm" id="ac-add-rec" style="margin-top:10px;">➕ إضافة السجل للجدول</button>
            </div>

            <div class="card">
              <h4 style="margin-top:0;">4️⃣ تشغيل استعلام التصفية (Query)</h4>
              <p style="font-size:0.85rem;margin-bottom:8px;">الشرط (Criteria): عرض الطلاب الحاصلين على درجة &gt;= 80</p>
              <button type="button" class="btn ${db.queryRan ? 'btn-success' : 'btn-warning'} btn-sm" id="ac-run-q">❗ Run Query (تشغيل الاستعلام)</button>
            </div>
          </div>

          <div class="table-wrap" style="margin-bottom:14px;">
            <table class="data-table">
              <thead><tr><th>StudentID 🔑</th><th>اسم الطالب</th><th>المادة</th><th>الدرجة</th></tr></thead>
              <tbody>
                ${(db.queryRan ? filtered : db.records).map(r => `
                  <tr><td>${r.id}</td><td>${window.DSA.UI.escHtml(r.name)}</td><td>${r.course}</td><td><strong>${r.score}</strong></td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div id="ac-eval-msg" style="font-size:0.9rem;">${db.queryRan ? 'عرض نتائج الاستعلام (الدرجة >= 80).' : 'عرض جميع سجلات الجدول.'}</div>
            <button type="button" class="btn btn-primary" id="ac-eval-btn">✅ تقييم قاعدة بيانات Access</button>
          </div>
        </div>
      `;

      document.getElementById('ac-type').onchange = e => { db.studentIdType = e.target.value; draw(); };
      document.getElementById('ac-pk-btn').onclick = () => { db.primaryKeySet = true; draw(); };
      document.getElementById('ac-rel-btn').onclick = () => { db.relationLinked = true; draw(); };
      document.getElementById('ac-run-q').onclick = () => { db.queryRan = true; draw(); };
      document.getElementById('ac-add-rec').onclick = () => {
        const name = document.getElementById('ac-new-name').value.trim();
        const score = Number(document.getElementById('ac-new-score').value);
        if (!name || isNaN(score)) {
          window.DSA.UI.toast('أدخل اسم الطالب ودرجته أولًا!', 'warning');
          return;
        }
        db.records.push({ id: 101 + db.records.length, name, course: 'Office', score });
        db.addedRecord = true;
        draw();
      };

      document.getElementById('ac-eval-btn').onclick = () => {
        const missing = [];
        if (db.studentIdType !== 'AutoNumber') missing.push('ضبط نوع StudentID إلى AutoNumber');
        if (!db.primaryKeySet) missing.push('تعيين المفتاح الأساسي 🔑');
        if (!db.relationLinked) missing.push('ربط الجدولين بعلاقة One-to-Many');
        if (!db.addedRecord) missing.push('إضافة سجل طالب جديد');
        if (!db.queryRan) missing.push('تشغيل الاستعلام Run Query');
        const msgEl = document.getElementById('ac-eval-msg');
        if (missing.length) {
          msgEl.innerHTML = `<span style="color:var(--danger);font-weight:700;">⚠️ متبقي: ${missing.join(' • ')}</span>`;
          window.DSA.UI.toast('أكمل خطوات بناء قاعدة البيانات!', 'warning');
        } else {
          msgEl.innerHTML = `<span style="color:var(--success);font-weight:800;">🎉 ممتاز! قاعدة بيانات الطلاب مصممة ومربوطة وتعمل بكفاءة.</span>`;
          completeLabTask(user, task);
        }
      };
    }
    draw();
  }

  /* ========================================================================
     5. Windows Keyboard Shortcuts Interactive Lab
     ======================================================================== */
  function mountWindowsLab(mount, task, user) {
    const challenges = [
      { prompt: 'تريد فتح مستكشف الملفات (File Explorer) فورًا من أي مكان:', answer: 'Win + E', choices: ['Win + E', 'Win + L', 'Ctrl + C', 'Ctrl + S'] },
      { prompt: 'توقّف برنامج ثقيل عن العمل وتريد فتح مدير المهام (Task Manager) مباشرة:', answer: 'Ctrl + Shift + Esc', choices: ['Ctrl + Z', 'Ctrl + Shift + Esc', 'Win + D', 'Alt + Tab'] },
      { prompt: 'ستغادر جهازك في الجامعة للحظات وتريد قفل الشاشة فورًا (Lock):', answer: 'Win + L', choices: ['Win + R', 'Win + E', 'Win + L', 'Ctrl + X'] },
      { prompt: 'حذفت سطرًا مهمًا عن طريق الخطأ وتريد التراجع فورًا (Undo):', answer: 'Ctrl + Z', choices: ['Ctrl + A', 'Ctrl + Z', 'Ctrl + V', 'Win + D'] },
      { prompt: 'تريد تصغير كل النوافذ المفتوحة لإظهار سطح المكتب فورًا:', answer: 'Win + D', choices: ['Win + D', 'Win + R', 'Alt + Tab', 'Ctrl + C'] },
      { prompt: 'تريد فتح نافذة التشغيل السريع (Run) لكتابة أمر مثل winword أو calc:', answer: 'Win + R', choices: ['Ctrl + S', 'Win + R', 'Ctrl + Shift + Esc', 'Win + E'] }
    ];

    let step = 0;
    let score = 0;

    function draw() {
      const cur = challenges[step];
      mount.innerHTML = `
        <div class="lab-workspace" style="padding:22px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <span class="badge badge-purple">التحدي ${step + 1} من ${challenges.length}</span>
            <span class="badge badge-success">الإجابات الصحيحة: ${score}</span>
          </div>
          <h3 style="margin:0 0 16px;">${cur.prompt}</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;">
            ${cur.choices.map(ch => `
              <button type="button" class="btn btn-outline btn-lg" data-win-choice="${ch}" dir="ltr" style="font-family:var(--font-mono);">
                ⌨️ ${ch}
              </button>
            `).join('')}
          </div>
        </div>
      `;

      mount.querySelectorAll('[data-win-choice]').forEach(btn => {
        btn.onclick = () => {
          const picked = btn.getAttribute('data-win-choice');
          if (picked === cur.answer) {
            score++;
            window.DSA.UI.toast(`أحسنت! الاختصار ${cur.answer} صحيح.`, 'success');
          } else {
            window.DSA.UI.toast(`الإجابة الصحيحة هي: ${cur.answer}`, 'warning');
          }
          if (step < challenges.length - 1) {
            step++;
            draw();
          } else {
            mount.innerHTML = `
              <div class="card" style="text-align:center;padding:30px;">
                <h2>🏁 انتهى تحدي اختصارات Windows!</h2>
                <p style="font-size:1.1rem;">نتيجتك: <strong>${score} / ${challenges.length}</strong></p>
                ${score >= 5
                  ? '<p style="color:var(--success);font-weight:800;">🎉 ممتاز! أتقنت اختصارات Windows الأساسية والمتقدمة.</p>'
                  : '<p style="color:var(--warning);font-weight:700;">حاول مجددًا لتحصل على 5/6 على الأقل لإتمام المهمة.</p>'}
                <button type="button" class="btn btn-primary" id="wl-retry">إعادة التحدي</button>
              </div>
            `;
            document.getElementById('wl-retry').onclick = () => { step = 0; score = 0; draw(); };
            if (score >= 5) completeLabTask(user, task);
          }
        };
      });
    }
    draw();
  }

  window.DSA.Lab = {
    renderDigitalLab
  };
})();

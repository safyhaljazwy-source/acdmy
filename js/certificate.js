window.DSA = window.DSA || {};

(function () {
  function generateCertificateRecord(user, finalScore) {
    const Store = window.DSA.Store;
    const prog = Store.ensureStudentProgress(user);
    if (!Store.isStudentPreviewMode() && !Store.isStudentEligibleForCertificate(user)) {
      return null;
    }
    if (prog.certificate) {
      if (finalScore > (prog.certificate.finalScore || 0)) {
        prog.certificate.finalScore = finalScore;
        Store.save();
      }
      return prog.certificate;
    }
    const serial = 'DSA-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000));
    prog.certificate = {
      id: serial,
      studentName: user.name,
      issuedDate: new Date().toISOString().slice(0, 10),
      finalScore: finalScore
    };
    Store.save();
    return prog.certificate;
  }

  function renderCertificateMarkup(certData, settings) {
    const esc = window.DSA.UI.escHtml;
    const academyAr = (settings && settings.academyNameAr) || 'أكاديمية المهارات الرقمية';
    const academyEn = (settings && settings.academyNameEn) || 'Digital Skills Academy';
    const ownerName = (settings && settings.ownerName) || 'Safia Aljazwi';
    const ownerMajor = (settings && settings.ownerMajor) || 'Safia Aljazwi';

    return `
      <div id="print-certificate-area" class="certificate-paper">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="assets/images/logo.svg" alt="الشعار" style="width:64px;height:64px;border-radius:14px;">
            <div style="text-align:right;">
              <div style="font-size:1.15rem;font-weight:800;color:#0b1530;">${esc(academyAr)}</div>
              <div style="font-size:0.86rem;font-weight:700;color:#6c3ce9;">${esc(academyEn)}</div>
            </div>
          </div>
          <div style="text-align:left;font-size:0.84rem;color:#475569;">
            <div>رقم الشهادة: <strong dir="ltr" style="color:#0b1530;">${esc(certData.id)}</strong></div>
            <div>تاريخ الإتمام: <strong dir="ltr">${esc(certData.issuedDate)}</strong></div>
          </div>
        </div>

        <div style="margin:20px 0 10px;">
          <span class="badge badge-purple" style="font-size:0.9rem;padding:6px 18px;">شهادة إتمام وإتقان معتمدة</span>
        </div>
        <h1 style="margin:10px 0 6px;font-size:2.1rem;color:#0b1530;">شهادة تخرج رقمية</h1>
        <p style="color:#475569;margin:0 0 18px;">تُشهد ${esc(academyAr)} بأن المتدرب / المتدربة:</p>

        <div style="font-size:2rem;font-weight:900;color:#6c3ce9;padding:10px 20px;border-bottom:2px dashed #cbd5e1;display:inline-block;margin-bottom:18px;">
          ${esc(certData.studentName)}
        </div>

        <p style="font-size:1.03rem;color:#1e293b;max-width:680px;margin:0 auto 22px;line-height:1.85;">
          قد أتمّ بنجاح جميع المحطات التعليمية الخمس (<strong>Word, PowerPoint, Excel, Access, مهارات Windows</strong>) والمهام التطبيقية في المعمل الرقمي، واجتاز الاختبار النهائي الشامل بتقدير متميز وبدرجة نهائية:
        </p>

        <div style="display:inline-flex;align-items:center;gap:14px;background:#f8fafc;border:2px solid #06b6d4;padding:10px 26px;border-radius:999px;margin-bottom:26px;">
          <span style="font-weight:800;color:#0b1530;">الدرجة النهائية:</span>
          <span style="font-size:1.45rem;font-weight:900;color:#0891b2;">${esc(certData.finalScore)}%</span>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-around;flex-wrap:wrap;gap:20px;margin-top:18px;padding-top:18px;border-top:1px solid #e2e8f0;">
          <div>
            <div style="font-weight:800;color:#0b1530;">إعداد وتنفيذ</div>
            <div style="font-size:0.98rem;font-weight:800;color:#6c3ce9;" dir="ltr">${esc(ownerName)}</div>
            <div style="font-size:0.8rem;color:#64748b;">صاحبة ومُعدّة الأكاديمية</div>
          </div>
          <img src="assets/images/cert-seal.svg" alt="ختم الأكاديمية" style="width:86px;height:86px;">
          <div>
            <div style="font-weight:800;color:#0b1530;">اعتماد المهارات الرقمية</div>
            <div style="font-size:0.84rem;color:#10b981;">✓ موثقة برقم تسلسلي</div>
            <div style="font-size:0.8rem;color:#64748b;" dir="ltr">${esc(academyEn)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function downloadCertificateAsImage(certData) {
    const state = window.DSA.Store.getState();
    const academyAr = state.settings.academyNameAr || 'أكاديمية المهارات الرقمية';
    const ownerName = state.settings.ownerName || 'Safia Aljazwi';
    const ownerMajor = state.settings.ownerMajor || 'Safia Aljazwi';
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 980;
    const ctx = canvas.getContext('2d');

    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Outer & inner frames
    ctx.strokeStyle = '#0b1530';
    ctx.lineWidth = 24;
    ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 6;
    ctx.strokeRect(52, 52, canvas.width - 104, canvas.height - 104);

    // Top decorative bar
    const grad = ctx.createLinearGradient(80, 80, 1320, 80);
    grad.addColorStop(0, '#0b1530');
    grad.addColorStop(0.5, '#6c3ce9');
    grad.addColorStop(1, '#06b6d4');
    ctx.fillStyle = grad;
    ctx.fillRect(80, 80, canvas.width - 160, 16);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#6c3ce9';
    ctx.font = 'bold 30px Segoe UI, Tahoma, Arial';
    ctx.fillText(academyAr + ' - Digital Skills Academy', 700, 160);

    ctx.fillStyle = '#0b1530';
    ctx.font = 'bold 58px Segoe UI, Tahoma, Arial';
    ctx.fillText('شهادة إتمام وإتقان معتمدة', 700, 250);

    ctx.fillStyle = '#475569';
    ctx.font = '28px Segoe UI, Tahoma, Arial';
    ctx.fillText('تشهد الأكاديمية بأن المتدرب / المتدربة:', 700, 330);

    ctx.fillStyle = '#6c3ce9';
    ctx.font = 'bold 56px Segoe UI, Tahoma, Arial';
    ctx.fillText(certData.studentName, 700, 425);

    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(350, 455);
    ctx.lineTo(1050, 455);
    ctx.stroke();

    ctx.fillStyle = '#1e293b';
    ctx.font = '27px Segoe UI, Tahoma, Arial';
    ctx.fillText('قد أتمّ بنجاح المحطات الخمس: Word و PowerPoint و Excel و Access و Windows', 700, 525);
    ctx.fillText('واجتاز الاختبار النهائي الشامل بنجاح', 700, 575);

    // Score pill
    ctx.fillStyle = '#e0f9fd';
    ctx.fillRect(500, 620, 400, 74);
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 3;
    ctx.strokeRect(500, 620, 400, 74);
    ctx.fillStyle = '#0891b2';
    ctx.font = 'bold 34px Segoe UI, Tahoma, Arial';
    ctx.fillText('الدرجة النهائية: ' + certData.finalScore + '%', 700, 668);

    // Footer metadata
    ctx.fillStyle = '#0b1530';
    ctx.font = 'bold 24px Segoe UI, Tahoma, Arial';
    ctx.fillText('رقم الشهادة: ' + certData.id + '   |   تاريخ الإتمام: ' + certData.issuedDate, 700, 780);

    ctx.fillStyle = '#6c3ce9';
    ctx.font = 'bold 24px Segoe UI, Tahoma, Arial';
    ctx.fillText('إعداد وتنفيذ: ' + ownerName, 700, 825);

    ctx.fillStyle = '#d97706';
    ctx.font = 'bold 26px Segoe UI, Tahoma, Arial';
    ctx.fillText('★ ختم أكاديمية المهارات الرقمية المعتمد ★', 700, 878);

    const link = document.createElement('a');
    link.download = `Certificate-${certData.id}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    window.DSA.UI.toast('تم تنزيل الشهادة كصورة عالية الدقة!', 'success');
  }

  function printCertificateAsPdf() {
    window.DSA.UI.toast('اختر "حفظ بتنسيق PDF / Save as PDF" في نافذة الطباعة لحفظ الشهادة PDF.', 'info');
    setTimeout(() => window.print(), 250);
  }

  window.DSA.Certificate = {
    generateCertificateRecord,
    renderCertificateMarkup,
    downloadCertificateAsImage,
    printCertificateAsPdf
  };
})();

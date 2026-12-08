window.DSA = window.DSA || {};
window.DSA.DATA = window.DSA.DATA || {};

window.DSA.DATA.windowsLessons = [
  {
    id: 'win-1',
    stationId: 'windows',
    order: 1,
    title: 'أساسيات الكمبيوتر وإدارة الملفات والمجلدات في Windows',
    duration: '20 دقيقة',
    objectives: [
      'التعرف على سطح المكتب وشريط المهام وقائمة ابدأ ومستكشف الملفات (File Explorer).',
      'تنظيم الملفات والمجلدات وفهم امتدادات الملفات الشائعة (.docx, .xlsx, .pptx, .accdb, .pdf).',
      'استخدام سلة المحذوفات (Recycle Bin) والفرق بين الحذف العادي والحذف النهائي.'
    ],
    illustration: 'assets/images/windows-desktop.svg',
    illustrationCaption: 'واجهة نظام Windows وشريط المهام وأهم اختصارات لوحة المفاتيح',
    sections: [
      {
        heading: 'أولًا: سطح المكتب ومستكشف الملفات (File Explorer)',
        body: 'نظام <span class="term-en">Microsoft Windows</span> هو بيئة العمل الأساسية التي تدير جميع البرامج والملفات. يضم أسفله <strong>شريط المهام <span class="term-en">Taskbar</span></strong> للوصول للتطبيقات المثبتة ومعرفة الوقت ولغة الكتابة (يمكن التبديل بين العربية والإنجليزية بـ <span class="kbd">Alt + Shift</span> أو <span class="kbd">Win + Space</span>). أما <strong>مستكشف الملفات <span class="term-en">File Explorer</span></strong> فهو مركز إدارة المجلدات والأقراص (C:, D:) والمستندات والتنزيلات.'
      },
      {
        heading: 'ثانيًا: امتدادات الملفات وإدارتها الآمنة',
        body: 'كل ملف في Windows ينتهي بامتداد يحدد نوعه: <span class="term-en">.docx</span> لـ Word، و<span class="term-en">.pptx</span> لـ PowerPoint، و<span class="term-en">.xlsx</span> لـ Excel، و<span class="term-en">.accdb</span> لـ Access، و<span class="term-en">.pdf</span> للكتب والأبحاث الثابتة. عند حذف ملف بمفتاح <span class="kbd">Delete</span> ينتقل إلى سلة المحذوفات ويمكن استرجاعه، بينما <span class="kbd">Shift + Delete</span> يحذفه نهائيًا!'
      }
    ],
    ribbonTools: [
      { glyph: '📁', en: 'File Explorer', ar: 'مستكشف الملفات', desc: 'استعراض الأقراص والمجلدات وإنشاء مجلد جديد بـ Ctrl+Shift+N.', how: 'اضغط Win + E لفتحه من أي مكان فورًا.' },
      { glyph: '🌐', en: 'Alt + Shift / Win + Space', ar: 'تبديل لغة الكتابة', desc: 'التحويل السريع بين لوحة المفاتيح العربية والإنجليزية.', how: 'اضغط Alt + Shift أو Win + Space أثناء الكتابة.' },
      { glyph: '🗑️', en: 'Recycle Bin', ar: 'سلة المحذوفات', desc: 'تحتفظ بالملفات المحذوفة مؤقتًا لإمكانية استعادتها عند الخطأ.', how: 'انقر بزر الفأرة الأيمن على الملف داخل السلة واختر Restore.' }
    ],
    practicalSteps: [
      'افتح مستكشف الملفات بالاختصار Win + E وانتقل إلى مجلد Documents.',
      'أنشئ مجلدًا جديدًا بالاختصار Ctrl + Shift + N وسمّه "مشاريع الأكاديمية".',
      'تدرّب على إعادة تسمية أي ملف بسرعة بتحديده والضغط على مفتاح F2.'
    ],
    video: {
      title: 'أهم 15 اختصار في الويندوز لتوفير الوقت',
      channel: 'Nology - نولوجي',
      videoId: 'Ikct6PZUd8g',
      watchUrl: 'https://www.youtube.com/watch?v=Ikct6PZUd8g',
      embedUrl: 'https://www.youtube.com/embed/Ikct6PZUd8g'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: ما الاختصار السريع لإعادة تسمية (Rename) ملف أو مجلد محدد في Windows؟',
      options: ['F1', 'F2', 'F5', 'F11'],
      correctIndex: 1,
      feedback: 'ممتاز! مفتاح F2 يتيح إعادة تسمية الملف أو المجلد فورًا دون استخدام الفأرة.'
    },
    summary: [
      'امتدادات ملفات Office هي docx و pptx و xlsx و accdb.',
      'F2 يعيد التسمية، و Ctrl+Shift+N ينشئ مجلدًا جديدًا.',
      'Alt + Shift يبدل لغة الكتابة بين العربية والإنجليزية.'
    ],
    miniQuiz: [
      { q: 'ما امتداد ملفات برنامج Microsoft Excel الحديثة؟', options: ['.docx', '.xlsx', '.accdb', '.pptx'], answer: 1 },
      { q: 'ماذا يحدث عند حذف ملف باستخدام Shift + Delete؟', options: ['ينتقل لسلة المحذوفات', 'يُحذف نهائيًا دون المرور بسلة المحذوفات', 'يُنسخ لسطح المكتب', 'يتحول إلى PDF'], answer: 1 },
      { q: 'ما الاختصار المستخدم لإنشاء مجلد جديد داخل مستكشف الملفات؟', options: ['Ctrl + Shift + N', 'Ctrl + M', 'Alt + N', 'Win + F'], answer: 0 }
    ]
  },
  {
    id: 'win-2',
    stationId: 'windows',
    order: 2,
    title: 'الاختصارات الأساسية للتحرير والتنقل (Ctrl+C, V, X, Z, A, S, Alt+Tab)',
    duration: '24 دقيقة',
    objectives: [
      'إتقان اختصارات التحرير الأساسية السبعة مع وظيفتها واستخدامها العملي.',
      'فهم الفرق بين النسخ (Ctrl+C) والقص (Ctrl+X) والتراجع (Ctrl+Z) والإعادة (Ctrl+Y).',
      'التنقل السريع بين التطبيقات المفتوحة باستخدام Alt + Tab.'
    ],
    illustration: 'assets/images/windows-desktop.svg',
    illustrationCaption: 'الاختصارات الأساسية اليومية التي تعمل في Windows وجميع برامج Office',
    sections: [
      {
        heading: 'دليل الاختصارات الأساسية (الاختصار + الوظيفة + الاستخدام العملي)',
        body: `<div class="table-wrap"><table class="data-table">
          <thead><tr><th>الاختصار</th><th>الاسم بالإنجليزية</th><th>الوظيفة</th><th>الاستخدام العملي اليومي</th></tr></thead>
          <tbody>
            <tr><td><span class="kbd">Ctrl + C</span></td><td>Copy</td><td>نسخ</td><td>نسخ نص في Word أو معادلة في Excel أو ملف/صورة إلى الحافظة مع بقاء الأصل في مكانه.</td></tr>
            <tr><td><span class="kbd">Ctrl + V</span></td><td>Paste</td><td>لصق</td><td>وضع ما تم نسخه أو قصه في الموضع الجديد (مستند، مجلد، متصفح). ولرؤية سجل المنسوخات استخدم <span class="kbd">Win + V</span>!</td></tr>
            <tr><td><span class="kbd">Ctrl + X</span></td><td>Cut</td><td>قص (نقل)</td><td>نقل نص أو ملف من مكانه الأصلي ليُوضع في مكان جديد عند الضغط على Ctrl + V.</td></tr>
            <tr><td><span class="kbd">Ctrl + Z</span></td><td>Undo</td><td>تراجع</td><td>أهم اختصار إنقاذ! يتراجع عن آخر خطوة أو حذف غير مقصود في كل البرامج.</td></tr>
            <tr><td><span class="kbd">Ctrl + A</span></td><td>Select All</td><td>تحديد الكل</td><td>تحديد جميع النصوص في المستند أو جميع الملفات داخل المجلد دفعة واحدة.</td></tr>
            <tr><td><span class="kbd">Ctrl + S</span></td><td>Save</td><td>حفظ</td><td>حفظ التعديلات فورًا؛ تعوّد الضغط عليه كل دقيقتين لحماية عملك من انقطاع الكهرباء.</td></tr>
            <tr><td><span class="kbd">Alt + Tab</span></td><td>Switch Apps</td><td>التبديل بين النوافذ</td><td>التنقل السريع بين النوافذ المفتوحة (مثل الانتقال من المتصفح إلى Word أو Excel بلمح البصر).</td></tr>
          </tbody>
        </table></div>`
      }
    ],
    ribbonTools: [
      { glyph: '📋', en: 'Ctrl+C / X / V', ar: 'نسخ / قص / لصق', desc: 'الثلاثي الذهبي لنقل ومضاعفة النصوص والملفات بسرعة.', how: 'حدد العنصر > Ctrl+C للنسخ أو Ctrl+X للنقل > اذهب للمكان الجديد واضغط Ctrl+V.' },
      { glyph: '↩️', en: 'Ctrl+Z (Undo)', ar: 'التراجع الفوري', desc: 'إلغاء آخر إجراء خاطئ أو استعادة ملف حُذف بالخطأ داخل المجلد.', how: 'اضغط Ctrl+Z فورًا عند حدوث خطأ (ولإعادة الخطوة اضغط Ctrl+Y).' },
      { glyph: '🪟', en: 'Alt + Tab', ar: 'التبديل بين النوافذ', desc: 'يعرض نوافذ البرامج المفتوحة للتنقل بينها دون لمس الفأرة.', how: 'استمر بالضغط على Alt ثم اضغط Tab لاختيار النافذة.' }
    ],
    practicalSteps: [
      'افتح تطبيق المفكرة أو محرر Word وجرّب Ctrl+A ثم Ctrl+C ثم Ctrl+V.',
      'احذف سطرًا بالخطأ ثم استعده فورًا بالضغط على Ctrl+Z.',
      'احفظ الملف بالاختصار Ctrl+S وتنقل بين نافذتين بـ Alt+Tab.'
    ],
    video: {
      title: 'WINDOWS KEYBOARD SHORTCUTS - أهم اختصارات الويندوز',
      channel: 'Codezilla',
      videoId: 'It9zNE6kNSM',
      watchUrl: 'https://www.youtube.com/watch?v=It9zNE6kNSM',
      embedUrl: 'https://www.youtube.com/embed/It9zNE6kNSM'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: حذفت فقرة كاملة عن طريق الخطأ أثناء كتابة بحثك، ما أسرع اختصار لاستعادتها فورًا؟',
      options: ['Ctrl + X', 'Ctrl + Z', 'Ctrl + A', 'Alt + Tab'],
      correctIndex: 1,
      feedback: 'أحسنت! Ctrl + Z هو اختصار التراجع (Undo) وينقذك فورًا من الحذف أو التعديل الخاطئ.'
    },
    summary: [
      'Ctrl+C للنسخ، Ctrl+X للقص، Ctrl+V للصق، Ctrl+Z للتراجع.',
      'Ctrl+A يحدد الكل، وCtrl+S يحفظ عملك باستمرار.',
      'Alt+Tab ينقلك بين البرامج المفتوحة بسلاسة واحترافية.'
    ],
    miniQuiz: [
      { q: 'ما الفرق بين Ctrl + C و Ctrl + X عند التعامل مع الملفات؟', options: ['لا يوجد فرق', 'Ctrl+C ينسخ مع بقاء الأصل، وCtrl+X يقص لنقل الملف لمكان آخر', 'Ctrl+X يحذف الملف نهائيًا', 'Ctrl+C يحفظ الملف'], answer: 1 },
      { q: 'ما الاختصار المستخدم لتحديد كافة الملفات داخل مجلد أو كافة النصوص في مستند؟', options: ['Ctrl + S', 'Ctrl + A', 'Ctrl + Z', 'Alt + Tab'], answer: 1 },
      { q: 'للتبديل السريع بين برنامج Word والمتصفح المفتوحين نضغط:', options: ['Ctrl + S', 'Alt + Tab', 'Ctrl + V', 'Win + L'], answer: 1 }
    ]
  },
  {
    id: 'win-3',
    stationId: 'windows',
    order: 3,
    title: 'الاختصارات المتقدمة وإدارة النظام (Win+R, Win+E, Win+D, Win+L, Ctrl+Shift+Esc)',
    duration: '24 دقيقة',
    objectives: [
      'إتقان اختصارات مفتاح Windows المتقدمة: Win+R, Win+E, Win+D, Win+L.',
      'فتح مدير المهام مباشرة عبر Ctrl + Shift + Esc لمعالجة البرامج المتوقفة.',
      'استخدام اختصارات متقدمة إضافية مثل Win+V (سجل الحافظة) و Win+Shift+S (لقطة شاشة).'
    ],
    illustration: 'assets/images/windows-desktop.svg',
    illustrationCaption: 'اختصارات المحترفين للتحكم السريع في نظام Windows وإدارة المهام',
    sections: [
      {
        heading: 'دليل الاختصارات المتقدمة وإدارة النظام',
        body: `<div class="table-wrap"><table class="data-table">
          <thead><tr><th>الاختصار</th><th>الوظيفة</th><th>الاستخدام العملي</th></tr></thead>
          <tbody>
            <tr><td><span class="kbd">Win + E</span></td><td>فتح مستكشف الملفات (File Explorer)</td><td>الوصول الفوري إلى الأقراص والمجلدات والتنزيلات من داخل أي برنامج.</td></tr>
            <tr><td><span class="kbd">Win + D</span></td><td>إظهار/إخفاء سطح المكتب (Desktop)</td><td>تصغير جميع النوافذ المفتوحة دفعة واحدة للوصول لسطح المكتب، وبالضغط مرة أخرى تعود النوافذ كما كانت!</td></tr>
            <tr><td><span class="kbd">Win + L</span></td><td>قفل الجهاز (Lock Screen)</td><td>تأمين حاسوبك فورًا بكلمة المرور عند مغادرة مكتبك في الجامعة أو العمل لحماية خصوصيتك.</td></tr>
            <tr><td><span class="kbd">Win + R</span></td><td>فتح نافذة التشغيل (Run)</td><td>تشغيل أوامر سريعة مثل كتابة <code dir="ltr">winword</code> لفتح Word أو <code dir="ltr">excel</code> أو <code dir="ltr">calc</code> للآلة الحاسبة أو <code dir="ltr">cmd</code>.</td></tr>
            <tr><td><span class="kbd">Ctrl + Shift + Esc</span></td><td>فتح مدير المهام (Task Manager)</td><td>إغلاق أي برنامج متجمد (Not Responding) ومراقبة استهلاك المعالج CPU والذاكرة RAM.</td></tr>
            <tr><td><span class="kbd">Win + Shift + S</span></td><td>أداة قص الشاشة (Snipping Tool)</td><td>التقاط صورة لجزء محدد من الشاشة ولصقها فورًا في Word أو PowerPoint!</td></tr>
            <tr><td><span class="kbd">Win + V</span></td><td>سجل الحافظة (Clipboard History)</td><td>إظهار آخر 25 نصًا أو صورة نسختها بدل الاكتفاء بآخر عنصر فقط.</td></tr>
          </tbody>
        </table></div>`
      }
    ],
    ribbonTools: [
      { glyph: '⚡', en: 'Win + R (Run)', ar: 'نافذة التشغيل السريع', desc: 'تفتح نافذة Run لتشغيل البرامج وأدوات النظام بكتابة اسمها.', how: 'اضغط Win + R واكتب excel أو winword أو msaccess ثم Enter.' },
      { glyph: '🔐', en: 'Win + L (Lock)', ar: 'تأمين الشاشة فورًا', desc: 'يحمي جهازك وبياناتك في ثانية واحدة عند قيامك من المكان.', how: 'اضغط مفتاح شعار Windows مع حرف L.' },
      { glyph: '📊', en: 'Ctrl + Shift + Esc', ar: 'مدير المهام', desc: 'يفتح Task Manager مباشرة دون المرور بشاشة Ctrl+Alt+Del.', how: 'اضغط Ctrl + Shift + Esc ثم اختر البرنامج واضغط End Task عند تعلقه.' }
    ],
    practicalSteps: [
      'افتح المعمل الرقمي (محاكي اختصارات Windows) ونفّذ التحديات التفاعلية لجميع الاختصارات.',
      'جرّب Win + D لإظهار سطح المكتب ثم اضغطه مجددًا لإعادة النوافذ.',
      'جرّب Win + R واكتب calc ثم Enter لفتح الآلة الحاسبة، أو Ctrl + Shift + Esc لمعاينة مدير المهام.'
    ],
    video: {
      title: 'اختصارات لوحة المفاتيح الخاصة بالويندوز',
      channel: 'Techafandi',
      videoId: '7d5cE8Tfyx8',
      watchUrl: 'https://www.youtube.com/watch?v=7d5cE8Tfyx8',
      embedUrl: 'https://www.youtube.com/embed/7d5cE8Tfyx8'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: توقف برنامج عن الاستجابة تمامًا (Not Responding)، ما أسرع اختصار لفتح مدير المهام مباشرة وإغلاقه؟',
      options: ['Win + E', 'Ctrl + Shift + Esc', 'Win + D', 'Ctrl + S'],
      correctIndex: 1,
      feedback: 'ممتاز! Ctrl + Shift + Esc يفتح Task Manager مباشرة وبضغطة واحدة.'
    },
    summary: [
      'Win+E للملفات، Win+D لسطح المكتب، Win+L لقفل الشاشة، Win+R للأوامر السريعة.',
      'Ctrl + Shift + Esc يفتح مدير المهام فورًا لحل تجمد البرامج.',
      'استخدام الاختصارات يضاعف سرعة العمل ويجعل استخدامك للحاسوب احترافيًا.'
    ],
    miniQuiz: [
      { q: 'ما وظيفة الاختصار Win + L؟', options: ['فتح اللغة', 'قفل شاشة الكمبيوتر (Lock)', 'تكبير النافذة', 'إغلاق الجهاز'], answer: 1 },
      { q: 'لإظهار سطح المكتب فورًا وإخفاء كل النوافذ نضغط:', options: ['Win + E', 'Win + D', 'Win + R', 'Alt + Tab'], answer: 1 },
      { q: 'ما الاختصار الذي يفتح نافذة التشغيل (Run) لكتابة أوامر مثل winword؟', options: ['Win + R', 'Ctrl + R', 'Win + T', 'Ctrl + Shift + R'], answer: 0 }
    ]
  }
];

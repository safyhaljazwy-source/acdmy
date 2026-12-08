window.DSA = window.DSA || {};
window.DSA.DATA = window.DSA.DATA || {};

window.DSA.DATA.assistantKB = {
  terms: [
    { en: 'Ribbon', ar: 'شريط الأدوات العلوي', program: 'Office', desc: 'الشريط الرئيسي الذي يضم التبويبات والأوامر مثل Home و Insert.', example: 'تصل إلى تنسيق الخط من تبويب Home داخل الـ Ribbon.' },
    { en: 'Format Painter', ar: 'نسخ التنسيق', program: 'Word / PPT / Excel', desc: 'أداة تنسخ تنسيق نص جاهز وتطبقه على نص آخر بنقرة واحدة.', example: 'حدد العنوان المنسق > اضغط Format Painter > اسحب على العنوان الجديد.' },
    { en: 'Justify', ar: 'ضبط كامل للفقرة', program: 'Word', desc: 'يجعل حواف الفقرة متساوية من اليمين واليسار بشكل أنيق في الأبحاث.', example: 'حدد الفقرة واضغط Ctrl + J.' },
    { en: 'Header & Footer', ar: 'الرأس والتذييل', program: 'Word', desc: 'منطقة أعلى وأسفل كل صفحة لعرض عنوان البحث ورقم الصفحة.', example: 'Insert > Page Number > Bottom of Page.' },
    { en: 'Watermark', ar: 'العلامة المائية', program: 'Word', desc: 'نص أو صورة شفافة تظهر خلف محتوى جميع الصفحات لحماية الحقوق.', example: 'Design > Watermark > Custom Watermark.' },
    { en: 'Section Break', ar: 'فاصل مقاطع', program: 'Word', desc: 'يقسم المستند لأقسام مستقلة في الاتجاه (أفقي/عمودي) أو الترقيم.', example: 'Layout > Breaks > Next Page.' },
    { en: 'Table of Contents', ar: 'جدول المحتويات (الفهرس التلقائي)', program: 'Word', desc: 'فهرس يولد أرقام الصفحات تلقائيًا اعتمادًا على Heading 1 و Heading 2.', example: 'References > Table of Contents > Automatic Table.' },
    { en: 'Footnote', ar: 'الحاشية السفلية', program: 'Word', desc: 'هامش مرقّم أسفل الصفحة لتوثيق مرجع أو شرح مصطلح.', example: 'References > Insert Footnote.' },
    { en: 'Track Changes', ar: 'تتبع التغييرات', program: 'Word', desc: 'يسجل أي حذف أو إضافة لمراجعتها والموافقة عليها قبل الاعتماد.', example: 'Review > Track Changes.' },
    { en: 'Slide Layout', ar: 'تخطيط الشريحة', program: 'PowerPoint', desc: 'القالب الداخلي لتوزيع العنوان والصور والنص في الشريحة.', example: 'Home > Layout > Two Content.' },
    { en: 'Transitions', ar: 'الانتقالات بين الشرائح', program: 'PowerPoint', desc: 'المؤثر البصري عند الانتقال من شريحة لأخرى مثل Morph و Fade.', example: 'Transitions > Morph.' },
    { en: 'Animations', ar: 'حركات العناصر', program: 'PowerPoint', desc: 'تحريك النص أو الصورة داخل نفس الشريحة (دخول، تأكيد، خروج).', example: 'Animations > Fly In ثم Animation Pane.' },
    { en: 'Speaker Notes', ar: 'ملاحظات المتحدث', program: 'PowerPoint', desc: 'ملاحظات سرية أسفل الشريحة يراها المحاضر فقط أثناء العرض.', example: 'تظهر في وضع Presenter View.' },
    { en: 'Crop to Shape', ar: 'قص الصورة داخل شكل', program: 'PowerPoint / Word', desc: 'يحوّل الصورة المستطيلة إلى دائرة أو نجمة أو شكل هندسي.', example: 'Picture Format > Crop > Crop to Shape > Oval.' },
    { en: 'Workbook & Worksheet', ar: 'المصنف وورقة العمل', program: 'Excel', desc: 'المصنف هو ملف Excel الكامل، ويحوي داخله عدة أوراق عمل.', example: 'ورقة للدرجات وورقة للإحصائيات داخل نفس الملف.' },
    { en: 'Cell & Range', ar: 'الخلية والنطاق', program: 'Excel', desc: 'الخلية تقاطع عمود وصف مثل B2، والنطاق مجموعة خلايا مثل B2:D2.', example: '=SUM(B2:D2) يجمع النطاق من B2 إلى D2.' },
    { en: 'AutoFill', ar: 'التعبئة التلقائية', program: 'Excel', desc: 'سحب مربع الزاوية السفلي للخلية لإكمال الأرقام أو تكرار المعادلات.', example: 'اكتب 1 ثم 2 واسحب لأسفل للترقيم حتى 50.' },
    { en: 'SUM', ar: 'دالة الجمع', program: 'Excel', desc: 'تجمع الأرقام داخل نطاق خلايا.', example: '=SUM(B2:D2) -> إذا كانت 80,90,70 فالنتيجة 240.' },
    { en: 'AVERAGE', ar: 'دالة المتوسط الحسابي', program: 'Excel', desc: 'تحسب معدل القيم في نطاق معين.', example: '=AVERAGE(B2:D2) -> النتيجة 80.' },
    { en: 'MAX & MIN', ar: 'أكبر قيمة وأصغر قيمة', program: 'Excel', desc: 'MAX تعطي أعلى رقم وMIN تعطي أقل رقم.', example: '=MAX(B2:D2) -> 90 ، =MIN(B2:D2) -> 70.' },
    { en: 'COUNT & COUNTA', ar: 'دوال عد الخلايا', program: 'Excel', desc: 'COUNT تعد الخلايا الرقمية فقط، وCOUNTA تعد أي خلية غير فارغة.', example: '=COUNT(A1:A5).' },
    { en: 'IF', ar: 'الدالة الشرطية', program: 'Excel', desc: 'تختبر شرطًا وتعطي نتيجة إذا تحقق وأخرى إذا لم يتحقق.', example: '=IF(E2>=150,"ناجح","راسب").' },
    { en: 'SUMIF & COUNTIF', ar: 'الجمع والعد بشرط', program: 'Excel', desc: 'SUMIF تجمع وفق شرط، وCOUNTIF تعد وفق شرط.', example: '=COUNTIF(F2:F20,"ممتاز").' },
    { en: 'VLOOKUP & XLOOKUP', ar: 'دوال البحث في الجداول', program: 'Excel', desc: 'تبحث عن قيمة وتجلب قيمة مقابلة من جدول؛ XLOOKUP أحدث ولا تتقيد بالعمود الأول.', example: '=VLOOKUP(105, A2:C20, 2, 0).' },
    { en: 'Conditional Formatting', ar: 'التنسيق الشرطي', program: 'Excel', desc: 'تلوين الخلايا تلقائيًا بناءً على قيمتها.', example: 'تلوين الدرجات الأقل من 50 بالأحمر تلقائيًا.' },
    { en: 'PivotTable', ar: 'الجدول المحوري', program: 'Excel', desc: 'أداة تلخيص وتحليل بيانات ضخمة بالسحب والإفلات دون كتابة معادلات.', example: 'Insert > PivotTable.' },
    { en: 'Primary Key', ar: 'المفتاح الأساسي', program: 'Access', desc: 'حقل فريد لا يتكرر ولا يُترك فارغًا يميز كل سجل في الجدول.', example: 'رقم الطالب StudentID بنوع AutoNumber.' },
    { en: 'Foreign Key', ar: 'المفتاح الأجنبي', program: 'Access', desc: 'حقل في جدول فرعي يرتبط بالمفتاح الأساسي في الجدول الرئيسي.', example: 'StudentID في جدول الدرجات.' },
    { en: 'Referential Integrity', ar: 'التكامل المرجعي', program: 'Access', desc: 'قاعدة تمنع إدخال درجة لطالب غير موجود في جدول الطلاب.', example: 'تُفعل من نافذة Edit Relationships.' },
    { en: 'Query', ar: 'الاستعلام', program: 'Access', desc: 'طلب استخراج وتصفية وفرز بيانات محددة من جدول أو أكثر.', example: 'استعلام عرض الطلاب ذوي المعدل >= 85.' },
    { en: 'Form & Report', ar: 'النموذج والتقرير', program: 'Access', desc: 'النموذج شاشة إدخال سهلة، والتقرير صفحة منسقة للطباعة.', example: 'Create > Form للإدخال و Create > Report للطباعة.' },
    { en: 'Task Manager', ar: 'مدير المهام', program: 'Windows', desc: 'أداة لمراقبة البرامج والأداء وإغلاق البرامج المتوقفة.', example: 'افتحه فورًا بـ Ctrl + Shift + Esc.' },
    { en: 'File Explorer', ar: 'مستكشف الملفات', program: 'Windows', desc: 'نافذة استعراض الأقراص والمجلدات والملفات في Windows.', example: 'افتحه فورًا بـ Win + E.' }
  ],
  quickPrompts: [
    'ما الفرق بين VLOOKUP و XLOOKUP؟',
    'كيف أكتب دالة IF للناجح والراسب؟',
    'ما الفرق بين Transitions و Animations؟',
    'ما هو المفتاح الأساسي Primary Key؟',
    'لخص لي اختصارات Windows المهمة'
  ],
  answerQuery(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return 'اكتب أي مصطلح إنجليزي أو سؤال عن Word أو PowerPoint أو Excel أو Access أو Windows وسأشرحه لك ببساطة مع مثال!';

    if (q.includes('vlookup') || q.includes('xlookup')) {
      return '<strong>الفرق بين VLOOKUP و XLOOKUP:</strong><br>• <span class="term-en">VLOOKUP</span> تبحث عموديًا في <b>العمود الأول فقط</b> من الجدول ثم ترجع قيمة من عمود رقم كذا (مثل <code dir="ltr">=VLOOKUP(102, A2:C10, 2, 0)</code>).<br>• <span class="term-en">XLOOKUP</span> أحدث وأمرن: تبحث في أي عمود يمينًا أو يسارًا ولا تنكسر لو أضفت عمودًا جديدًا، مثال: <code dir="ltr">=XLOOKUP(102, A2:A10, B2:B10, "غير موجود")</code>.';
    }
    if (q.includes('if') || q.includes('ناجح') || q.includes('شرط')) {
      return '<strong>تبسيط دالة IF الشرطية:</strong><br>تتكون من 3 أجزاء: (الشرط ، النتيجة لو تحقق ، النتيجة لو لم يتحقق).<br>مثال عملي: إذا كان مجموع الطالب في الخلية E2، نكتب:<br><code dir="ltr">=IF(E2>=150, "ناجح", "راسب")</code><br>لو E2 = 170 ستكون النتيجة <b>ناجح</b>.';
    }
    if (q.includes('transition') || q.includes('animation') || q.includes('انتقال') || q.includes('حرك')) {
      return '<strong>الفرق بين Transitions و Animations في PowerPoint:</strong><br>• <span class="term-en">Transitions</span> (الانتقالات): حركة دخول <b>الشريحة كلها</b> عند الانتقال من شريحة لأخرى (مثل Fade أو Morph).<br>• <span class="term-en">Animations</span> (الحركات): حركة <b>العناصر داخل الشريحة</b> مثل ظهور عنوان أو صورة واحدة تلو الأخرى.';
    }
    if (q.includes('primary') || q.includes('مفتاح') || q.includes('علاق')) {
      return '<strong>المفتاح الأساسي (Primary Key) والعلاقات في Access:</strong><br>المفتاح الأساسي 🔑 هو عمود فريد (مثل رقم الطالب StudentID بنوع AutoNumber) يمنع تكرار السجل أو تركه فارغًا.<br>عندما نضعه داخل جدول آخر (مثل جدول الدرجات) يُسمى هناك <b>مفتاحًا أجنبيًا (Foreign Key)</b> وبربطهما تنشأ علاقة <b>رأس بأطراف (1:∞)</b>.';
    }
    if (q.includes('اختصار') || q.includes('shortcut') || q.includes('win') || q.includes('ctrl')) {
      return '<strong>أهم اختصارات Windows الأساسية والمتقدمة:</strong><br>• <span class="kbd">Ctrl+C</span> نسخ | <span class="kbd">Ctrl+X</span> قص | <span class="kbd">Ctrl+V</span> لصق<br>• <span class="kbd">Ctrl+Z</span> تراجع | <span class="kbd">Ctrl+A</span> تحديد الكل | <span class="kbd">Ctrl+S</span> حفظ<br>• <span class="kbd">Alt+Tab</span> تبديل النوافذ | <span class="kbd">Win+E</span> مستكشف الملفات<br>• <span class="kbd">Win+D</span> سطح المكتب | <span class="kbd">Win+L</span> قفل الشاشة<br>• <span class="kbd">Win+R</span> نافذة Run | <span class="kbd">Ctrl+Shift+Esc</span> مدير المهام.';
    }

    // Search terms KB
    const matched = this.terms.filter(t =>
      t.en.toLowerCase().includes(q) ||
      t.ar.toLowerCase().includes(q) ||
      t.desc.toLowerCase().includes(q)
    );
    if (matched.length > 0) {
      return matched.slice(0, 3).map(t =>
        `<div style="margin-bottom:8px;padding-bottom:8px;border-bottom:1px dashed #e2e8f0;">
          <strong><span class="term-en">${t.en}</span> — ${t.ar}</strong> <span class="badge badge-purple">${t.program}</span><br>
          ${t.desc}<br>
          <span style="color:#0891b2;font-size:0.84rem;">💡 مثال: ${t.example}</span>
        </div>`
      ).join('');
    }

    return 'لم أجد تطابقًا مباشرًا في القاموس لهذه الكلمة، جرّب البحث باسم مصطلح إنجليزي مثل <b>Ribbon, PivotTable, Primary Key, VLOOKUP, Morph, Section Break</b> أو اختر أحد الأسئلة السريعة أعلاه، أو تصفّح قاموس المصطلحات المدمج.';
  }
};

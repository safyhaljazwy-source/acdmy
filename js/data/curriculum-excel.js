window.DSA = window.DSA || {};
window.DSA.DATA = window.DSA.DATA || {};

window.DSA.DATA.excelLessons = [
  {
    id: 'excel-1',
    stationId: 'excel',
    order: 1,
    title: 'واجهة Excel والخلايا والصفوف والأعمدة وإدخال البيانات وتنسيق الجداول',
    duration: '24 دقيقة',
    objectives: [
      'فهم بنية المصنف (Workbook) وأوراق العمل (Worksheets) والأعمدة والصفوف والخلايا.',
      'تحديد مرجع الخلية (مثل B3) واستخدام شريط الصيغة (Formula Bar) ومربع الاسم (Name Box).',
      'إدخال البيانات والتعبئة التلقائية (AutoFill) وتنسيق الجداول والأرقام والعملات والنسب.'
    ],
    illustration: 'assets/images/excel-grid.svg',
    illustrationCaption: 'واجهة Microsoft Excel: شريط الصيغة fx، الأعمدة والصفوف، الخلايا، والرسم البياني',
    sections: [
      {
        heading: 'أولًا: تشريح ورقة العمل في Excel',
        body: 'يتكون ملف <span class="term-en">Microsoft Excel</span> (المصنف <span class="term-en">Workbook</span>) من عدة أوراق عمل <span class="term-en">Worksheets</span>. كل ورقة مقسمة إلى <strong>أعمدة <span class="term-en">Columns</span></strong> (تُسمى بالحروف: A, B, C...) و<strong>صفوف <span class="term-en">Rows</span></strong> (تُسمى بالأرقام: 1, 2, 3...). تقاطع العمود مع الصف ينتج عنه <strong>خلية <span class="term-en">Cell</span></strong> لها عنوان فريد مثل <span class="term-en">C5</span> (العمود C والصف 5). والنطاق <span class="term-en">Range</span> يُكتب بنقطتين رأسيتين مثل <span class="term-en">B2:B10</span>.'
      },
      {
        heading: 'ثانيًا: إدخال البيانات والتعبئة التلقائية وتنسيق الجداول',
        body: '• <strong>التعبئة التلقائية <span class="term-en">AutoFill</span></strong>: اكتب "1" ثم "2" أو "السبت" ثم اسحب المربع الصغير في زاوية الخلية السفلية ليكمل Excel التسلسل تلقائيًا!\n• <strong>تنسيق الأرقام <span class="term-en">Number Format</span></strong>: تحويل الرقم إلى عملة <span class="term-en">Currency</span>، أو نسبة مئوية <span class="term-en">Percentage %</span>، أو تاريخ <span class="term-en">Date</span>.\n• <strong>التنسيق كجدول <span class="term-en">Format as Table (Ctrl+T)</span></strong>: يحوّل البيانات فورًا إلى جدول ذكي بألوان متبادلة وأزرار تصفية تلقائية.'
      }
    ],
    ribbonTools: [
      { glyph: 'fx', en: 'Formula Bar', ar: 'شريط الصيغة', desc: 'يعرض القيمة الحقيقية أو المعادلة المكتوبة داخل الخلية النشطة.', how: 'انقر على الخلية وشاهد أو عدّل المعادلة في شريط fx بالأعلى.' },
      { glyph: '⊞', en: 'Format as Table (Ctrl+T)', ar: 'التنسيق كجدول', desc: 'يمنح جدولك تصميمًا احترافيًا مع إمكانية الفرز والتصفية التلقائية.', how: 'حدد نطاق البيانات واضغط Ctrl + T ثم Enter.' },
      { glyph: '↩️', en: 'Wrap Text & Merge', ar: 'التفاف النص والدمج', desc: 'يظهر النص الطويل على عدة أسطر داخل نفس الخلية أو يدمج خلايا العنوان.', how: 'من تبويب Home اختر Wrap Text أو Merge & Center.' },
      { glyph: '% $', en: 'Number Formatting', ar: 'تنسيق الأرقام', desc: 'إضافة علامة النسبة المئوية أو العملة والتحكم بعدد المنازل العشرية.', how: 'Home > مجموعة Number > اختر % أو Currency.' }
    ],
    practicalSteps: [
      'افتح ورقة عمل جديدة واكتب في A1 "الاسم"، وفي B1 "الدرجة"، وفي A2 اكتب "1" ثم استخدم AutoFill للترقيم حتى 10.',
      'استخدم Ctrl + T لتحويل البيانات إلى جدول رسمي أنيق.',
      'جرّب تغيير اتجاه الورقة من Page Layout > Sheet Right-to-Left لتناسب الجداول العربية.'
    ],
    video: {
      title: 'تعلم أساسيات المعادلات والجداول في Excel من الصفر',
      channel: 'aymoon channel',
      videoId: 'fPwQgcHSJvo',
      watchUrl: 'https://www.youtube.com/watch?v=fPwQgcHSJvo',
      embedUrl: 'https://www.youtube.com/embed/fPwQgcHSJvo'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: ما المقصود بمرجع النطاق (A2:D2) في برنامج Excel؟',
      options: ['الخلية A2 فقط', 'جميع الخلايا من A2 إلى D2 أفقيًا في الصف الثاني', 'العمود A والعمود D فقط', 'حذف الصف الثاني'],
      correctIndex: 1,
      feedback: 'أحسنت! النقطتان (:) تعنيان "من ... إلى"، لذا A2:D2 تشمل A2, B2, C2, D2.'
    },
    summary: [
      'اسم الخلية يتكون من حرف العمود ثم رقم الصف مثل B4.',
      'مقبض التعبئة AutoFill يكرر المعادلات ويكمل التسلسلات الرقمية والزمنية.',
      'الاختصار Ctrl + T يحول أي بيانات إلى جدول ذكي منظم.'
    ],
    miniQuiz: [
      { q: 'تقاطع العمود D مع الصف 7 يُسمى خلية:', options: ['7D', 'D7', 'D:7', '7-D'], answer: 1 },
      { q: 'أي ميزة تكمل أيام الأسبوع أو الأرقام المتسلسلة عند سحب زاوية الخلية؟', options: ['AutoFit', 'AutoFill', 'AutoSave', 'Goal Seek'], answer: 1 },
      { q: 'الاختصار السريع لتحويل نطاق بيانات إلى جدول (Format as Table) هو:', options: ['Ctrl + T', 'Ctrl + G', 'Ctrl + W', 'Ctrl + Q'], answer: 0 }
    ]
  },
  {
    id: 'excel-2',
    stationId: 'excel',
    order: 2,
    title: 'المعادلات والدوال الحسابية الأساسية: SUM, AVERAGE, MAX, MIN, COUNT',
    duration: '28 دقيقة',
    objectives: [
      'كتابة المعادلات الرياضية في Excel بدءًا بعلامة يساوي (=).',
      'إتقان الدوال الخمس الأساسية: SUM, AVERAGE, MAX, MIN, COUNT مع الصيغة والمثال والنتيجة.',
      'استخدام المرجع المطلق ($A$1) والمفتاح F4 عند نسخ المعادلات.'
    ],
    illustration: 'assets/images/excel-grid.svg',
    illustrationCaption: 'تطبيق دوال المجموع والمتوسط وأعلى/أقل قيمة وعدد الخلايا الرقمية',
    sections: [
      {
        heading: 'القاعدة الذهبية: كل معادلة أو دالة تبدأ بعلامة (=)',
        body: 'لتنفيذ العمليات الحسابية نبدأ دائمًا بـ <span class="term-en">=</span> ثم اسم الدالة باللغة الإنجليزية متبوعًا بأقواس تحتوي على النطاق. لنفترض أن لدينا درجات الطالب سارة في الخلايا <span class="term-en">B2:D2</span> وهي: <strong>90 ، 80 ، 100</strong>.'
      },
      {
        heading: 'شرح الدوال الأساسية الخمس (الوظيفة + طريقة الكتابة + مثال عملي + النتيجة)',
        body: `<div class="table-wrap"><table class="data-table">
          <thead><tr><th>الدالة</th><th>وظيفتها</th><th>طريقة الكتابة (Syntax)</th><th>مثال عملي (على القيم 90, 80, 100 في B2:D2)</th><th>النتيجة</th></tr></thead>
          <tbody>
            <tr><td><span class="term-en">SUM</span></td><td>جمع قيم مجموعة من الخلايا الرقمية</td><td><code dir="ltr">=SUM(number1, [number2], ...)</code></td><td><code dir="ltr">=SUM(B2:D2)</code></td><td><strong>270</strong></td></tr>
            <tr><td><span class="term-en">AVERAGE</span></td><td>حساب المتوسط الحسابي (المعدل)</td><td><code dir="ltr">=AVERAGE(number1, ...)</code></td><td><code dir="ltr">=AVERAGE(B2:D2)</code></td><td><strong>90</strong></td></tr>
            <tr><td><span class="term-en">MAX</span></td><td>إيجاد أكبر قيمة (أعلى درجة) في النطاق</td><td><code dir="ltr">=MAX(range)</code></td><td><code dir="ltr">=MAX(B2:D2)</code></td><td><strong>100</strong></td></tr>
            <tr><td><span class="term-en">MIN</span></td><td>إيجاد أصغر قيمة (أقل درجة) في النطاق</td><td><code dir="ltr">=MIN(range)</code></td><td><code dir="ltr">=MIN(B2:D2)</code></td><td><strong>80</strong></td></tr>
            <tr><td><span class="term-en">COUNT</span></td><td>عد الخلايا التي تحتوي على أرقام فقط</td><td><code dir="ltr">=COUNT(range)</code></td><td><code dir="ltr">=COUNT(B2:D2)</code></td><td><strong>3</strong></td></tr>
          </tbody>
        </table></div>`
      },
      {
        heading: 'ملاحظة مهمة: التثبيت بعلامة الدولار ($) والاختصار Alt + =',
        body: 'اضغط <span class="kbd">Alt + =</span> لكتابة دالة <span class="term-en">SUM</span> تلقائيًا (AutoSum). وعند سحب معادلة لأسفل مع وجود خلية مرجعية ثابتة (مثل خلية نسبة الضريبة <span class="term-en">H1</span>)، نضغط <span class="kbd">F4</span> لتحويلها إلى مرجع مطلق <span class="term-en">$H$1</span> حتى لا تتغير أثناء السحب.'
      }
    ],
    ribbonTools: [
      { glyph: 'Σ', en: 'AutoSum (Alt + =)', ar: 'الجمع التلقائي', desc: 'يكتب دالة SUM تلقائيًا ويحدد الأرقام المجاورة بضغطة واحدة.', how: 'قف أسفل عمود الأرقام واضغط Home > AutoSum أو Alt + =.' },
      { glyph: 'x̄', en: 'AVERAGE', ar: 'دالة المتوسط', desc: 'تحسب معدل الدرجات أو متوسط المبيعات بجمعها وقسمتها على عددها.', how: 'اكتب =AVERAGE(B2:D2) ثم اضغط Enter.' },
      { glyph: '↑↓', en: 'MAX & MIN', ar: 'أكبر وأصغر قيمة', desc: 'تستخرج أعلى درجة وأقل درجة بين مئات الطلاب فورًا.', how: '=MAX(E2:E50) لأعلى مجموع و =MIN(E2:E50) لأقل مجموع.' },
      { glyph: '#', en: 'COUNT vs COUNTA', ar: 'دوال العد', desc: 'COUNT تعد الخلايا الرقمية فقط، بينما COUNTA تعد أي خلية غير فارغة (نصوص وأرقام).', how: 'استخدم =COUNT(B2:B20) لمعرفة عدد الطلاب الذين لديهم درجات.' }
    ],
    practicalSteps: [
      'اكتب 3 درجات لطالب في B2, C2, D2 (مثل 85, 90, 95).',
      'في E2 اكتب =SUM(B2:D2) لتظهر النتيجة 270، وفي F2 اكتب =AVERAGE(B2:D2) لتظهر 90.',
      'في أسفل الجدول احسب أعلى مجموع باستخدام =MAX(E2:E5) وأقل مجموع باستخدام =MIN(E2:E5).'
    ],
    video: {
      title: 'شرح دوال Excel الأساسية SUM, AVERAGE, IF, VLOOKUP, COUNT, MAX, MIN',
      channel: 'باش محاسب',
      videoId: 'cH3_9jLee1o',
      watchUrl: 'https://www.youtube.com/watch?v=cH3_9jLee1o',
      embedUrl: 'https://www.youtube.com/embed/cH3_9jLee1o'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: إذا كانت الخلايا B2=60, C2=80, D2=100، فما ناتج المعادلة =AVERAGE(B2:D2)؟',
      options: ['240', '80', '100', '3'],
      correctIndex: 1,
      feedback: 'ممتاز! (60 + 80 + 100) ÷ 3 = 240 ÷ 3 = 80.'
    },
    summary: [
      'تبدأ جميع المعادلات في Excel بعلامة (=).',
      'SUM للجمع، AVERAGE للمتوسط، MAX للأعلى، MIN للأقل، COUNT لعدّ الأرقام.',
      'الاختصار Alt + = يكتب دالة SUM فورًا، ومفتاح F4 يثبّت الخلية ($).'
    ],
    miniQuiz: [
      { q: 'ما الدالة التي ترجع أصغر رقم في نطاق من الخلايا؟', options: ['MAX', 'MIN', 'COUNT', 'SMALLEST'], answer: 1 },
      { q: 'ما ناتج =COUNT(A1:A4) إذا كانت القيم: A1="أحمد"، A2=50، A3=80، A4="" (فارغة)؟', options: ['4', '3', '2', '1'], answer: 2 },
      { q: 'ما الاختصار السريع لإدراج الجمع التلقائي (AutoSum)؟', options: ['Alt + =', 'Ctrl + S', 'F4', 'Shift + Enter'], answer: 0 }
    ]
  },
  {
    id: 'excel-3',
    stationId: 'excel',
    order: 3,
    title: 'الدوال الشرطية ودوال البحث: IF, SUMIF, COUNTIF, VLOOKUP, XLOOKUP',
    duration: '32 دقيقة',
    objectives: [
      'بناء القرارات المنطقية والتقديرات باستخدام دالة IF البسيطة والمتداخلة.',
      'جمع وعدّ البيانات بناءً على شرط محدد باستخدام SUMIF و COUNTIF.',
      'الربط بين الجداول وجلب البيانات باستخدام VLOOKUP و XLOOKUP الحديثة.'
    ],
    illustration: 'assets/images/excel-grid.svg',
    illustrationCaption: 'الدوال الشرطية ودوال البحث المتقدمة لتحليل النتائج وربط الجداول',
    sections: [
      {
        heading: 'شرح تفصيلي لدوال الشرط والبحث (الوظيفة + الصيغة + مثال عملي + النتيجة)',
        body: `<div class="table-wrap"><table class="data-table">
          <thead><tr><th>الدالة</th><th>وظيفتها</th><th>طريقة الكتابة (Syntax)</th><th>مثال عملي</th><th>النتيجة</th></tr></thead>
          <tbody>
            <tr>
              <td><span class="term-en">IF</span></td>
              <td>اختبار شرط معين وإرجاع نتيجة عند تحققه وأخرى عند عدم تحققه</td>
              <td><code dir="ltr">=IF(condition, true_val, false_val)</code></td>
              <td>إذا كانت E2 = 240:<br><code dir="ltr">=IF(E2>=150, "ناجح", "راسب")</code></td>
              <td><strong>"ناجح"</strong></td>
            </tr>
            <tr>
              <td><span class="term-en">SUMIF</span></td>
              <td>جمع قيم خلايا بشرط معين (مثل جمع مبيعات قسم معين فقط)</td>
              <td><code dir="ltr">=SUMIF(range, criteria, [sum_range])</code></td>
              <td>عمود A به القسم و B به الدرجة:<br><code dir="ltr">=SUMIF(A2:A5, "علمي", B2:B5)</code><br>(طلاب علمي درجاتهم 90 و 85)</td>
              <td><strong>175</strong></td>
            </tr>
            <tr>
              <td><span class="term-en">COUNTIF</span></td>
              <td>عدّ الخلايا التي ينطبق عليها شرط محدد</td>
              <td><code dir="ltr">=COUNTIF(range, criteria)</code></td>
              <td>عمود F به حالات الطلاب:<br><code dir="ltr">=COUNTIF(F2:F6, "ناجح")</code><br>(تكررت كلمة ناجح 4 مرات)</td>
              <td><strong>4</strong></td>
            </tr>
            <tr>
              <td><span class="term-en">VLOOKUP</span></td>
              <td>البحث عموديًا في العمود الأول من الجدول وإرجاع قيمة مقابلة من عمود تحدده برقم</td>
              <td><code dir="ltr">=VLOOKUP(lookup_val, table, col_num, 0)</code></td>
              <td>جدول A2:C10 فيه الكود بالعمود 1 والاسم بالعمود 2:<br><code dir="ltr">=VLOOKUP(102, A2:C10, 2, 0)</code></td>
              <td><strong>اسم الطالب صاحب الكود 102</strong></td>
            </tr>
            <tr>
              <td><span class="term-en">XLOOKUP</span></td>
              <td>دالة البحث الحديثة المرنة (تبحث يمينًا ويسارًا ولا تتأثر بإضافة أعمدة وتوفر رسالة بديلة عند عدم الوجود)</td>
              <td><code dir="ltr">=XLOOKUP(val, lookup_arr, return_arr, [not_found])</code></td>
              <td>البحث عن 102 في A2:A10 وجلب اسمه من B2:B10:<br><code dir="ltr">=XLOOKUP(102, A2:A10, B2:B10, "غير موجود")</code></td>
              <td><strong>اسم الطالب (أو "غير موجود" إذا لم يُعثر عليه)</strong></td>
            </tr>
          </tbody>
        </table></div>`
      },
      {
        heading: 'مثال IF المتداخلة لحساب التقدير (ممتاز / جيد جدًا / جيد / راسب)',
        body: 'في كشوف الدرجات نستخدم دالة <span class="term-en">IF</span> المتداخلة (أو <span class="term-en">IFS</span>) لتحديد التقدير تلقائيًا من المعدل <span class="term-en">F2</span>:\n<code dir="ltr" style="display:block;background:#0f172a;color:#a5f3fc;padding:10px 14px;border-radius:8px;margin-top:8px;">=IF(F2>=90, "ممتاز", IF(F2>=80, "جيد جدًا", IF(F2>=65, "جيد", IF(F2>=50, "مقبول", "راسب"))))</code>\nفإذا كان معدل الطالب 84، يختبر Excel الشرط الأول (84>=90 خطأ)، فينتقل للثاني (84>=80 صحيح) فيكتب <strong>"جيد جدًا"</strong> فورًا!'
      }
    ],
    ribbonTools: [
      { glyph: '🔀', en: 'IF / Nested IF', ar: 'دالة الشرط', desc: 'تتخذ قرارات آلية مثل تحديد ناجح/راسب أو حساب التقديرات والخصومات.', how: '=IF(E2>=50,"ناجح","راسب") مع وضع النصوص بين علامتي تنصيص.' },
      { glyph: '∑?', en: 'SUMIF & COUNTIF', ar: 'الجمع والعد الشرطي', desc: 'تحليل التقارير لمعرفة عدد الناجحين أو مجموع درجات شعبة معينة.', how: '=COUNTIF(F2:F30,"ممتاز") لحساب عدد المتفوقين.' },
      { glyph: '🔎', en: 'VLOOKUP', ar: 'البحث الرأسي', desc: 'تربط جدولين عبر رقم الطالب أو كود المنتج؛ 0 تعني تطابق تام.', how: '=VLOOKUP(G2,$A$2:$C$20,3,0).' },
      { glyph: '⚡', en: 'XLOOKUP', ar: 'البحث الحديث المرن', desc: 'البديل المطور لـ VLOOKUP في Excel 365/2021 بدون قيود ترتيب الأعمدة.', how: '=XLOOKUP(G2,A2:A20,C2:C20,"غير مسجل").' }
    ],
    practicalSteps: [
      'اكتب معادلة IF في عمود الحالة بحيث إذا كان المجموع >= 150 يطبع "ناجح" وإلا "راسب".',
      'احسب عدد الطلاب الناجحين في الكشف باستخدام =COUNTIF(G2:G10,"ناجح").',
      'ابحث عن درجة طالب محدد باستخدام =VLOOKUP("سارة", A2:E10, 5, 0) أو XLOOKUP.'
    ],
    video: {
      title: 'شرح كامل ومبسط لدالة VLOOKUP في الإكسل',
      channel: 'Excel Online - اكسل أونلاين',
      videoId: 'kATE1mDJ5e8',
      watchUrl: 'https://www.youtube.com/watch?v=kATE1mDJ5e8',
      embedUrl: 'https://www.youtube.com/embed/kATE1mDJ5e8'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: ما ناتج المعادلة =IF(85>=90, "ممتاز", "جيد جدًا")؟',
      options: ['ممتاز', 'جيد جدًا', '85', 'خطأ #VALUE!'],
      correctIndex: 1,
      feedback: 'أحسنت! لأن 85 ليست أكبر من أو تساوي 90 (الشرط خطأ)، تنفذ الدالة القيمة الثانية وهي "جيد جدًا".'
    },
    summary: [
      'دالة IF تفحص شرطًا وتختار بين نتيجتين، ويمكن تداخلها لتقديرات متعددة.',
      'COUNTIF تعدّ وفق شرط، وSUMIF تجمع وفق شرط.',
      'VLOOKUP تبحث في العمود الأول مع المعامل 0 للتطابق التام، بينما XLOOKUP أحدث وأكثر مرونة.'
    ],
    miniQuiz: [
      { q: 'في دالة VLOOKUP، ماذا يعني الرقم 0 (أو FALSE) في المعامل الرابع؟', options: ['البحث عن أكبر قيمة', 'تطابق تام Exact Match', 'تجاهل الصف الأول', 'إرجاع صفر عند الخطأ'], answer: 1 },
      { q: 'لحساب عدد الطلاب الحاصلين على تقدير "ممتاز" في النطاق G2:G20 نكتب:', options: ['=SUMIF(G2:G20,"ممتاز")', '=COUNTIF(G2:G20,"ممتاز")', '=COUNT(G2:G20)', '=MAX(G2:G20)'], answer: 1 },
      { q: 'من مميزات دالة XLOOKUP مقارنةً بـ VLOOKUP أنها:', options: ['تبحث يمينًا ويسارًا ولا تتأثر بإدراج أعمدة', 'تعمل للأرقام فقط', 'تحتاج رقم عمود دائمًا', 'لا تقبل نصًا بديلًا'], answer: 0 }
    ]
  },
  {
    id: 'excel-4',
    stationId: 'excel',
    order: 4,
    title: 'الفرز والتصفية والتنسيق الشرطي والمخططات والجداول المحورية',
    duration: '26 دقيقة',
    objectives: [
      'ترتيب البيانات تصاعديًا وتنازليًا (Sort) وتصفيتها حسب شروط محددة (Filter).',
      'تلوين الخلايا تلقائيًا حسب قيمتها باستخدام التنسيق الشرطي (Conditional Formatting).',
      'إنشاء المخططات البيانية (Charts) وبناء الجداول المحورية (PivotTables) لتلخيص آلاف الصفوف.'
    ],
    illustration: 'assets/images/excel-grid.svg',
    illustrationCaption: 'تحليل البيانات بالفرز والتصفية والتنسيق الشرطي والمخططات والجداول المحورية',
    sections: [
      {
        heading: 'أولًا: الفرز (Sort) والتصفية (Filter) والتنسيق الشرطي',
        body: '• <strong>الفرز <span class="term-en">Sort</span></strong>: من تبويب <span class="term-en">Data</span> يمكنك ترتيب الطلاب أبجديًا (A-Z) أو حسب أعلى درجة (Largest to Smallest).\n• <strong>التصفية <span class="term-en">Filter (Ctrl+Shift+L)</span></strong>: تضيف أسهمًا برأس كل عمود لإظهار فئة محددة فقط (مثل إظهار الطلاب الراسبين أو طلاب تخصص معين دون حذف البقية).\n• <strong>التنسيق الشرطي <span class="term-en">Conditional Formatting</span></strong>: من تبويب <span class="term-en">Home</span>، يمكنك جعل Excel يلوّن أي درجة أقل من 50 باللون الأحمر تلقائيًا، وأي درجة فوق 90 باللون الأخضر، أو إضافة أشرطة بيانات <span class="term-en">Data Bars</span> داخل الخلايا!'
      },
      {
        heading: 'ثانيًا: المخططات (Charts) والجداول المحورية (PivotTables)',
        body: '• <strong>المخططات <span class="term-en">Insert -> Charts</span></strong>: حدد الأسماء والدرجات ثم اضغط <span class="kbd">Alt + F1</span> لإنشاء رسم بياني عمودي فوري!\n• <strong>الجداول المحورية <span class="term-en">Insert -> PivotTable</span></strong>: أقوى أداة تلخيص في Excel؛ تسحب حقل "التخصص" إلى <span class="term-en">Rows</span> وحقل "الدرجة" إلى <span class="term-en">Values</span> فيحسب لك Excel مجموع ومتوسط وعدد طلاب كل تخصص في ثوانٍ بدون كتابة معادلة واحدة!'
      }
    ],
    ribbonTools: [
      { glyph: '⇅', en: 'Sort & Filter', ar: 'الفرز والتصفية', desc: 'ترتيب الجداول وعرض السجلات المطابقة لشروطك فقط.', how: 'Data > Filter أو اضغط Ctrl + Shift + L.' },
      { glyph: '🎨', en: 'Conditional Formatting', ar: 'التنسيق الشرطي', desc: 'تمييز القيم العالية أو المنخفضة أو المكررة بالألوان تلقائيًا.', how: 'Home > Conditional Formatting > Highlight Cells Rules.' },
      { glyph: '📊', en: 'Charts (Alt+F1)', ar: 'المخططات البيانية', desc: 'تحويل الأرقام إلى أعمدة أو خطوط أو قطاعات دائرية سهلة الفهم.', how: 'حدد البيانات > Insert > Recommended Charts.' },
      { glyph: '🔄', en: 'PivotTable', ar: 'الجدول المحوري', desc: 'تلخيص وتجميع الجداول الضخمة وتحليلها من عدة زوايا بالسحب والإفلات.', how: 'Insert > PivotTable > اسحب الحقول إلى Rows و Values.' }
    ],
    practicalSteps: [
      'فعّل التصفية (Filter) على جدول الطلاب واختر عرض الطلاب الناجحين فقط.',
      'طبّق Conditional Formatting على عمود المجموع لتلوين القيم الأقل من 150 بالأحمر.',
      'حدد عمود الأسماء وعمود المجموع وأنشئ مخطط أعمدة (Column Chart).'
    ],
    video: {
      title: 'إكسل من الصفر إلى الاحتراف - شرح الدوال والتحليل',
      channel: 'Khaled Shaaban | Learn Excel & Power BI',
      videoId: 'dL3Di2MP9jI',
      watchUrl: 'https://www.youtube.com/watch?v=dL3Di2MP9jI',
      embedUrl: 'https://www.youtube.com/embed/dL3Di2MP9jI'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: ما الأداة التي تلوّن خلية درجة الطالب باللون الأخضر تلقائيًا كلما أصبحت أكبر من 90؟',
      options: ['Data Validation', 'Conditional Formatting', 'Merge & Center', 'Freeze Panes'],
      correctIndex: 1,
      feedback: 'صحيح! Conditional Formatting (التنسيق الشرطي) يغير لون الخلية ديناميكيًا حسب قيمتها.'
    },
    summary: [
      'Ctrl + Shift + L يشغّل ويلغي أزرار التصفية (Filter) بسرعة.',
      'التنسيق الشرطي يبرز الأخطاء والمتميزين بصريًا دون عناء.',
      'الجدول المحوري PivotTable يلخص آلاف السجلات بالسحب والإفلات.'
    ],
    miniQuiz: [
      { q: 'ما الاختصار المستخدم لتفعيل أو إيقاف التصفية (Filter) في Excel؟', options: ['Ctrl + Shift + L', 'Ctrl + F', 'Alt + F4', 'Ctrl + R'], answer: 0 },
      { q: 'أفضل أداة في Excel لتلخيص جدول مبيعات من 5000 صف حسب المدينة والشهر بدون معادلات هي:', options: ['WordArt', 'PivotTable', 'Spell Check', 'Comment'], answer: 1 },
      { q: 'لتجميد صف العناوين العلوي أثناء التمرير لأسفل نستخدم من تبويب View:', options: ['Split', 'Freeze Panes', 'Zoom', 'Hide'], answer: 1 }
    ]
  },
  {
    id: 'excel-5',
    stationId: 'excel',
    order: 5,
    title: 'حماية أوراق العمل والاختصارات والمشروع العملي: كشف الدرجات التلقائي',
    duration: '28 دقيقة',
    objectives: [
      'حماية ورقة العمل (Protect Sheet) وحماية المصنف بكلمة مرور لمنع العبث بالمعادلات.',
      'إتقان اختصارات Excel الأساسية للتحرير والتنقل وتنسيق الخلايا.',
      'تنفيذ المشروع العملي: إنشاء كشف درجات يحسب المجموع والمتوسط والتقدير تلقائيًا.'
    ],
    illustration: 'assets/images/excel-grid.svg',
    illustrationCaption: 'نموذج كشف الدرجات التفاعلي وحماية المعادلات من التعديل',
    sections: [
      {
        heading: 'أولًا: حماية أوراق العمل (Protect Sheet & Protect Workbook)',
        body: 'عند إرسال كشف الدرجات للمدرسين لإدخال الدرجات فقط دون أن يمسح أحد المعادلات عن طريق الخطأ:\n1) حدد خلايا الدرجات المسموح بتعديلها، اضغط <span class="kbd">Ctrl + 1</span> ثم تبويب <span class="term-en">Protection</span> وأزل علامة الصح من <span class="term-en">Locked</span>.\n2) من تبويب <span class="term-en">Review -> Protect Sheet</span> ضع كلمة مرور. الآن لن يستطيع أحد تعديل خلايا المعادلات بينما تبقى خلايا الإدخال مفتوحة!'
      },
      {
        heading: 'ثانيًا: أهم اختصارات Microsoft Excel',
        body: '• <span class="kbd">Alt + =</span> جمع تلقائي | <span class="kbd">F4</span> تثبيت المرجع ($)\n• <span class="kbd">Ctrl + ;</span> إدراج تاريخ اليوم | <span class="kbd">Ctrl + 1</span> نافذة تنسيق الخلايا\n• <span class="kbd">Ctrl + T</span> تنسيق كجدول | <span class="kbd">Ctrl + Shift + L</span> تفعيل التصفية\n• <span class="kbd">Ctrl + Arrow</span> القفز لآخر خلية ممتلئة في الجدول'
      },
      {
        heading: 'ثالثًا: المشروع العملي — كشف درجات يحسب المجموع والمتوسط والتقدير تلقائيًا',
        body: 'في المعمل الرقمي (محاكي Excel الحي) ستبني كشف درجات كاملًا يحتوي على درجات 3 مواد لكل طالب، وتكتب بنفسك:\n1) معادلة المجموع <code dir="ltr">=SUM(B2:D2)</code>\n2) معادلة المتوسط <code dir="ltr">=AVERAGE(B2:D2)</code>\n3) معادلة التقدير <code dir="ltr">=IF(E2>=150,"ناجح","راسب")</code> أو التقدير المتدرج، ثم إيجاد أعلى مجموع بـ <code dir="ltr">MAX</code>.'
      }
    ],
    ribbonTools: [
      { glyph: '🔒', en: 'Protect Sheet', ar: 'حماية ورقة العمل', desc: 'يمنع تعديل أو حذف المعادلات والتنسيقات بكلمة مرور.', how: 'Review > Protect Sheet > أدخل كلمة المرور وحدد الصلاحيات.' },
      { glyph: '🎛️', en: 'Format Cells (Ctrl+1)', ar: 'تنسيق الخلايا المتقدم', desc: 'نافذة شاملة للتحكم بالأرقام والحدود والحماية والمحاذاة.', how: 'حدد الخلية واضغط Ctrl + 1.' },
      { glyph: '📅', en: 'Today Date (Ctrl+;)', ar: 'تاريخ اليوم السريع', desc: 'يدرج التاريخ الحالي في الخلية فورًا.', how: 'اضغط Ctrl + حرف الكاف (;) بالإنجليزية.' }
    ],
    practicalSteps: [
      'انتقل إلى المعمل الرقمي (محاكي Excel) وجرّب كتابة الدوال SUM و AVERAGE و IF و MAX مباشرة داخل الخلايا.',
      'تأكد من تحديث القيم تلقائيًا عند تغيير درجة أي طالب.',
      'طبّق حماية ورقة العمل لحماية خلايا المعادلات في ملفك التدريبي.'
    ],
    video: {
      title: 'شرح دوال Excel الأساسية مع أمثلة عملية',
      channel: 'باش محاسب',
      videoId: 'cH3_9jLee1o',
      watchUrl: 'https://www.youtube.com/watch?v=cH3_9jLee1o',
      embedUrl: 'https://www.youtube.com/embed/cH3_9jLee1o'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: لحماية معادلات ورقة العمل مع السماح للمستخدم بالكتابة في خلايا الإدخال فقط، ماذا تفعل لخلايا الإدخال قبل تفعيل Protect Sheet؟',
      options: ['حذفها', 'إزالة علامة Locked من Format Cells > Protection', 'تلوينها بالأصفر', 'إخفاء الأعمدة'],
      correctIndex: 1,
      feedback: 'ممتاز! إزالة Locked عن خلايا الإدخال فقط يبقيها قابلة للكتابة بعد تشغيل Protect Sheet.'
    },
    summary: [
      'Protect Sheet يحمي تعبك ومعادلاتك من الحذف غير المقصود.',
      'Ctrl + 1 يفتح نافذة تنسيق الخلايا الكاملة.',
      'كشف الدرجات الآلي يجمع بين SUM و AVERAGE و IF و MAX في تطبيق عملي متكامل.'
    ],
    miniQuiz: [
      { q: 'ما الاختصار المستخدم لفتح نافذة تنسيق الخلايا (Format Cells)؟', options: ['Ctrl + 1', 'Ctrl + 5', 'Alt + 1', 'F1'], answer: 0 },
      { q: 'من أي تبويب نجد أداة حماية ورقة العمل (Protect Sheet)؟', options: ['Insert', 'Review', 'Formulas', 'Data'], answer: 1 },
      { q: 'إذا أردنا حساب المجموع في الخلية E2 للدرجات من B2 إلى D2 نكتب:', options: ['SUM(B2:D2)', '=SUM(B2:D2)', '=ADD(B2:D2)', '=COUNT(B2:D2)'], answer: 1 }
    ]
  }
];

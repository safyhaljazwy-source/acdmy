window.DSA = window.DSA || {};
window.DSA.DATA = window.DSA.DATA || {};

window.DSA.DATA.defaultQuizzes = {
  word: {
    id: 'quiz-word',
    stationId: 'word',
    title: 'اختبار المحطة الأولى: Microsoft Word',
    passingScore: 70,
    maxAttempts: 5,
    questions: [
      {
        id: 'wq1',
        type: 'mcq',
        typeLabel: 'اختيار من متعدد',
        prompt: 'أي تبويب في برنامج Word نستخدمه لإدراج جدول المحتويات التلقائي (Table of Contents) والحواشي السفلية (Footnotes)؟',
        options: ['Home', 'Design', 'References', 'View'],
        correct: 2,
        explanation: 'تبويب References يحتوي على أدوات المراجع العلمية: جدول المحتويات، الحواشي السفلية، والاقتباسات.'
      },
      {
        id: 'wq2',
        type: 'tf',
        typeLabel: 'صح وخطأ',
        prompt: 'تفعيل خيار Different First Page في الرأس والتذييل يخفي رقم الصفحة عن صفحة الغلاف الأولى فقط.',
        options: ['صح', 'خطأ'],
        correct: 0,
        explanation: 'صحيح! تفعيل Different First Page يجعل للصفحة الأولى رأسًا وتذييلًا مستقلًا أو فارغًا.'
      },
      {
        id: 'wq3',
        type: 'matching',
        typeLabel: 'توصيل',
        prompt: 'صِل كل اختصار أو أداة في Word بوظيفتها الصحيحة:',
        pairs: [
          { left: 'Ctrl + Enter', rightOptions: ['إدراج فاصل صفحات', 'حفظ المستند', 'توسيط النص', 'نسخ التنسيق'], correct: 'إدراج فاصل صفحات' },
          { left: 'Format Painter', rightOptions: ['نسخ التنسيق', 'تدقيق إملائي', 'إدراج فاصل صفحات', 'إضافة علامة مائية'], correct: 'نسخ التنسيق' },
          { left: 'Watermark', rightOptions: ['إضافة علامة مائية', 'نسخ التنسيق', 'دمج الخلايا', 'حفظ المستند'], correct: 'إضافة علامة مائية' }
        ],
        explanation: 'Ctrl+Enter ينشئ صفحة جديدة، Format Painter ينسخ التنسيق، وWatermark يضيف علامة مائية خلف النص.'
      },
      {
        id: 'wq4',
        type: 'practical',
        typeLabel: 'سؤال تطبيقي',
        prompt: 'أثناء كتابة بحث تخرج، أردت أن تكون الصفحة رقم 5 فقط بالاتجاه الأفقي (Landscape) لوجود جدول عريض، بينما باقي الصفحات عمودية (Portrait). ما الإجراء الصحيح؟',
        options: [
          'تغيير Orientation من Layout مباشرة دون فواصل',
          'إدراج Section Break (Next Page) قبل وبعد الصفحة ثم تغيير اتجاهها إلى Landscape',
          'استخدام Page Break قبل الصفحة فقط',
          'تصغير حجم الخط إلى 6'
        ],
        correct: 1,
        explanation: 'فواصل المقاطع Section Breaks هي الطريقة الاحترافية لفصل خصائص اتجاه وترقيم صفحة عن باقي المستند.'
      },
      {
        id: 'wq5',
        type: 'visual',
        typeLabel: 'سؤال مصور',
        image: 'assets/images/word-ribbon.svg',
        prompt: 'انظر إلى واجهة Word الموضحة في الصورة أعلاه: أي مجموعة في تبويب Home تضم خيارات Heading 1 و Normal التي يعتمد عليها الفهرس التلقائي؟',
        options: ['Clipboard (الحافظة)', 'Font (الخط)', 'Paragraph (الفقرة)', 'Styles (الأنماط)'],
        correct: 3,
        explanation: 'مجموعة Styles (الأنماط) في أقصى يمين/يسار شريط Home هي التي تضم Normal و Heading 1.'
      },
      {
        id: 'wq6',
        type: 'tool',
        typeLabel: 'اختيار الأداة المناسبة',
        prompt: 'يريد المشرف الأكاديمي كتابة ملاحظات واقتراحات تعديل على بحثك دون تغيير النص الأصلي بشكل دائم حتى توافق عليها. ما الأداة المناسبة من تبويب Review؟',
        options: ['Watermark', 'Track Changes & New Comment', 'Merge Cells', 'Columns'],
        correct: 1,
        explanation: 'أداة Track Changes مع التعليقات Comments تسجل التعديلات وتسمح للمؤلف بقبولها أو رفضها.'
      }
    ]
  },

  powerpoint: {
    id: 'quiz-ppt',
    stationId: 'powerpoint',
    title: 'اختبار المحطة الثانية: Microsoft PowerPoint',
    passingScore: 70,
    maxAttempts: 5,
    questions: [
      {
        id: 'pq1',
        type: 'mcq',
        typeLabel: 'اختيار من متعدد',
        prompt: 'ما الاختصار السريع لإضافة شريحة جديدة (New Slide) داخل العرض التقديمي المفتوح؟',
        options: ['Ctrl + N', 'Ctrl + M', 'Ctrl + G', 'Ctrl + P'],
        correct: 1,
        explanation: 'Ctrl + M يضيف شريحة جديدة داخل نفس العرض، بينما Ctrl + N ينشئ ملف عرض جديدًا بالكامل.'
      },
      {
        id: 'pq2',
        type: 'tf',
        typeLabel: 'صح وخطأ',
        prompt: 'الملاحظات المكتوبة في خانة Speaker Notes أسفل الشريحة تظهر للجمهور على شاشة العرض عند تشغيل وضع Presenter View.',
        options: ['صح', 'خطأ'],
        correct: 1,
        explanation: 'خطأ! ملاحظات المتحدث (Speaker Notes) تظهر للمحاضر فقط على شاشته ولا يراها الجمهور.'
      },
      {
        id: 'pq3',
        type: 'matching',
        typeLabel: 'توصيل',
        prompt: 'طابق بين كل أداة أو اختصار في PowerPoint ووظيفته:',
        pairs: [
          { left: 'F5', rightOptions: ['بدء العرض من أول شريحة', 'تجميع العناصر', 'تعتيم الشاشة بالأسود', 'بدء العرض من الشريحة الحالية'], correct: 'بدء العرض من أول شريحة' },
          { left: 'Shift + F5', rightOptions: ['بدء العرض من الشريحة الحالية', 'بدء العرض من أول شريحة', 'تكرار الشريحة', 'حذف الحركة'], correct: 'بدء العرض من الشريحة الحالية' },
          { left: 'Ctrl + G', rightOptions: ['تجميع العناصر (Group)', 'تعتيم الشاشة بالأسود', 'إضافة شريحة جديدة', 'بدء العرض من أول شريحة'], correct: 'تجميع العناصر (Group)' }
        ],
        explanation: 'F5 من البداية، Shift+F5 من الشريحة الحالية، وCtrl+G يجمع العناصر المحددة في كتلة واحدة.'
      },
      {
        id: 'pq4',
        type: 'practical',
        typeLabel: 'سؤال تطبيقي',
        prompt: 'أدرجت صورة شخصية مستطيلة وتريد قصها لتظهر داخل إطار دائري أنيق. ما الخطوات الصحيحة؟',
        options: [
          'Picture Format > Crop > Crop to Shape > Oval',
          'Transitions > Fade > Apply To All',
          'Design > Slide Size > 16:9',
          'Review > Spelling'
        ],
        correct: 0,
        explanation: 'ميزة Crop to Shape داخل Picture Format تحوّل الصورة إلى أي شكل هندسي كالدائرة فورًا.'
      },
      {
        id: 'pq5',
        type: 'visual',
        typeLabel: 'سؤال مصور',
        image: 'assets/images/ppt-slide.svg',
        prompt: 'بناءً على واجهة PowerPoint في الصورة: ما الفرق بين Transitions و Animations الظاهرين في شريط التبويبات؟',
        options: [
          'Transitions للانتقال بين الشرائح، وAnimations لتحريك العناصر داخل الشريحة',
          'كلاهما لحفظ الملف بصيغة فيديو فقط',
          'Animations لتغيير خلفية الشريحة فقط',
          'Transitions لإدراج الجداول'
        ],
        correct: 0,
        explanation: 'Transitions تتحكم بطريقة دخول الشريحة نفسها، أما Animations فتنطبق على النصوص والصور داخلها.'
      },
      {
        id: 'pq6',
        type: 'tool',
        typeLabel: 'اختيار الأداة المناسبة',
        prompt: 'لديك 4 خطوات متسلسلة مكتوبة كنص وتريد تحويلها بسرعة إلى مخطط بصري أنيق بأسهم وأشكال. ما الأداة المناسبة؟',
        options: ['Convert to SmartArt', 'Slide Sorter', 'Format Background', 'B key'],
        correct: 0,
        explanation: 'أداة Convert to SmartArt في تبويب Home تحول القوائم النصية إلى رسوم بيانية جذابة بضغطة واحدة.'
      }
    ]
  },

  excel: {
    id: 'quiz-excel',
    stationId: 'excel',
    title: 'اختبار المحطة الثالثة: Microsoft Excel',
    passingScore: 70,
    maxAttempts: 5,
    questions: [
      {
        id: 'eq1',
        type: 'mcq',
        typeLabel: 'اختيار من متعدد',
        prompt: 'إذا كانت درجات الطالب في B2=80 و C2=90 و D2=70، فما ناتج المعادلة =AVERAGE(B2:D2)؟',
        options: ['240', '80', '90', '3'],
        correct: 1,
        explanation: 'المتوسط = (80 + 90 + 70) ÷ 3 = 240 ÷ 3 = 80.'
      },
      {
        id: 'eq2',
        type: 'tf',
        typeLabel: 'صح وخطأ',
        prompt: 'تعد دالة COUNT جميع الخلايا غير الفارغة بما فيها الخلايا التي تحتوي على نصوص وأسماء.',
        options: ['صح', 'خطأ'],
        correct: 1,
        explanation: 'خطأ! دالة COUNT تعد الخلايا الرقمية فقط، بينما COUNTA هي التي تعد النصوص والأرقام معًا.'
      },
      {
        id: 'eq3',
        type: 'matching',
        typeLabel: 'توصيل',
        prompt: 'صِل كل دالة في Excel بوظيفتها الصحيحة:',
        pairs: [
          { left: 'SUMIF', rightOptions: ['الجمع بشرط محدد', 'أكبر قيمة في النطاق', 'البحث الحديث المرن', 'عد الخلايا بشرط'], correct: 'الجمع بشرط محدد' },
          { left: 'COUNTIF', rightOptions: ['عد الخلايا بشرط', 'الجمع بشرط محدد', 'أصغر قيمة', 'حساب المتوسط'], correct: 'عد الخلايا بشرط' },
          { left: 'XLOOKUP', rightOptions: ['البحث الحديث المرن', 'الجمع بشرط محدد', 'أكبر قيمة في النطاق', 'عد الخلايا بشرط'], correct: 'البحث الحديث المرن' }
        ],
        explanation: 'SUMIF تجمع بشرط، COUNTIF تعد بشرط، وXLOOKUP هي دالة البحث الحديثة المرنة.'
      },
      {
        id: 'eq4',
        type: 'practical',
        typeLabel: 'سؤال تطبيقي',
        prompt: 'تريد كتابة معادلة في الخلية F2 تفحص مجموع الطالب في E2: إذا كان أكبر من أو يساوي 150 يطبع "ناجح"، وإلا يطبع "راسب". أي صيغة صحيحة؟',
        options: [
          '=IF(E2>=150, "ناجح", "راسب")',
          '=SUMIF(E2>=150, "ناجح", "راسب")',
          '=COUNT(E2>=150, "ناجح")',
          'IF(E2>=150, ناجح, راسب)'
        ],
        correct: 0,
        explanation: 'تبدأ المعادلة بـ (=) وتوضع النصوص بين علامتي تنصيص مزدوجة: =IF(E2>=150, "ناجح", "راسب").'
      },
      {
        id: 'eq5',
        type: 'visual',
        typeLabel: 'سؤال مصور',
        image: 'assets/images/excel-grid.svg',
        prompt: 'انظر إلى شريط الصيغة (fx) في صورة Excel أعلاه: ما النتيجة الظاهرة في الخلية E2 للطالبة سارة عند تطبيق =SUM(B2:D2) على الدرجات 92 و 95 و 88؟',
        options: ['95', '275', '244', '91.6'],
        correct: 1,
        explanation: '92 + 95 + 88 = 275، كما يظهر بوضوح داخل الخلية E2 المحددة باللون الأخضر.'
      },
      {
        id: 'eq6',
        type: 'tool',
        typeLabel: 'اختيار الأداة المناسبة',
        prompt: 'لديك جدول درجات ضخم وتريد أن تتلون أي خلية درجتها أقل من 50 باللون الأحمر تلقائيًا فور كتابتها. ما الأداة المناسبة؟',
        options: ['Freeze Panes', 'Conditional Formatting (التنسيق الشرطي)', 'Protect Sheet', 'Data Validation'],
        correct: 1,
        explanation: 'Conditional Formatting يغير لون الخلية ديناميكيًا وفق شروط رقمية أو نصية.'
      }
    ]
  },

  access: {
    id: 'quiz-access',
    stationId: 'access',
    title: 'اختبار المحطة الرابعة: Microsoft Access',
    passingScore: 70,
    maxAttempts: 5,
    questions: [
      {
        id: 'aq1',
        type: 'mcq',
        typeLabel: 'اختيار من متعدد',
        prompt: 'ما الكائن في Microsoft Access المسؤول عن عرض البيانات وتجهيزها بشكل منسق للطباعة؟',
        options: ['Table (الجدول)', 'Query (الاستعلام)', 'Form (النموذج)', 'Report (التقرير)'],
        correct: 3,
        explanation: 'التقارير (Reports) هي الكائن المخصص لتلخيص وتنسيق وطباعة البيانات بصورة رسمية.'
      },
      {
        id: 'aq2',
        type: 'tf',
        typeLabel: 'صح وخطأ',
        prompt: 'يمكن أن يحتوي حقل المفتاح الأساسي (Primary Key) على قيم مكررة أو يُترك فارغًا.',
        options: ['صح', 'خطأ'],
        correct: 1,
        explanation: 'خطأ تمامًا! قاعدة المفتاح الأساسي الأساسية أنه فريد (لا يتكرر) ولا يقبل القيمة الفارغة (Null).'
      },
      {
        id: 'aq3',
        type: 'matching',
        typeLabel: 'توصيل',
        prompt: 'صِل كل كائن من كائنات Access الأربعة بدوره:',
        pairs: [
          { left: 'Table', rightOptions: ['تخزين البيانات في صفوف وأعمدة', 'طرح سؤال وتصفية السجلات', 'واجهة سهلة لإدخال البيانات', 'تنسيق البيانات للطباعة'], correct: 'تخزين البيانات في صفوف وأعمدة' },
          { left: 'Query', rightOptions: ['طرح سؤال وتصفية السجلات', 'تخزين البيانات في صفوف وأعمدة', 'واجهة سهلة لإدخال البيانات', 'تنسيق البيانات للطباعة'], correct: 'طرح سؤال وتصفية السجلات' },
          { left: 'Form', rightOptions: ['واجهة سهلة لإدخال البيانات', 'تخزين البيانات في صفوف وأعمدة', 'طرح سؤال وتصفية السجلات', 'تنسيق البيانات للطباعة'], correct: 'واجهة سهلة لإدخال البيانات' }
        ],
        explanation: 'Table للتخزين، Query للاستعلام والتصفية، Form لواجهة الإدخال، وReport للطباعة.'
      },
      {
        id: 'aq4',
        type: 'practical',
        typeLabel: 'سؤال تطبيقي',
        prompt: 'أنشأت جدولًا للطلاب وجدولًا للدرجات، وحاولت ربطهما في نافذة Relationships فظهرت رسالة خطأ تمنع إنشاء العلاقة. ما السبب الأكثر شيوعًا؟',
        options: [
          'أحد الجدولين ما زال مفتوحًا في علامات التبويب أو نوع البيانات غير متطابق',
          'يجب حذف جميع السجلات أولًا',
          'Access لا يدعم العلاقات بين جدولين',
          'يجب تحويل الجدول إلى Excel'
        ],
        correct: 0,
        explanation: 'يشترط Access إغلاق الجداول وتطابق نوع بيانات المفتاح الأساسي (AutoNumber) مع الأجنبي (Number).'
      },
      {
        id: 'aq5',
        type: 'visual',
        typeLabel: 'سؤال مصور',
        image: 'assets/images/access-db.svg',
        prompt: 'بالنظر إلى مخطط العلاقات في الصورة أعلاه: ما نوع العلاقة بين tbl_Students (علامة 1) و tbl_Enrollments (علامة ∞)؟',
        options: ['One-to-One (رأس برأس)', 'One-to-Many (رأس بأطراف)', 'Many-to-Many', 'لا توجد علاقة'],
        correct: 1,
        explanation: 'الرمز 1 يقابله ∞ يشير إلى علاقة رأس بأطراف (One-to-Many): طالب واحد وله عدة تسجيلات.'
      },
      {
        id: 'aq6',
        type: 'tool',
        typeLabel: 'اختيار الأداة المناسبة',
        prompt: 'تريد استخراج قائمة بأسماء الطلاب الذين درجاتهم >= 85 فقط من جدول يضم 500 طالب. ما الأداة المناسبة؟',
        options: ['Query Design + كتابة >=85 في Criteria', 'Page Break', 'Watermark', 'Form Wizard فقط'],
        correct: 0,
        explanation: 'الاستعلام (Query Design) مع وضع الشرط في Criteria هو الأداة الصحيحة لاستخراج السجلات المطابقة.'
      }
    ]
  },

  windows: {
    id: 'quiz-windows',
    stationId: 'windows',
    title: 'اختبار المحطة الخامسة: مهارات الكمبيوتر واختصارات Windows',
    passingScore: 70,
    maxAttempts: 5,
    questions: [
      {
        id: 'nk1',
        type: 'mcq',
        typeLabel: 'اختيار من متعدد',
        prompt: 'ما الاختصار الذي يفتح مدير المهام (Task Manager) مباشرة لإغلاق أي برنامج متجمد؟',
        options: ['Ctrl + Alt + S', 'Ctrl + Shift + Esc', 'Win + D', 'Alt + Tab'],
        correct: 1,
        explanation: 'Ctrl + Shift + Esc يفتح Task Manager مباشرة دون الحاجة لشاشة الاختيارات الوسطية.'
      },
      {
        id: 'nk2',
        type: 'tf',
        typeLabel: 'صح وخطأ',
        prompt: 'الضغط على Win + D يقوم بإغلاق جميع البرامج نهائيًا وفقدان الملفات غير المحفوظة.',
        options: ['صح', 'خطأ'],
        correct: 1,
        explanation: 'خطأ! Win + D يصغّر النوافذ فقط لإظهار سطح المكتب دون إغلاقها، والضغط مجددًا يعيدها.'
      },
      {
        id: 'nk3',
        type: 'matching',
        typeLabel: 'توصيل',
        prompt: 'صِل كل اختصار من اختصارات Windows بوظيفته:',
        pairs: [
          { left: 'Win + E', rightOptions: ['فتح مستكشف الملفات', 'قفل الشاشة فورًا', 'فتح نافذة التشغيل Run', 'التراجع عن آخر خطوة'], correct: 'فتح مستكشف الملفات' },
          { left: 'Win + L', rightOptions: ['قفل الشاشة فورًا', 'فتح مستكشف الملفات', 'فتح نافذة التشغيل Run', 'تحديد الكل'], correct: 'قفل الشاشة فورًا' },
          { left: 'Win + R', rightOptions: ['فتح نافذة التشغيل Run', 'فتح مستكشف الملفات', 'قفل الشاشة فورًا', 'التبديل بين النوافذ'], correct: 'فتح نافذة التشغيل Run' }
        ],
        explanation: 'Win+E = Explorer، Win+L = Lock، Win+R = Run.'
      },
      {
        id: 'nk4',
        type: 'practical',
        typeLabel: 'سؤال تطبيقي',
        prompt: 'نقلت مجلدًا مهمًا بالخطأ من مكانه باستخدام Ctrl + X ثم Ctrl + V، أو حذفت ملفًا عن طريق الخطأ داخل نفس المجلد. ما الاختصار الأسرع للتراجع عن العملية فورًا؟',
        options: ['Ctrl + A', 'Ctrl + Z', 'Win + L', 'Ctrl + S'],
        correct: 1,
        explanation: 'Ctrl + Z يعمل أيضًا داخل مستكشف الملفات للتراجع عن النقل أو إعادة التسمية أو الحذف العادي!'
      },
      {
        id: 'nk5',
        type: 'visual',
        typeLabel: 'سؤال مصور',
        image: 'assets/images/windows-desktop.svg',
        prompt: 'من البطاقات التوضيحية في الصورة أعلاه: ما الاختصار الموضح للانتقال السريع بين النوافذ المفتوحة دون الفأرة؟',
        options: ['Win + R', 'Alt + Tab', 'Ctrl + S', 'Win + L'],
        correct: 1,
        explanation: 'Alt + Tab يعرض معاينة لكل النوافذ المفتوحة ويتيح التنقل بينها فورًا.'
      },
      {
        id: 'nk6',
        type: 'tool',
        typeLabel: 'اختيار الأداة المناسبة',
        prompt: 'أنهيت تعديل ملف مهم وتريد حفظه فورًا، أو تريد تحديد كل الملفات في المجلد لنسخها. ما الاختصاران بالترتيب؟',
        options: ['Ctrl + S للحفظ، ثم Ctrl + A للتحديد ثم Ctrl + C للنسخ', 'Win + L ثم Win + D', 'Ctrl + X ثم Ctrl + Z', 'Alt + Tab ثم Win + E'],
        correct: 0,
        explanation: 'Ctrl+S يحفظ التعديلات، Ctrl+A يحدد الكل، وCtrl+C ينسخ العناصر المحددة.'
      }
    ]
  },

  final: {
    id: 'quiz-final',
    stationId: 'final',
    title: 'الاختبار النهائي الشامل — أكاديمية المهارات الرقمية',
    passingScore: 75,
    maxAttempts: 5,
    questions: [
      {
        id: 'fq1',
        type: 'mcq',
        typeLabel: 'اختيار من متعدد (Word)',
        prompt: 'في برنامج Word، لكي يتعرف جدول المحتويات التلقائي على عناوين البحث يجب تنسيقها بنمط:',
        options: ['Normal', 'Heading 1 / Heading 2', 'Italic', 'Highlight'],
        correct: 1,
        explanation: 'أنماط العناوين Heading 1 و Heading 2 هي الأساس الذي يبني عليه Word الفهرس الآلي.'
      },
      {
        id: 'fq2',
        type: 'mcq',
        typeLabel: 'اختيار من متعدد (Word)',
        prompt: 'ما التبويب المسؤول عن إضافة العلامة المائية (Watermark) وحدود الصفحة (Page Borders) في Word؟',
        options: ['Design', 'Review', 'References', 'View'],
        correct: 0,
        explanation: 'تبويب Design يضم Watermark و Page Color و Page Borders.'
      },
      {
        id: 'fq3',
        type: 'tf',
        typeLabel: 'صح وخطأ (PowerPoint)',
        prompt: 'في PowerPoint، يبدأ الاختصار F5 العرض التقديمي من الشريحة الحالية بينما يبدأ Shift+F5 من الشريحة الأولى.',
        options: ['صح', 'خطأ'],
        correct: 1,
        explanation: 'خطأ (العكس هو الصحيح)! F5 يبدأ من الشريحة الأولى، وShift+F5 من الشريحة الحالية.'
      },
      {
        id: 'fq4',
        type: 'tool',
        typeLabel: 'اختيار الأداة المناسبة (PowerPoint)',
        prompt: 'لتحريك صورة أو عنوان داخل شريحة PowerPoint نفسها نستخدم تبويب:',
        options: ['Transitions', 'Animations', 'Slide Size', 'Notes'],
        correct: 1,
        explanation: 'Animations خاصة بعناصر الشريحة، بينما Transitions للانتقال بين شريحة وأخرى.'
      },
      {
        id: 'fq5',
        type: 'practical',
        typeLabel: 'سؤال تطبيقي (Excel)',
        prompt: 'في كشف درجات Excel، الخلية B2=70 و C2=90 و D2=80. ما ناتج المعادلتين =MAX(B2:D2) و =MIN(B2:D2) على الترتيب؟',
        options: ['90 و 70', '240 و 80', '80 و 70', '90 و 80'],
        correct: 0,
        explanation: 'MAX ترجع أكبر قيمة (90) وMIN ترجع أصغر قيمة (70).'
      },
      {
        id: 'fq6',
        type: 'mcq',
        typeLabel: 'اختيار من متعدد (Excel)',
        prompt: 'ما الدالة التي تحسب مجموع قيم نطاق بشرط محدد (مثل جمع درجات طلاب الشعبة "أ" فقط)؟',
        options: ['COUNTIF', 'SUMIF', 'AVERAGE', 'VLOOKUP'],
        correct: 1,
        explanation: 'دالة SUMIF تجمع القيم التي تحقق شرطًا محددًا، بينما COUNTIF تعدّها فقط.'
      },
      {
        id: 'fq7',
        type: 'visual',
        typeLabel: 'سؤال مصور (Excel)',
        image: 'assets/images/excel-grid.svg',
        prompt: 'في الصورة أعلاه، إذا أردنا حساب عدد الطلاب الحاصلين على تقدير "ممتاز" في العمود F نكتب:',
        options: ['=COUNTIF(F2:F3,"ممتاز")', '=SUM(F2:F3)', '=MAX(F2:F3)', '=XLOOKUP("ممتاز",F2:F3)'],
        correct: 0,
        explanation: 'COUNTIF تعد عدد مرات تحقق نص "ممتاز" داخل نطاق العمود F.'
      },
      {
        id: 'fq8',
        type: 'mcq',
        typeLabel: 'اختيار من متعدد (Access)',
        prompt: 'ما الوظيفة الأساسية للمفتاح الأساسي (Primary Key) في جدول Access؟',
        options: ['ترتيب الجدول أبجديًا فقط', 'منع التكرار وتحديد كل سجل بشكل فريد', 'تصدير الجدول إلى Word', 'إخفاء الحقل'],
        correct: 1,
        explanation: 'المفتاح الأساسي يضمن تفرد كل سجل وعدم تكراره أو تركه فارغًا.'
      },
      {
        id: 'fq9',
        type: 'matching',
        typeLabel: 'توصيل شامل',
        prompt: 'صِل كل مهمة بالبرنامج أو الأداة الأنسب لها:',
        pairs: [
          { left: 'كتابة بحث وفهرس آلي', rightOptions: ['Microsoft Word', 'Microsoft Excel', 'Microsoft Access', 'Microsoft PowerPoint'], correct: 'Microsoft Word' },
          { left: 'كشف درجات بدوال SUM و IF', rightOptions: ['Microsoft Excel', 'Microsoft Word', 'Microsoft Access', 'Microsoft PowerPoint'], correct: 'Microsoft Excel' },
          { left: 'قاعدة بيانات بعلاقات واستعلامات', rightOptions: ['Microsoft Access', 'Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint'], correct: 'Microsoft Access' }
        ],
        explanation: 'Word للمستندات والأبحاث، Excel للجداول والحسابات، Access لقواعد البيانات العلائقية.'
      },
      {
        id: 'fq10',
        type: 'mcq',
        typeLabel: 'اختيار من متعدد (Windows)',
        prompt: 'ما الاختصار الذي يفتح مستكشف الملفات (File Explorer) في Windows، وما الاختصار الذي يقفل الشاشة فورًا؟',
        options: ['Win+E و Win+L', 'Win+D و Win+R', 'Ctrl+C و Ctrl+V', 'Alt+Tab و Ctrl+S'],
        correct: 0,
        explanation: 'Win+E يفتح مستكشف الملفات Explorer، وWin+L يقفل الشاشة Lock.'
      },
      {
        id: 'fq11',
        type: 'practical',
        typeLabel: 'سؤال تطبيقي (Windows)',
        prompt: 'توقف برنامج ثقيل عن العمل تمامًا وأردت فتح مدير المهام لإغلاقه، ثم التبديل بين النوافذ الأخرى. ما الاختصاران بالترتيب؟',
        options: ['Ctrl+Shift+Esc ثم Alt+Tab', 'Ctrl+Z ثم Ctrl+A', 'Win+R ثم Ctrl+X', 'Ctrl+S ثم Win+E'],
        correct: 0,
        explanation: 'Ctrl+Shift+Esc يفتح Task Manager وAlt+Tab ينقلك بين النوافذ المفتوحة.'
      },
      {
        id: 'fq12',
        type: 'tf',
        typeLabel: 'صح وخطأ (شامل)',
        prompt: 'دالة XLOOKUP في Excel الحديثة تتفوق على VLOOKUP بأنها تبحث في أي اتجاه دون اشتراط وجود عمود البحث أول عمود.',
        options: ['صح', 'خطأ'],
        correct: 0,
        explanation: 'صحيح! XLOOKUP تحل قيود VLOOKUP وتبحث يمينًا ويسارًا بمرونة عالية.'
      }
    ]
  }
};

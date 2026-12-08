window.DSA = window.DSA || {};
window.DSA.DATA = window.DSA.DATA || {};

window.DSA.DATA.wordLessons = [
  {
    id: 'word-1',
    stationId: 'word',
    order: 1,
    title: 'واجهة Microsoft Word وقائمة Home وتنسيق النصوص والفقرات',
    duration: '25 دقيقة',
    objectives: [
      'التعرف على مكونات واجهة برنامج Microsoft Word وشريط الأدوات (Ribbon).',
      'إتقان أدوات قائمة الصفحة الرئيسية (Home): الحافظة والخط والفقرة والأنماط.',
      'ضبط اتجاه الكتابة العربي (RTL) وتنسيق العناوين والتعداد النقطي والرقمي.',
      'استخدام أداة نسخ التنسيق (Format Painter) والبحث والاستبدال بسرعة.'
    ],
    illustration: 'assets/images/word-ribbon.svg',
    illustrationCaption: 'مخطط توضيحي لواجهة برنامج Microsoft Word وتبويب Home ومجموعات الخط والفقرة والأنماط',
    sections: [
      {
        heading: 'أولًا: ما هو برنامج Microsoft Word ومميزات واجهته؟',
        body: 'برنامج <span class="term-en">Microsoft Word</span> هو أشهر برنامج عالمي لمعالجة النصوص وإعداد المستندات الأكاديمية والتقارير والأبحاث والسير الذاتية. تتكون واجهة البرنامج من شريط العنوان <span class="term-en">Title Bar</span> في الأعلى، وشريط أدوات الوصول السريع <span class="term-en">Quick Access Toolbar</span> (لحفظ الملف أو التراجع السريع)، وشريط التبويبات <span class="term-en">Ribbon</span> الذي يضم القوائم الرئيسية: <span class="term-en">File, Home, Insert, Design, Layout, References, Review, View</span>، وفي الأسفل شريط الحالة <span class="term-en">Status Bar</span> الذي يعرض رقم الصفحة وعدد الكلمات ونسبة التكبير.'
      },
      {
        heading: 'ثانيًا: شرح تبويب الصفحة الرئيسية (Home Tab)',
        body: 'يحتوي تبويب <span class="term-en">Home</span> على 5 مجموعات أساسية هي الأكثر استخدامًا يوميًا:\n1) <strong>الحافظة <span class="term-en">Clipboard</span></strong>: للقص والنسخ واللصق ونسخ التنسيق.\n2) <strong>الخط <span class="term-en">Font</span></strong>: لاختيار نوع الخط وحجمه ولونه، وتفعيل الغامق والمائل والتسطير وتظليل النص.\n3) <strong>الفقرة <span class="term-en">Paragraph</span></strong>: لضبط المحاذاة (يمين، وسط، يسار، ضبط كامل <span class="term-en">Justify</span>)، والتباعد بين الأسطر، واتجاه النص من اليمين لليسار <span class="term-en">Right-to-Left</span>.\n4) <strong>الأنماط <span class="term-en">Styles</span></strong>: لتطبيق أنماط جاهزة مثل <span class="term-en">Heading 1, Heading 2</span> والتي يبني عليها Word جدول المحتويات التلقائي لاحقًا.\n5) <strong>التحرير <span class="term-en">Editing</span></strong>: للبحث <span class="term-en">Find</span> والاستبدال <span class="term-en">Replace</span>.'
      }
    ],
    ribbonTools: [
      { glyph: 'B / I / U', en: 'Bold / Italic / Underline', ar: 'غامق / مائل / تسطير', desc: 'تغيير نمط النص لإبراز الكلمات المهمة أو العناوين الفرعية.', how: 'حدد النص ثم اضغط Ctrl+B للغامق أو Ctrl+I للمائل أو Ctrl+U للتسطير.' },
      { glyph: '🖌️', en: 'Format Painter', ar: 'نسخ التنسيق', desc: 'ينقل نفس تنسيق الخط واللون والحجم من فقرة إلى أخرى بنقرة واحدة.', how: 'ضع المؤشر على النص المنسق، اضغط Format Painter، ثم مرر على النص الهدف.' },
      { glyph: '¶ ⇄', en: 'RTL Direction & Align', ar: 'اتجاه النص والمحاذاة', desc: 'يضمن كتابة اللغة العربية من اليمين لليسار دون تداخل الأرقام أو الأقواس.', how: 'من مجموعة Paragraph اختر أيقونة Right-to-Left Text Direction ومحاذاة الضبط Justify.' },
      { glyph: 'H1', en: 'Styles (Heading 1/2)', ar: 'الأنماط والعناوين', desc: 'يوحد شكل العناوين في البحث ويمكّنك من إنشاء فهرس تلقائي بضغطة زر.', how: 'حدد العنوان الرئيسي ثم اختر Heading 1 من معرض الأنماط Styles.' },
      { glyph: '🔍', en: 'Find & Replace', ar: 'البحث والاستبدال', desc: 'يبحث عن كلمة في مئات الصفحات ويستبدلها بكلمة أخرى تلقائيًا.', how: 'اضغط Ctrl+H لفتح نافذة الاستبدال واكتب الكلمة القديمة والجديدة.' }
    ],
    practicalSteps: [
      'افتح مستندًا جديدًا واضغط زر اتجاه النص من اليمين لليسار (RTL) قبل البدء بالكتابة.',
      'اكتب عنوان البحث واجعل حجمه 18 ونوع الخط Cairo أو Simplified Arabic بنمط Heading 1.',
      'اكتب فقرتين وطبّق عليهما محاذاة الضبط الكامل (Justify) وتباعد أسطر 1.5.',
      'انسخ تنسيق العنوان الأول إلى العنوان الثاني باستخدام أداة Format Painter.'
    ],
    video: {
      title: 'للمبتدئين: شرح الوورد Microsoft Word من البداية للاحتراف',
      channel: 'ابن سلامه',
      videoId: '7KW7LAv2kn0',
      watchUrl: 'https://www.youtube.com/watch?v=7KW7LAv2kn0',
      embedUrl: 'https://www.youtube.com/embed/7KW7LAv2kn0'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: أي أداة في تبويب Home تُستخدم لنقل تنسيق عنوان جاهز (الخط واللون والحجم) إلى عنوان آخر بسرعة؟',
      options: ['Find & Replace', 'Format Painter (نسخ التنسيق)', 'Justify (ضبط)', 'Line Spacing'],
      correctIndex: 1,
      feedback: 'أحسنت! أداة Format Painter (أيقونة الفرشاة) تنسخ التنسيق فقط وتوفر وقتًا كبيرًا في تنسيق الأبحاث.'
    },
    summary: [
      'تبويب Home هو مركز تنسيق النصوص والفقرات والأنماط.',
      'استخدام أنماط العناوين Heading 1 و Heading 2 ضروري لبناء فهرس أبحاث احترافي.',
      'ضبط اتجاه الفقرة RTL يمنع تبعثر علامات الترقيم والأقواس مع الكلمات الإنجليزية.'
    ],
    miniQuiz: [
      { q: 'ما الاختصار المستخدم لجعل النص غامقًا (Bold) في Word؟', options: ['Ctrl + I', 'Ctrl + B', 'Ctrl + U', 'Ctrl + G'], answer: 1 },
      { q: 'لجعل أطراف الفقرة متساوية من اليمين واليسار نستخدم محاذاة:', options: ['Center', 'Align Left', 'Justify', 'Indent'], answer: 2 },
      { q: 'لإنشاء فهرس تلقائي لاحقًا يجب تنسيق العناوين باستخدام:', options: ['Styles (Heading 1, 2)', 'Text Highlight', 'Superscript', 'Bullets'], answer: 0 }
    ]
  },
  {
    id: 'word-2',
    stationId: 'word',
    order: 2,
    title: 'قائمة Insert: الجداول والصور والأشكال والرؤوس والتذييلات',
    duration: '25 دقيقة',
    objectives: [
      'إدراج الجداول وتنسيق صفوفها وأعمدتها ودمج الخلايا (Merge Cells).',
      'إدراج الصور والأشكال (Shapes) والرسوم التوضيحية SmartArt وتحديد التفاف النص.',
      'إضافة رأس وتذييل الصفحة (Header & Footer) وترقيم الصفحات.',
      'إدراج صفحة الغلاف (Cover Page) وفاصل الصفحات (Page Break).'
    ],
    illustration: 'assets/images/word-ribbon.svg',
    illustrationCaption: 'أدوات قائمة Insert لإدراج الجداول والصور والأشكال وترقيم الصفحات',
    sections: [
      {
        heading: 'أولًا: الجداول (Tables) وتنسيقها',
        body: 'من تبويب <span class="term-en">Insert</span> ثم <span class="term-en">Table</span> يمكنك تحديد عدد الصفوف والأعمدة. فور الوقوف داخل الجدول يظهر تبويبان إضافيان: <span class="term-en">Table Design</span> (لتغيير الألوان والحدود والتظليل) و<span class="term-en">Layout</span> (لإضافة أو حذف صفوف/أعمدة، ودمج الخلايا <span class="term-en">Merge Cells</span> أو تقسيمها <span class="term-en">Split Cells</span> وتوسيط النص داخل الخلية).'
      },
      {
        heading: 'ثانيًا: الصور والأشكال والتفاف النص (Wrap Text)',
        body: 'عند إدراج صورة عبر <span class="term-en">Insert -> Pictures</span> أو شكل هندسي عبر <span class="term-en">Shapes</span>، يظهر زر خيارات التخطيط <span class="term-en">Wrap Text</span>. الخيارات الأشهر هي: <span class="term-en">Square</span> (التفاف مربع حول الصورة)، و<span class="term-en">Tight</span>، و<span class="term-en">In Front of Text</span> (أمام النص لسهولة تحريك الصورة بحرية). كما يمكنك إضافة أشكال <span class="term-en">SmartArt</span> لعمل مخططات هرمية وخطوات منظمة داخل البحث.'
      },
      {
        heading: 'ثالثًا: الرأس والتذييل وترقيم الصفحات',
        body: 'لإظهار اسم البحث أو شعار الجامعة أعلى كل صفحة نستخدم <span class="term-en">Header</span>، ولإضافة رقم الصفحة أسفل كل صفحة نستخدم <span class="term-en">Footer</span> و<span class="term-en">Page Number</span>. وإذا أردت عدم ظهور الرقم على صفحة الغلاف فعّل خيار <span class="term-en">Different First Page</span>.'
      }
    ],
    ribbonTools: [
      { glyph: '⊞', en: 'Table', ar: 'إدراج جدول', desc: 'تنظيم البيانات والمقارنات في صفوف وأعمدة منسقة.', how: 'Insert > Table ثم اسحب الشبكة لتحديد عدد الأعمدة والصفوف.' },
      { glyph: '🖼️', en: 'Pictures & Wrap Text', ar: 'الصور والتفاف النص', desc: 'إضافة صور وتحديد كيفية التفاف النص حولها وتحريكها بحرية.', how: 'Insert > Pictures ثم من Picture Format اختر Wrap Text > Square.' },
      { glyph: '◇', en: 'Shapes & SmartArt', ar: 'الأشكال والمخططات الذكية', desc: 'رسم أسهم ومربعات نص ومخططات تدفق احترافية.', how: 'Insert > Shapes أو SmartArt واختر الشكل المناسب.' },
      { glyph: '📄#', en: 'Header, Footer & Page Number', ar: 'الرأس والتذييل والترقيم', desc: 'إضافة عنوان متكرر وأرقام صفحات تلقائية في المستند.', how: 'Insert > Page Number > Bottom of Page واختر موضع الرقم.' },
      { glyph: '⏎', en: 'Page Break', ar: 'فاصل صفحات', desc: 'ينقلك لبدء فصل جديد في صفحة جديدة دون الضغط على Enter مرارًا.', how: 'Insert > Page Break أو بالاختصار السريع Ctrl + Enter.' }
    ],
    practicalSteps: [
      'أدرج صفحة غلاف جاهزة عبر Insert > Cover Page واكتب عليها عنوان بحثك واسمك.',
      'في الصفحة الثانية أدرج جدولًا من 3 أعمدة و4 صفوف وادمج خلايا الصف الأول لعنوان الجدول.',
      'أدرج رقم صفحة في الأسفل (Footer) وفعّل Different First Page لإخفاء الرقم عن الغلاف.',
      'استخدم Ctrl + Enter لبدء قسم الخاتمة في صفحة مستقلة.'
    ],
    video: {
      title: 'تعلم برنامج الوورد كامل في ٤٠ دقيقة فقط - Office Word Tutorial',
      channel: 'معاذ عاطف Moaz Atef',
      videoId: 'ikUDe_O0_Qs',
      watchUrl: 'https://www.youtube.com/watch?v=ikUDe_O0_Qs',
      embedUrl: 'https://www.youtube.com/embed/ikUDe_O0_Qs'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: ما الخيار الذي تفعّله لكي لا يظهر رقم الصفحة على صفحة الغلاف الأولى؟',
      options: ['Wrap Text', 'Different First Page', 'Merge Cells', 'Page Borders'],
      correctIndex: 1,
      feedback: 'ممتاز! تفعيل Different First Page داخل أدوات الرأس والتذييل يخفي الترقيم عن الصفحة الأولى.'
    },
    summary: [
      'خاصية Wrap Text تمنحك حرية تحريك الصور بجانب النصوص.',
      'دمج الخلايا Merge Cells مفيد لعناوين الجداول الرئيسية.',
      'فاصل الصفحات Ctrl + Enter يحافظ على ثبات تنسيق الصفحات عند التعديل.'
    ],
    miniQuiz: [
      { q: 'ما الاختصار السريع لإدراج فاصل صفحات (Page Break) في Word؟', options: ['Ctrl + P', 'Ctrl + Enter', 'Alt + Enter', 'Shift + Space'], answer: 1 },
      { q: 'لتوحيد خليتين متجاورتين في جدول إلى خلية واحدة نستخدم:', options: ['Split Cells', 'Merge Cells', 'AutoFit', 'Shading'], answer: 1 },
      { q: 'أي خيار يُظهر أرقام الصفحات تلقائيًا أسفل كل صفحة؟', options: ['WordArt', 'Page Number', 'Drop Cap', 'Bookmark'], answer: 1 }
    ]
  },
  {
    id: 'word-3',
    stationId: 'word',
    order: 3,
    title: 'قائمتا Design و Layout: تصميم الصفحة والهوامش والأعمدة والفواصل',
    duration: '22 دقيقة',
    objectives: [
      'تطبيق النسق (Themes) والعلامة المائية (Watermark) وحدود الصفحة (Page Borders).',
      'ضبط إعدادات الصفحة من تبويب Layout: الهوامش (Margins) والاتجاه (Orientation) والحجم (Size).',
      'تقسيم النص إلى أعمدة صحفية (Columns) وفهم الفرق بين Page Break و Section Break.'
    ],
    illustration: 'assets/images/word-ribbon.svg',
    illustrationCaption: 'التحكم في تصميم الصفحة وهوامشها وأعمدتها عبر قائمتي Design و Layout',
    sections: [
      {
        heading: 'أولًا: قائمة التصميم (Design Tab)',
        body: 'تساعدك قائمة <span class="term-en">Design</span> على إضفاء طابع بصري موحد للمستند عبر:\n• <strong><span class="term-en">Watermark</span></strong>: لوضع علامة مائية شفافة (نص مثل "مسودة" أو شعار الجامعة) في خلفية الصفحات.\n• <strong><span class="term-en">Page Color</span></strong>: لتلوين خلفية الصفحة (مناسب للمستندات الرقمية).\n• <strong><span class="term-en">Page Borders</span></strong>: لإضافة إطار زخرفي أو رسمي حول صفحات البحث أو الشهادات.'
      },
      {
        heading: 'ثانيًا: قائمة تخطيط الصفحة (Layout Tab)',
        body: 'تحدد هذه القائمة مقاييس الورقة للطباعة:\n• <strong><span class="term-en">Margins</span> (الهوامش)</strong>: المسافة الفارغة حول النص (مثل Normal أو Narrow).\n• <strong><span class="term-en">Orientation</span> (الاتجاه)</strong>: عمودي <span class="term-en">Portrait</span> للتقارير، أو أفقي <span class="term-en">Landscape</span> للجداول العريضة.\n• <strong><span class="term-en">Size</span> (الحجم)</strong>: غالبًا <span class="term-en">A4</span> للطباعة القياسية.\n• <strong><span class="term-en">Columns</span> (الأعمدة)</strong>: تقسيم الصفحة إلى عمودين أو ثلاثة مثل المجلات.\n• <strong><span class="term-en">Section Breaks</span> (فواصل المقاطع)</strong>: تسمح لك بجعل صفحة واحدة بالعرض <span class="term-en">Landscape</span> وسط بحث عمودي، أو تغيير ترقيم الصفحات بين المقدمة والفصول!'
      }
    ],
    ribbonTools: [
      { glyph: '💧', en: 'Watermark', ar: 'العلامة المائية', desc: 'نص أو صورة شفافة في خلفية جميع الصفحات لحماية الحقوق.', how: 'Design > Watermark > Custom Watermark واكتب النص أو اختر صورة.' },
      { glyph: '⬜', en: 'Page Borders', ar: 'حدود الصفحة', desc: 'إطار خارجي أنيق للصفحة أو للفقرات.', how: 'Design > Page Borders > Box ثم اختر نمط الخط ولونه.' },
      { glyph: '📏', en: 'Margins & Size', ar: 'الهوامش وحجم الورق', desc: 'ضبط أبعاد الصفحة لتناسب الطباعة على ورق A4.', how: 'Layout > Size > A4 ثم Layout > Margins > Normal.' },
      { glyph: '🔄', en: 'Orientation', ar: 'اتجاه الصفحة', desc: 'التحويل بين العرض العمودي Portrait والأفقي Landscape.', how: 'Layout > Orientation واختر Portrait أو Landscape.' },
      { glyph: '⫼', en: 'Section Break', ar: 'فاصل مقاطع', desc: 'يفصل المستند إلى أقسام مستقلة في الاتجاه والترقيم والرأس والتذييل.', how: 'Layout > Breaks > Next Page (تحت Section Breaks).' }
    ],
    practicalSteps: [
      'افتح تبويب Layout واضبط حجم الورق إلى A4 والهوامش إلى Normal.',
      'من تبويب Design أضف علامة مائية باسم "أكاديمية المهارات الرقمية" وإطار صفحة رفيع.',
      'حدد فقرة من المقال وقسّمها إلى عمودين عبر Layout > Columns > Two.',
      'أدرج Section Break (Next Page) واجعل الصفحة الجديدة بالاتجاه الأفقي Landscape لجدول عريض.'
    ],
    video: {
      title: 'كورس فى فيديو واحد: شرح برنامج الوورد Word بالكامل',
      channel: 'نبذة ابداعية',
      videoId: 'hhUOPsGnq_0',
      watchUrl: 'https://www.youtube.com/watch?v=hhUOPsGnq_0',
      embedUrl: 'https://www.youtube.com/embed/hhUOPsGnq_0'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: إذا أردت جعل الصفحة رقم 4 فقط بالاتجاه الأفقي (Landscape) وباقي البحث عموديًا (Portrait)، ماذا يجب أن تدرج قبلها وبعدها؟',
      options: ['Page Break', 'Section Break (Next Page)', 'Watermark', 'Bookmark'],
      correctIndex: 1,
      feedback: 'إجابة دقيقة! فواصل المقاطع (Section Breaks) تفصل خصائص تخطيط كل قسم عن الآخر.'
    },
    summary: [
      'قائمة Design مسؤولة عن المظهر العام: النسق، العلامة المائية، حدود الصفحة.',
      'قائمة Layout تتحكم في الهوامش، حجم الورق A4، الاتجاه، الأعمدة، وفواصل المقاطع.',
      'Section Break أداة احترافية للتحكم المستقل في ترقيم واتجاه أجزاء البحث.'
    ],
    miniQuiz: [
      { q: 'أي تبويب يحتوي على خيار إضافة العلامة المائية (Watermark)؟', options: ['Home', 'Design', 'View', 'Review'], answer: 1 },
      { q: 'المقاس القياسي الأكثر استخدامًا لورق الطباعة في الأبحاث العربية هو:', options: ['Letter', 'A4', 'A5', 'Legal'], answer: 1 },
      { q: 'لتقسيم نص صفحة إلى عمودين مثل الصحف نستخدم أداة Columns من قائمة:', options: ['Insert', 'Layout', 'References', 'Review'], answer: 1 }
    ]
  },
  {
    id: 'word-4',
    stationId: 'word',
    order: 4,
    title: 'قوائم References و Review و View: الفهارس والمراجع والتدقيق وطرق العرض',
    duration: '24 دقيقة',
    objectives: [
      'إنشاء جدول المحتويات التلقائي (Table of Contents) وإدراج الحواشي السفلية (Footnotes).',
      'إدارة المراجع والاقتباسات الأكاديمية (Citations & Bibliography).',
      'استخدام أدوات Review: التدقيق الإملائي، التعليقات (Comments)، وتتبع التغييرات (Track Changes).',
      'التبديل بين طرق عرض المستند في View وتفعيل المسطرة (Ruler) وجزء التنقل (Navigation Pane).'
    ],
    illustration: 'assets/images/word-ribbon.svg',
    illustrationCaption: 'إعداد الفهارس الآلية والحواشي السفلية والمراجعة الجماعية للمستندات',
    sections: [
      {
        heading: 'أولًا: قائمة المراجع (References Tab)',
        body: 'هي القلب البحثي لبرنامج Word:\n• <strong><span class="term-en">Table of Contents</span></strong>: ينشئ فهرسًا آليًا بأرقام الصفحات اعتمادًا على أنماط <span class="term-en">Heading 1, 2</span>، ومع كل تعديل تضغط <span class="term-en">Update Table</span> فيتحدث تلقائيًا!\n• <strong><span class="term-en">Insert Footnote</span></strong>: لإدراج حاشية سفلية مرقمة أسفل الصفحة لتوضيح مصدر أو مصطلح.\n• <strong><span class="term-en">Insert Citation & Bibliography</span></strong>: لتوثيق الكتب والمواقع وإدراج قائمة المراجع النهائية بنظام APA أو غيره.'
      },
      {
        heading: 'ثانيًا: قائمة المراجعة (Review Tab)',
        body: 'تُستخدم عند مراجعة البحث مع المشرف أو فريق العمل:\n• <strong><span class="term-en">Spelling & Grammar</span> (F7)</strong>: فحص الأخطاء الإملائية والنحوية.\n• <strong><span class="term-en">New Comment</span></strong>: كتابة ملاحظات على فقرة دون تعديل نصها الأصلي.\n• <strong><span class="term-en">Track Changes</span></strong>: تسجيل كل إضافة أو حذف باللون الأحمر ليتمكن الكاتب من قبولها أو رفضها.'
      },
      {
        heading: 'ثالثًا: قائمة العرض (View Tab)',
        body: 'تتيح لك اختيار وضع القراءة <span class="term-en">Read Mode</span> أو تخطيط الطباعة <span class="term-en">Print Layout</span> (الوضع الافتراضي)، وإظهار المسطرة <span class="term-en">Ruler</span>، وجزء التنقل <span class="term-en">Navigation Pane</span> للقفز بين فصول البحث بضغطة واحدة.'
      }
    ],
    ribbonTools: [
      { glyph: '📑', en: 'Table of Contents', ar: 'جدول المحتويات التلقائي', desc: 'يبني فهرس البحث وأرقام صفحاته أوتوماتيكيًا من أنماط العناوين.', how: 'References > Table of Contents > Automatic Table 1.' },
      { glyph: '¹ₙ', en: 'Insert Footnote', ar: 'إدراج حاشية سفلية', desc: 'يضع رقمًا فوق الكلمة ويربطه بهامش توضيحي أسفل نفس الصفحة.', how: 'قف بعد الكلمة واضغط References > Insert Footnote (أو Ctrl+Alt+F).' },
      { glyph: '💬', en: 'New Comment & Track Changes', ar: 'التعليقات وتتبع التغييرات', desc: 'مراجعة الأبحاث جماعيًا ومراقبة كل تعديل يطرأ على الملف.', how: 'Review > Track Changes لتشغيل التتبع، وNew Comment لإضافة ملاحظة.' },
      { glyph: '🧭', en: 'Navigation Pane & Ruler', ar: 'جزء التنقل والمسطرة', desc: 'يعرض شجرة العناوين الجانبية والمسطرة لضبط الهوامش والجدولة.', how: 'View > ضع علامة صح على Ruler و Navigation Pane.' }
    ],
    practicalSteps: [
      'تأكد من تطبيق Heading 1 على 3 عناوين رئيسية في مستندك.',
      'انتقل إلى بداية المستند واختر References > Table of Contents لإدراج الفهرس التلقائي.',
      'أدرج حاشية سفلية (Insert Footnote) تشرح مصطلح "التحول الرقمي".',
      'من تبويب Review أضف تعليقًا على الفقرة الأولى، ومن View فعّل Ruler و Navigation Pane.'
    ],
    video: {
      title: 'للمبتدئين: شرح الوورد Microsoft Word من البداية للاحتراف (الفهارس والحواشي)',
      channel: 'ابن سلامه',
      videoId: '7KW7LAv2kn0',
      watchUrl: 'https://www.youtube.com/watch?v=7KW7LAv2kn0',
      embedUrl: 'https://www.youtube.com/embed/7KW7LAv2kn0'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: قمت بتعديل البحث وزادت الصفحات، كيف تحدّث أرقام الصفحات داخل الفهرس التلقائي؟',
      options: ['حذفه وإعادة كتابته يدويًا', 'الضغط على Update Table > Update entire table', 'استخدام Find & Replace', 'الضغط على Print Layout'],
      correctIndex: 1,
      feedback: 'رائع! الضغط على Update Table يحدث جميع أرقام الصفحات والعناوين في ثانية واحدة.'
    },
    summary: [
      'References يوفر فهرسًا تلقائيًا وحواشي سفلية وقائمة مراجع منظمة.',
      'Review مثالي للتصحيح الإملائي والتعليقات وتتبع تعديلات المشرفين.',
      'View يسهّل التنقل في المستندات الطويلة عبر Navigation Pane.'
    ],
    miniQuiz: [
      { q: 'ما وظيفة أداة Track Changes في قائمة Review؟', options: ['ترجمة المستند', 'تسجيل كل تعديل وإضافة وحذف للمراجعة', 'حماية الملف بكلمة مرور', 'تغيير لون الصفحة'], answer: 1 },
      { q: 'لإدراج هامش سفلي (حاشية) لتوثيق مصدر في أسفل الصفحة نستخدم:', options: ['Insert Footnote', 'Insert Caption', 'Page Break', 'Header'], answer: 0 },
      { q: 'لإظهار خريطة عناوين البحث في الجانب للتنقل السريع نفعّل من View:', options: ['Gridlines', 'Navigation Pane', 'Macros', 'Split'], answer: 1 }
    ]
  },
  {
    id: 'word-5',
    stationId: 'word',
    order: 5,
    title: 'الطباعة والاختصارات والمشروع العملي: إنشاء بحث متكامل ومنسق',
    duration: '30 دقيقة',
    objectives: [
      'إتقان إعدادات الطباعة وحفظ المستند بصيغة PDF عبر قائمة File.',
      'تطبيق أهم اختصارات لوحة المفاتيح في Word لرفع سرعة الإنجاز.',
      'تنفيذ المشروع العملي: بناء بحث أكاديمي متكامل منسق من الغلاف إلى المراجع.'
    ],
    illustration: 'assets/images/word-ribbon.svg',
    illustrationCaption: 'مواصفات البحث الأكاديمي المتكامل والطباعة والتصدير بصيغة PDF',
    sections: [
      {
        heading: 'أولًا: الطباعة والتصدير بصيغة PDF',
        body: 'من قائمة <span class="term-en">File -> Print</span> (أو <span class="term-en">Ctrl + P</span>) تظهر المعاينة قبل الطباعة <span class="term-en">Print Preview</span>. يمكنك تحديد عدد النسخ، وطباعة صفحات محددة (مثل <span class="term-en">1-3, 5</span>)، واختيار الطباعة على وجه واحد أو وجهين. ولحفظ البحث بشكل لا يتغير تنسيقه عند إرساله عبر الإنترنت اختر <span class="term-en">File -> Export -> Create PDF</span> أو <span class="term-en">Save As -> PDF</span>.'
      },
      {
        heading: 'ثانيًا: أهم اختصارات Microsoft Word',
        body: '• <span class="kbd">Ctrl + N</span> مستند جديد | <span class="kbd">Ctrl + S</span> حفظ | <span class="kbd">Ctrl + P</span> طباعة\n• <span class="kbd">Ctrl + B / I / U</span> غامق / مائل / تسطير\n• <span class="kbd">Ctrl + E / R / L / J</span> توسيط / محاذاة يمين / يسار / ضبط كامل\n• <span class="kbd">Ctrl + F</span> بحث | <span class="kbd">Ctrl + H</span> استبدال | <span class="kbd">Ctrl + Enter</span> صفحة جديدة'
      },
      {
        heading: 'ثالثًا: المشروع العملي — إنشاء بحث متكامل ومنسق',
        body: 'المطلوب تنفيذه في المعمل الرقمي أو على جهازك:\n1) صفحة غلاف تحتوي على عنوان البحث واسم الطالب والجهة.\n2) فهرس محتويات تلقائي مبني على <span class="term-en">Heading 1</span>.\n3) مقدمة وموضوع مقسّم لعنوانين رئيسيين مع جدول مقارنة وصورة بالتفاف نص <span class="term-en">Square</span>.\n4) حاشية سفلية واحدة على الأقل + ترقيم صفحات مخفي عن الغلاف + علامة مائية خفيفة.\n5) حفظ نسخة قابلة للتعديل <span class="term-en">.docx</span> ونسخة جاهزة للطباعة <span class="term-en">.pdf</span>.'
      }
    ],
    ribbonTools: [
      { glyph: '🖨️', en: 'Print Preview (Ctrl+P)', ar: 'معاينة وطباعة', desc: 'مراجعة شكل الصفحات والهوامش وتحديد نطاق الصفحات قبل الطباعة.', how: 'اضغط Ctrl + P واضبط الطابعة ونطاق الصفحات.' },
      { glyph: '📕', en: 'Export to PDF', ar: 'تصدير إلى PDF', desc: 'يحفظ البحث بصيغة ثابتة لا يتغير تنسيقها على أي جهاز.', how: 'File > Save As > اختر نوع الملف PDF.' },
      { glyph: '⌨️', en: 'Ctrl + E / J / R', ar: 'اختصارات المحاذاة', desc: 'توسيط العنوان بـ Ctrl+E وضبط الفقرة بـ Ctrl+J في لحظة.', how: 'حدد الفقرة واضغط Ctrl+J للضبط أو Ctrl+E للتوسيط.' }
    ],
    practicalSteps: [
      'افتح المعمل الرقمي (تبويب Word) لتجربة تنسيق البحث التفاعلي وتقييمه فورًا.',
      'طبّق العناوين بأنماط موحدة، أدرج جدولًا ورأس صفحة، وتحقق من المعاينة.',
      'جرّب اختصارات Ctrl+B و Ctrl+E و Ctrl+S أثناء كتابة البحث.'
    ],
    video: {
      title: 'تعلم برنامج الوورد كامل في ٤٠ دقيقة فقط (الطباعة وPDF)',
      channel: 'معاذ عاطف Moaz Atef',
      videoId: 'ikUDe_O0_Qs',
      watchUrl: 'https://www.youtube.com/watch?v=ikUDe_O0_Qs',
      embedUrl: 'https://www.youtube.com/embed/ikUDe_O0_Qs'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: ما أفضل صيغة لحفظ البحث العلمي قبل إرساله للطباعة لضمان عدم تغير أماكن الجداول والخطوط؟',
      options: ['.txt', '.pdf', '.bmp', '.wav'],
      correctIndex: 1,
      feedback: 'صحيح تمامًا! صيغة PDF تحافظ على الخطوط والهوامش والجداول كما هي على جميع الأجهزة.'
    },
    summary: [
      'المعاينة قبل الطباعة Ctrl+P تمنع إهدار الورق وتكشف أخطاء الترحيل.',
      'حفظ نسخة PDF يحمي تنسيق بحثك على الهواتف والطابعات المختلفة.',
      'تطبيق المشروع العملي يجمع مهارات Home و Insert و Design و Layout و References معًا.'
    ],
    miniQuiz: [
      { q: 'ما الاختصار المستخدم لفتح نافذة الطباعة في Word؟', options: ['Ctrl + S', 'Ctrl + P', 'Ctrl + O', 'Ctrl + F'], answer: 1 },
      { q: 'ما الاختصار المستخدم لتوسيط العنوان (Center)؟', options: ['Ctrl + C', 'Ctrl + E', 'Ctrl + M', 'Ctrl + T'], answer: 1 },
      { q: 'أول خطوة قبل إرسال البحث للطباعة هي:', options: ['حذف الفهرس', 'معاينة الصفحات Print Preview وحفظ نسخة PDF', 'تحويله إلى جدول', 'إغلاق المسطرة'], answer: 1 }
    ]
  }
];

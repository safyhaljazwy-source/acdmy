window.DSA = window.DSA || {};
window.DSA.DATA = window.DSA.DATA || {};

window.DSA.DATA.pptLessons = [
  {
    id: 'ppt-1',
    stationId: 'powerpoint',
    order: 1,
    title: 'واجهة PowerPoint وإنشاء الشرائح والتخطيطات والتصميمات والقوالب',
    duration: '24 دقيقة',
    objectives: [
      'التعرف على واجهة PowerPoint: جزء الشرائح المصغرة، مساحة العمل، وملاحظات المتحدث.',
      'إضافة شرائح جديدة واختيار التخطيط المناسب (Slide Layout) وتكرار الشرائح.',
      'تطبيق القوالب الجاهزة والسمات (Themes) وتعديل ألوانها وأحجام الشرائح (16:9).'
    ],
    illustration: 'assets/images/ppt-slide.svg',
    illustrationCaption: 'واجهة برنامج PowerPoint ومنطقة الشرائح المصغرة والشريحة الرئيسية',
    sections: [
      {
        heading: 'أولًا: واجهة PowerPoint ومكونات الشريحة',
        body: 'يُعد <span class="term-en">Microsoft PowerPoint</span> الأداة الاحترافية لصناعة العروض التقديمية للمحاضرات والمشاريع والشركات. تتكون الواجهة من: <strong>جزء الشرائح المصغرة <span class="term-en">Slides Pane</span></strong> على اليسار/اليمين، و<strong>منطقة تصميم الشريحة <span class="term-en">Slide Canvas</span></strong> في المنتصف، و<strong>ملاحظات المتحدث <span class="term-en">Speaker Notes</span></strong> في الأسفل لتكتب فيها ما ستقوله دون أن يظهر للجمهور أثناء العرض!'
      },
      {
        heading: 'ثانيًا: التخطيطات (Layouts) والتصميمات (Design) والقوالب',
        body: 'عند الضغط على <span class="term-en">New Slide</span> (أو <span class="term-en">Ctrl + M</span>) اختر التخطيط المناسب لمحتوى الشريحة مثل: <span class="term-en">Title Slide</span> لشريحة الغلاف، و<span class="term-en">Title and Content</span> للنقاط والصور، و<span class="term-en">Two Content</span> للمقارنات. ومن تبويب <span class="term-en">Design</span> يمكنك اختيار سمة <span class="term-en">Theme</span> موحدة وألوانها <span class="term-en">Variants</span>، أو الاستفادة من <span class="term-en">Designer (Design Ideas)</span> لتنسيق الشريحة تلقائيًا بلمسة عصرية.'
      }
    ],
    ribbonTools: [
      { glyph: '➕📄', en: 'New Slide (Ctrl+M)', ar: 'شريحة جديدة', desc: 'إضافة شريحة جديدة مع اختيار التخطيط المناسب للمحتوى.', how: 'Home > New Slide أو اضغط Ctrl + M.' },
      { glyph: '🧩', en: 'Slide Layout', ar: 'تخطيط الشريحة', desc: 'تغيير توزيع مربعات العنوان والمحتوى داخل الشريحة الحالية.', how: 'Home > Layout واختر التخطيط مثل Comparison أو Title Only.' },
      { glyph: '🎨', en: 'Themes & Variants', ar: 'السمات والألوان', desc: 'تطبيق تصميم متناسق من حيث الخلفية والخطوط والألوان على كل الشرائح.', how: 'Design > اختر Theme ثم عدّل اللون من Variants.' },
      { glyph: '📐', en: 'Slide Size (16:9)', ar: 'أبعاد الشريحة', desc: 'ضبط مقاس الشريحة للشاشات العريضة Widescreen 16:9.', how: 'Design > Slide Size > Widescreen (16:9).' }
    ],
    practicalSteps: [
      'أنشئ عرضًا جديدًا وتأكد أن مقاس الشريحة Widescreen 16:9 من تبويب Design.',
      'اختر سمة تصميم (Theme) هادئة وأضف 3 شرائح بتخطيطات مختلفة (Title Slide, Title and Content, Two Content).',
      'اكتب في شريحة الغلاف عنوان العرض واسمك، وأضف ملاحظات المتحدث في الأسفل.'
    ],
    video: {
      title: 'شرح برنامج بوربوينت كامل بكل سهولة - How to use PowerPoint 2024',
      channel: 'جيل تكس - Geel Techs',
      videoId: 'wrNC2GyUtIU',
      watchUrl: 'https://www.youtube.com/watch?v=wrNC2GyUtIU',
      embedUrl: 'https://www.youtube.com/embed/wrNC2GyUtIU'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: ما الاختصار السريع لإضافة شريحة جديدة في PowerPoint؟',
      options: ['Ctrl + N', 'Ctrl + M', 'Ctrl + S', 'F5'],
      correctIndex: 1,
      feedback: 'ممتاز! Ctrl + N ينشئ ملف عرض جديدًا بالكامل، بينما Ctrl + M يضيف شريحة جديدة داخل العرض الحالي.'
    },
    summary: [
      'توحيد السمة (Theme) يحافظ على تناسق العرض التقديمي.',
      'ملاحظات المتحدث (Notes) تساعدك في الإلقاء دون تشتيت الجمهور بنصوص طويلة على الشريحة.',
      'القاعدة الذهبية: شريحة واضحة بنقاط مركزة أفضل من فقرات طويلة.'
    ],
    miniQuiz: [
      { q: 'ما الاختصار المستخدم لإضافة شريحة جديدة داخل نفس العرض؟', options: ['Ctrl + M', 'Ctrl + N', 'Ctrl + D', 'Ctrl + L'], answer: 0 },
      { q: 'من أي تبويب نغيّر السمة اللونية (Theme) وخلفية الشرائح؟', options: ['Insert', 'Design', 'Review', 'Slide Show'], answer: 1 },
      { q: 'أين يكتب المحاضر نقاط التذكير الخاصة به بحيث لا تظهر للجمهور؟', options: ['Slide Title', 'Speaker Notes', 'Footer', 'Slide Master'], answer: 1 }
    ]
  },
  {
    id: 'ppt-2',
    stationId: 'powerpoint',
    order: 2,
    title: 'تنسيق النصوص والصور والأيقونات والجداول والمخططات',
    duration: '25 دقيقة',
    objectives: [
      'تنسيق النصوص داخل مربعات النص والأشكال وجعل الخطوط مقروءة من مسافة.',
      'إدراج الصور والأيقونات (Icons) وقص الصور بأشكال هندسية (Crop to Shape).',
      'إضافة الجداول والمخططات البيانية (Charts) ورسوم SmartArt لتبسيط المعلومات.'
    ],
    illustration: 'assets/images/ppt-slide.svg',
    illustrationCaption: 'إثراء الشرائح بالصور والأيقونات والجداول والمخططات البيانية',
    sections: [
      {
        heading: 'أولًا: تنسيق النصوص والصور والأيقونات',
        body: 'في PowerPoint يجب ألا تقل أحجام الخطوط عن <strong>24 نقطة</strong> للنصوص و<strong>36 نقطة</strong> للعناوين. من <span class="term-en">Insert -> Icons</span> يمكنك إدراج أيقونات متجهة عالية الدقة وتغيير ألوانها مثل الأشكال تمامًا! وعند إدراج صورة يمكنك قصها داخل دائرة أو شكل هندسي عبر <span class="term-en">Picture Format -> Crop -> Crop to Shape</span>، وإزالة خلفيتها عبر <span class="term-en">Remove Background</span>.'
      },
      {
        heading: 'ثانيًا: الجداول والمخططات وSmartArt',
        body: 'لتحويل قائمة نقاط مملة إلى رسم جذاب استخدم <span class="term-en">Home -> Convert to SmartArt</span>. كما يمكنك إدراج <span class="term-en">Insert -> Table</span> للمقارنات و<span class="term-en">Insert -> Chart</span> لإدراج مخططات أعمدة أو دائرية (Pie Chart) تعرض النسب والأرقام بصريًا بوضوح.'
      }
    ],
    ribbonTools: [
      { glyph: '⭐', en: 'Icons', ar: 'إدراج أيقونات', desc: 'مكتبة أيقونات متجهة قابلة للتلوين والتكبير بدون تشويش.', how: 'Insert > Icons ثم ابحث عن الأيقونة وأدرجها.' },
      { glyph: '✂️', en: 'Crop to Shape', ar: 'قص الصورة لشكل', desc: 'يحوّل الصورة المستطيلة إلى دائرة أو سداسي أو نجمة بضغطة زر.', how: 'حدد الصورة > Picture Format > Crop > Crop to Shape.' },
      { glyph: '📊', en: 'Charts & SmartArt', ar: 'المخططات والرسوم الذكية', desc: 'تمثيل البيانات الرقمية والخطوات المتسلسلة بصريًا.', how: 'Insert > Chart أو Insert > SmartArt.' },
      { glyph: '▦', en: 'Align & Distribute', ar: 'محاذاة وتوزيع العناصر', desc: 'ترتيب الصور والأشكال على خط واحد وبمسافات متساوية.', how: 'حدد العناصر > Shape Format > Align > Distribute Horizontally.' }
    ],
    practicalSteps: [
      'أضف شريحة بعنوان "إنجازاتنا" وأدرج فيها 3 أيقونات متناسقة مع نصوص قصيرة.',
      'أدرج صورة وطبّق عليها Crop to Shape (دائرة) مع حدود بيضاء.',
      'أدرج مخططًا بيانيًا (Column Chart) يوضح مقارنة بسيطة بين 3 قيم.'
    ],
    video: {
      title: 'اتعلم باور بوينت من الصفر - تنسيق الشرائح والعناصر',
      channel: 'Mohamed Al Assaal - اتعلم مع العسال',
      videoId: 'xQf5P6GMeEA',
      watchUrl: 'https://www.youtube.com/watch?v=xQf5P6GMeEA',
      embedUrl: 'https://www.youtube.com/embed/xQf5P6GMeEA'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: ما الأداة التي تحوّل قائمة نصية عادية إلى رسم بياني تفاعلي بخطوات منظمة بضغطة واحدة؟',
      options: ['Convert to SmartArt', 'Slide Sorter', 'Format Painter', 'Eyedropper'],
      correctIndex: 0,
      feedback: 'إجابة صحيحة! أداة Convert to SmartArt تحوّل النقاط النصية فورًا إلى رسوم توضيحية جذابة.'
    },
    summary: [
      'الأيقونات والرسوم البصرية تقلل الازدحام النصي وتجذب انتباه الجمهور.',
      'أداة Align تضمن اصطفاف العناصر باحترافية هندسية.',
      'المخططات Charts أفضل طريقة لعرض الأرقام والنسب في العروض.'
    ],
    miniQuiz: [
      { q: 'ما الأداة المستخدمة لتحويل صورة مربعة إلى شكل دائري؟', options: ['Remove Background', 'Crop to Shape', 'Compress Pictures', 'Artistic Effects'], answer: 1 },
      { q: 'لإدراج أيقونة متجهة يمكن تغيير لونها نذهب إلى تبويب:', options: ['Transitions', 'Insert', 'View', 'Slide Show'], answer: 1 },
      { q: 'لتوزيع 3 مربعات بمسافات متساوية أفقيًا نستخدم قائمة:', options: ['Align > Distribute Horizontally', 'Group', 'Rotate', 'Bring Forward'], answer: 0 }
    ]
  },
  {
    id: 'ppt-3',
    stationId: 'powerpoint',
    order: 3,
    title: 'الانتقالات والحركات وإضافة الصوت والفيديو',
    duration: '24 دقيقة',
    objectives: [
      'التمييز الدقيق بين الانتقالات (Transitions) والحركات (Animations).',
      'تطبيق انتقال Morph الاحترافي وضبط مدة الانتقال وتفعيله على كل الشرائح.',
      'إضافة حركات الدخول والتأكيد والخروج وترتيبها عبر Animation Pane.',
      'إدراج مقاطع الصوت والفيديو وضبط تشغيلها التلقائي أو عند النقر.'
    ],
    illustration: 'assets/images/ppt-slide.svg',
    illustrationCaption: 'الفرق بين انتقالات الشرائح (Transitions) وحركات العناصر (Animations)',
    sections: [
      {
        heading: 'أولًا: الانتقالات (Transitions) مقابل الحركات (Animations)',
        body: '• <strong>الانتقالات <span class="term-en">Transitions</span></strong>: هي المؤثرات البصرية التي تحدث <strong>عند الانتقال من شريحة إلى شريحة أخرى</strong> (مثل <span class="term-en">Fade, Push, Morph</span>). يمكنك ضبط مدتها <span class="term-en">Duration</span> وتطبيقها على كل الشرائح عبر <span class="term-en">Apply To All</span>.\n• <strong>الحركات <span class="term-en">Animations</span></strong>: هي المؤثرات المطبّقة على <strong>عناصر الشريحة نفسها</strong> (نص، صورة، شكل) وتنقسم إلى: دخول <span class="term-en">Entrance</span> (أخضر)، وتأكيد <span class="term-en">Emphasis</span> (أصفر)، وخروج <span class="term-en">Exit</span> (أحمر)، ومسارات الحركة <span class="term-en">Motion Paths</span>.'
      },
      {
        heading: 'ثانيًا: جزء الحركة (Animation Pane) وإدراج الصوت والفيديو',
        body: 'لإظهار النقاط واحدة تلو الأخرى أثناء الشرح، استخدم <span class="term-en">Animation Pane</span> لتحديد ترتيب الحركة وتوقيتها (<span class="term-en">On Click</span> أو <span class="term-en">With Previous</span> أو <span class="term-en">After Previous</span>). ولإدراج وسائط متعددة اذهب إلى <span class="term-en">Insert -> Video / Audio</span> ثم اضبط خيار <span class="term-en">Start: Automatically</span> من تبويب <span class="term-en">Playback</span>.'
      }
    ],
    ribbonTools: [
      { glyph: '🎞️', en: 'Transitions (Morph / Fade)', ar: 'انتقالات الشرائح', desc: 'حركة الانتقال بين الشريحة الحالية والتالية؛ Morph يصنع حركة سينمائية سلسة.', how: 'Transitions > اختر Morph أو Fade واضبط Duration.' },
      { glyph: '✨', en: 'Animations', ar: 'حركات العناصر', desc: 'تحريك العناوين والصور عند الظهور أو الخروج.', how: 'حدد العنصر > Animations > اختر حركة دخول مثل Fly In أو Fade.' },
      { glyph: '📋', en: 'Animation Pane', ar: 'جزء الحركة', desc: 'لوحة تحكم جانبية لترتيب وتأخير وتوقيت جميع حركات الشريحة.', how: 'Animations > Animation Pane.' },
      { glyph: '🎬', en: 'Audio & Video', ar: 'الصوت والفيديو', desc: 'تضمين مقطع فيديو توضيحي أو صوت خلفية وتشغيله عبر الشرائح.', how: 'Insert > Video أو Audio ثم من Playback اضبط Play Across Slides.' }
    ],
    practicalSteps: [
      'طبّق انتقال Fade على الشرائح واضبط مدته إلى 0.75 ثانية.',
      'أضف حركة دخول Fly In لعناصر الشريحة الثانية وافتح Animation Pane لترتيب ظهورها بالتسلسل.',
      'تدرّب على استخدام حركة واحدة هادئة بدل الإكثار من الحركات المشتتة.'
    ],
    video: {
      title: 'شريط الأدوات وتبويبات PowerPoint - الشرح العملي',
      channel: 'IGY Apps Education',
      videoId: 'E1hUgS4PfPk',
      watchUrl: 'https://www.youtube.com/watch?v=E1hUgS4PfPk',
      embedUrl: 'https://www.youtube.com/embed/E1hUgS4PfPk'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: أي تبويب مسؤول عن تحريك عنوان أو صورة واحدة داخل الشريحة؟',
      options: ['Transitions', 'Animations', 'Design', 'View'],
      correctIndex: 1,
      feedback: 'صحيح! تبويب Animations يتحكم بحركة العناصر داخل الشريحة، أما Transitions فلحركة الشريحة كاملة.'
    },
    summary: [
      'Transitions = الانتقال بين الشرائح، Animations = حركة العناصر داخل الشريحة.',
      'انتقال Morph من أقوى الأدوات الحديثة لربط العناصر بصريًا بين شريحتين.',
      'Animation Pane يمنحك تحكمًا دقيقًا في توقيت وترتيب الظهور.'
    ],
    miniQuiz: [
      { q: 'الحركات ذات اللون الأخضر في قائمة Animations تشير إلى:', options: ['حركات الخروج Exit', 'حركات الدخول Entrance', 'التأكيد Emphasis', 'الانتقالات'], answer: 1 },
      { q: 'لتطبيق نفس الانتقال على جميع الشرائح مرة واحدة نضغط:', options: ['Preview', 'Apply To All', 'After Previous', 'Rehearse'], answer: 1 },
      { q: 'لجعل الصوت يستمر في العمل عبر كل الشرائح من تبويب Playback نختار:', options: ['Mute', 'Trim Audio', 'Play Across Slides', 'Fade Out'], answer: 2 }
    ]
  },
  {
    id: 'ppt-4',
    stationId: 'powerpoint',
    order: 4,
    title: 'تشغيل العروض التقديمية والاختصارات والمشروع العملي (5 شرائح فأكثر)',
    duration: '26 دقيقة',
    objectives: [
      'تشغيل العرض بملء الشاشة من البداية (F5) أو من الشريحة الحالية (Shift+F5).',
      'استخدام وضع مقدم العرض (Presenter View) وأدوات الليزر والقلم أثناء العرض.',
      'إتقان اختصارات PowerPoint وحفظ العرض بصيغ PDF أو فيديو MP4.',
      'تنفيذ المشروع العملي: إنشاء عرض تقديمي احترافي من 5 شرائح أو أكثر.'
    ],
    illustration: 'assets/images/ppt-slide.svg',
    illustrationCaption: 'تشغيل العرض التقديمي واختصارات لوحة المفاتيح ومعايير المشروع العملي',
    sections: [
      {
        heading: 'أولًا: تشغيل العرض (Slide Show) ووضع مقدم العرض',
        body: 'لبدء العرض أمام الجمهور اضغط <span class="kbd">F5</span> (من أول شريحة) أو <span class="kbd">Shift + F5</span> (من الشريحة الحالية). أثناء العرض اضغط <span class="kbd">B</span> لتعتيم الشاشة مؤقتًا باللون الأسود لجذب الانتباه إليك، أو <span class="kbd">Ctrl + L</span> لتفعيل مؤشر الليزر، أو <span class="kbd">Ctrl + P</span> للرسم بالقلم. وعند توصيل جهاز عرض (Data Show) يتيح لك <span class="term-en">Presenter View</span> رؤية ملاحظاتك والشريحة التالية بينما يرى الجمهور الشريحة الحالية فقط!'
      },
      {
        heading: 'ثانيًا: أهم اختصارات PowerPoint',
        body: '• <span class="kbd">Ctrl + M</span> شريحة جديدة | <span class="kbd">Ctrl + D</span> تكرار شريحة أو عنصر\n• <span class="kbd">Ctrl + G</span> تجميع العناصر <span class="term-en">Group</span> | <span class="kbd">F5</span> تشغيل العرض | <span class="kbd">Esc</span> إنهاء العرض'
      },
      {
        heading: 'ثالثًا: المشروع العملي — إنشاء عرض تقديمي من 5 شرائح أو أكثر',
        body: 'أنشئ في المعمل الرقمي عرضًا بعنوان <strong>"مهارات المستقبل الرقمي"</strong> يتكون من 5 شرائح متكاملة:\n1) شريحة الغلاف (عنوان + اسم الطالب).\n2) شريحة الأهداف (3 نقاط مركزة مع أيقونات).\n3) شريحة مقارنة أو جدول.\n4) شريحة إحصائيات أو رسم بياني.\n5) شريحة الخاتمة والأسئلة، مع إضافة انتقال وحركة لكل شريحة ومعاينة العرض.'
      }
    ],
    ribbonTools: [
      { glyph: '▶ F5', en: 'From Beginning (F5)', ar: 'بدء العرض من البداية', desc: 'يعرض الشرائح بملء الشاشة مع الانتقالات والحركات.', how: 'اضغط F5 أو اختر Slide Show > From Beginning.' },
      { glyph: '⏯️', en: 'From Current Slide', ar: 'من الشريحة الحالية', desc: 'يختبر الشريحة التي تصممها الآن مباشرة.', how: 'اضغط Shift + F5.' },
      { glyph: '🔗', en: 'Group (Ctrl+G)', ar: 'تجميع العناصر', desc: 'يدمج عدة أشكال وأيقونات في كتلة واحدة تتحرك معًا.', how: 'حدد العناصر بـ Ctrl ثم اضغط Ctrl + G.' },
      { glyph: '🎥', en: 'Export as Video / PDF', ar: 'تصدير كفيديو أو PDF', desc: 'تحويل العرض إلى فيديو MP4 أو ملف PDF للمشاركة.', how: 'File > Export > Create a Video أو Create PDF.' }
    ],
    practicalSteps: [
      'افتح المعمل الرقمي الخاص بـ PowerPoint وأنشئ 5 شرائح متناسقة.',
      'اختر انتقالًا وحركة لكل شريحة ثم شغّل العرض في وضع المعاينة الكاملة.',
      'جرّب تكرار عنصر بالاختصار Ctrl + D وتجميع عناصر بـ Ctrl + G.'
    ],
    video: {
      title: 'أهم اختصارات PowerPoint لتسريع العمل',
      channel: 'Ayman Gabr',
      videoId: 'plLP6QszBaQ',
      watchUrl: 'https://www.youtube.com/watch?v=plLP6QszBaQ',
      embedUrl: 'https://www.youtube.com/embed/plLP6QszBaQ'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: ما الاختصار المستخدم لبدء العرض التقديمي من الشريحة الحالية مباشرة؟',
      options: ['F5', 'Shift + F5', 'Ctrl + M', 'Alt + F4'],
      correctIndex: 1,
      feedback: 'أحسنت! Shift + F5 يبدأ العرض من الشريحة الحالية، بينما F5 يبدأ من الشريحة الأولى.'
    },
    summary: [
      'F5 يبدأ العرض من الأول، وShift+F5 من الشريحة الحالية، وB يعتّم الشاشة.',
      'تجميع العناصر Ctrl+G وتكرارها Ctrl+D يوفران نصف وقت التصميم.',
      'العرض الناجح يتكون من 5 شرائح فأكثر بتصميم موحد ومحتوى مرئي مختصر.'
    ],
    miniQuiz: [
      { q: 'أثناء تشغيل العرض، أي مفتاح يُستخدم لتعتيم الشاشة باللون الأسود مؤقتًا؟', options: ['W', 'B', 'M', 'G'], answer: 1 },
      { q: 'ما الاختصار المستخدم لتكرار (Duplicate) شريحة أو عنصر محدد؟', options: ['Ctrl + D', 'Ctrl + K', 'Ctrl + J', 'Ctrl + R'], answer: 0 },
      { q: 'لإنهاء وضع العرض التقديمي والعودة للتحرير نضغط مفتاح:', options: ['Enter', 'Space', 'Esc', 'Tab'], answer: 2 }
    ]
  }
];

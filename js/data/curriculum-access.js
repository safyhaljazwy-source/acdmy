window.DSA = window.DSA || {};
window.DSA.DATA = window.DSA.DATA || {};

window.DSA.DATA.accessLessons = [
  {
    id: 'access-1',
    stationId: 'access',
    order: 1,
    title: 'قواعد البيانات وواجهة Access والجداول والحقول وأنواع البيانات والمفتاح الأساسي',
    duration: '26 دقيقة',
    objectives: [
      'فهم مفهوم قاعدة البيانات العلائقية (Relational Database) والفرق بين Access و Excel.',
      'التعرف على كائنات Access الأربعة: Tables, Queries, Forms, Reports.',
      'إنشاء الجداول وتحديد أسماء الحقول (Fields) وأنواع البيانات (Data Types) والمفتاح الأساسي (Primary Key).'
    ],
    illustration: 'assets/images/access-db.svg',
    illustrationCaption: 'مخطط قاعدة بيانات الطلاب في Microsoft Access: الجداول، أنواع الحقول، والمفتاح الأساسي',
    sections: [
      {
        heading: 'أولًا: ما هي قاعدة البيانات؟ ولماذا Access بدل Excel؟',
        body: 'برنامج <span class="term-en">Microsoft Access</span> هو نظام إدارة قواعد بيانات علائقية <span class="term-en">RDBMS</span>. بينما يصلح Excel للحسابات وتحليل الأرقام، يتفوق Access عند التعامل مع <strong>بيانات ضخمة مترابطة</strong> (مثل نظام شؤون طلاب أو مستشفى أو مخازن) لأنه يمنع التكرار، يربط الجداول معًا، ويوفر شاشات إدخال (نماذج) وتقارير جاهزة للطباعة.'
      },
      {
        heading: 'ثانيًا: تصميم الجداول (Tables) وأنواع البيانات والمفتاح الأساسي (Primary Key)',
        body: 'الجدول يتكون من <strong>سجلات <span class="term-en">Records</span></strong> (صفوف) و<strong>حقول <span class="term-en">Fields</span></strong> (أعمدة). في وضع التصميم <span class="term-en">Design View</span> نختار لكل حقل نوع البيانات المناسب:\n• <strong><span class="term-en">AutoNumber</span></strong>: ترقيم تلقائي فريد لا يتكرر (مثالي لرقم الطالب).\n• <strong><span class="term-en">Short Text / Long Text</span></strong>: للنصوص والأسماء والعناوين.\n• <strong><span class="term-en">Number / Currency</span></strong>: للأرقام والدرجات والرسوم المالية.\n• <strong><span class="term-en">Date/Time</span></strong>: للتواريخ مثل تاريخ التسجيل والميلاد.\n• <strong><span class="term-en">Yes/No</span></strong>: لقيمة منطقية (ناجح؟ نعم/لا).\n<strong>المفتاح الأساسي <span class="term-en">Primary Key (🔑)</span></strong>: هو حقل مميز يمنع تكرار السجل أو تركه فارغًا (مثل الرقم القومي أو رقم الطالب الجامعي <span class="term-en">StudentID</span>).'
      }
    ],
    ribbonTools: [
      { glyph: '📐', en: 'Design View vs Datasheet', ar: 'عرض التصميم مقابل البيانات', desc: 'Design View لبناء الأعمدة وأنواعها، وDatasheet View لإدخال البيانات.', how: 'من تبويب Home أو View بدّل بين Datasheet View و Design View.' },
      { glyph: '🔑', en: 'Primary Key', ar: 'المفتاح الأساسي', desc: 'يضمن عدم تكرار رقم الطالب أو الموظف ويُستخدم لربط الجداول.', how: 'في Design View حدد الحقل ثم اضغط أيقونة المفتاح Primary Key.' },
      { glyph: '🔤', en: 'Data Types', ar: 'أنواع البيانات', desc: 'تحديد نوع كل حقل (نص، رقم، تاريخ، ترقيم تلقائي، نعم/لا) لضمان دقة البيانات.', how: 'في عمود Data Type أمام كل حقل اختر النوع المناسب.' }
    ],
    practicalSteps: [
      'أنشئ قاعدة بيانات فارغة باسم StudentsDB.accdb.',
      'أنشئ جدولًا باسم tbl_Students في Design View وأضف حقول: StudentID (AutoNumber + Primary Key)، FullName (Short Text)، BirthDate (Date/Time)، GPA (Number)، Active (Yes/No).',
      'انتقل إلى Datasheet View واحفظ الجدول ثم أدخل 3 سجلات طلاب.'
    ],
    video: {
      title: 'دورة شاملة لتعلم Microsoft Access للمبتدئين - تصميم الجداول',
      channel: 'Mahmoud Gafar محمود جعفر',
      videoId: 'x2jF6bwvt4A',
      watchUrl: 'https://www.youtube.com/watch?v=x2jF6bwvt4A',
      embedUrl: 'https://www.youtube.com/embed/x2jF6bwvt4A'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: ما أنسب نوع بيانات (Data Type) لحقل "رقم الطالب التسلسلي" الذي نريده أن يزداد تلقائيًا ولا يتكرر؟',
      options: ['Short Text', 'AutoNumber', 'Yes/No', 'Currency'],
      correctIndex: 1,
      feedback: 'إجابة ممتازة! نوع AutoNumber يولد رقمًا فريدًا متزايدًا تلقائيًا لكل سجل جديد.'
    },
    summary: [
      'Access يدير البيانات العلائقية عبر الجداول والاستعلامات والنماذج والتقارير.',
      'المفتاح الأساسي Primary Key يمنع التكرار ويربط الجداول ببعضها.',
      'تحديد نوع البيانات الصحيح يحمي قاعدة البيانات من الأخطاء.'
    ],
    miniQuiz: [
      { q: 'ما وظيفة المفتاح الأساسي (Primary Key) في جدول Access؟', options: ['تلوين الصفوف', 'منع تكرار القيم وضمان تفرد كل سجل', 'تشفير الملف', 'حذف الحقول الفارغة'], answer: 1 },
      { q: 'ما نوع البيانات الأنسب لحقل "تاريخ الميلاد"؟', options: ['Number', 'Short Text', 'Date/Time', 'AutoNumber'], answer: 2 },
      { q: 'لبناء هيكل الجدول وتحديد أنواع الحقول نفتح الجدول في وضع:', options: ['Report View', 'Design View', 'Print Preview', 'Form View'], answer: 1 }
    ]
  },
  {
    id: 'access-2',
    stationId: 'access',
    order: 2,
    title: 'العلاقات بين الجداول (Relationships) والتكامل المرجعي',
    duration: '24 دقيقة',
    objectives: [
      'فهم أنواع العلاقات: رأس برأس (1:1)، رأس بأطراف (1:∞)، وأطراف بأطراف (∞:∞).',
      'التمييز بين المفتاح الأساسي (Primary Key) والمفتاح الأجنبي (Foreign Key).',
      'إنشاء علاقة في نافذة Relationships وتفعيل التكامل المرجعي (Referential Integrity).'
    ],
    illustration: 'assets/images/access-db.svg',
    illustrationCaption: 'علاقة رأس بأطراف (One-to-Many) بين جدول الطلاب وجدول التسجيل والدرجات',
    sections: [
      {
        heading: 'أولًا: لماذا نربط الجداول؟ وما أنواع العلاقات؟',
        body: 'بدل كتابة اسم الطالب ورقم هاتفه وعنوانه في كل مرة يسجل فيها مادة، نضع بيانات الطالب الأساسية في جدول <span class="term-en">tbl_Students</span> ودرجاته في جدول <span class="term-en">tbl_Grades</span>، ثم نربطهما برقم الطالب (<span class="term-en">StudentID</span>):\n• <strong>رأس بأطراف <span class="term-en">One-to-Many (1:∞)</span></strong>: هي الأكثر شيوعًا؛ طالب واحد (1) يمكن أن يكون له عدة درجات أو كورسات (∞).\n• <strong>رأس برأس <span class="term-en">One-to-One (1:1)</span></strong>: كل سجل يقابله سجل واحد فقط (مثل الطالب وملفه الطبي السري).\n• <strong>أطراف بأطراف <span class="term-en">Many-to-Many (∞:∞)</span></strong>: تُحل عبر جدول وسيط (Junction Table).'
      },
      {
        heading: 'ثانيًا: فرض التكامل المرجعي (Enforce Referential Integrity)',
        body: 'عند سحب <span class="term-en">StudentID</span> (المفتاح الأساسي في جدول الطلاب) وإفلاته على <span class="term-en">StudentID</span> (المفتاح الأجنبي <span class="term-en">Foreign Key</span> في جدول الدرجات)، نفعل خيار <strong><span class="term-en">Enforce Referential Integrity</span></strong>. فائدته أنه يمنع تسجيل درجة لطالب غير موجود أصلًا في جدول الطلاب، ويمنع حذف طالب لديه درجات مرتبطة بالخطأ!'
      }
    ],
    ribbonTools: [
      { glyph: '🔗', en: 'Database Tools > Relationships', ar: 'نافذة العلاقات', desc: 'ربط الجداول سويًا بسحب المفتاح الأساسي نحو المفتاح الأجنبي.', how: 'Database Tools > Relationships > أضف الجدولين واسحب الحقل المشترك.' },
      { glyph: '🛡️', en: 'Referential Integrity', ar: 'التكامل المرجعي', desc: 'يحافظ على صحة وترابط البيانات ويمنع السجلات اليتيمة.', how: 'ضع علامة صح على Enforce Referential Integrity في نافذة Edit Relationships.' }
    ],
    practicalSteps: [
      'أنشئ جدولًا ثانيًا باسم tbl_Grades يحتوي على: GradeID (AutoNumber)، StudentID (Number)، Subject (Short Text)، Score (Number).',
      'أغلق الجداول المفتوحة (مهم جدًا قبل عمل العلاقات!) ثم افتح Database Tools > Relationships.',
      'اسحب StudentID من tbl_Students إلى StudentID في tbl_Grades وفعّل Enforce Referential Integrity.'
    ],
    video: {
      title: 'مايكروسوفت اكسس: دليل شامل للمبتدئين - العلاقات والمفاتيح',
      channel: 'Mahmoud Gafar محمود جعفر',
      videoId: 'LnhemlEYF1o',
      watchUrl: 'https://www.youtube.com/watch?v=LnhemlEYF1o',
      embedUrl: 'https://www.youtube.com/embed/LnhemlEYF1o'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: العلاقة بين "جدول الطلاب" و"جدول المواد المسجلة للطالب" حيث يسجل الطالب الواحد عدة مواد تُسمى:',
      options: ['One-to-One (1:1)', 'One-to-Many (1:∞)', 'No Relation', 'Circular'],
      correctIndex: 1,
      feedback: 'أحسنت! الطالب الواحد يقابله عدة تسجيلات، وهذه علاقة One-to-Many (رأس بأطراف).'
    },
    summary: [
      'يجب أن يتطابق نوع البيانات بين المفتاح الأساسي والمفتاح الأجنبي (AutoNumber يقابله Number).',
      'يجب إغلاق الجداول قبل إنشاء أو تعديل العلاقات.',
      'التكامل المرجعي يمنع إدخال بيانات يتيمة غير مرتبطة بسجل أساسي.'
    ],
    miniQuiz: [
      { q: 'إذا كان نوع المفتاح الأساسي في الجدول الأول AutoNumber، فيجب أن يكون نوع المفتاح الأجنبي المرتبط به:', options: ['Short Text', 'Number (Long Integer)', 'Date/Time', 'Yes/No'], answer: 1 },
      { q: 'ما فائدة خيار Enforce Referential Integrity؟', options: ['تسريع الطباعة', 'منع إضافة سجل فرعي بدون سجل رئيسي مطابق', 'تغيير ألوان النماذج', 'حذف الجداول تلقائيًا'], answer: 1 },
      { q: 'من أي تبويب نفتح شاشة العلاقات Relationships؟', options: ['Create', 'External Data', 'Database Tools', 'File'], answer: 2 }
    ]
  },
  {
    id: 'access-3',
    stationId: 'access',
    order: 3,
    title: 'الاستعلامات (Queries) والبحث والتصفية والفرز',
    duration: '25 دقيقة',
    objectives: [
      'إنشاء استعلامات تحديد (Select Queries) لاستخراج بيانات من جدول أو عدة جداول مرتبطة.',
      'كتابة معايير البحث (Criteria) مثل > 85 أو "القاهرة" أو Between و Like.',
      'استخدام البحث والتصفية السريعة (Find & Filter) والفرز داخل الجداول والاستعلامات.'
    ],
    illustration: 'assets/images/access-db.svg',
    illustrationCaption: 'تصميم الاستعلامات في Access لتصفية الطلاب حسب الدرجة أو الشعبة',
    sections: [
      {
        heading: 'أولًا: ما هو الاستعلام (Query) وكيف ننشئه؟',
        body: 'الاستعلام هو "سؤال نطرحه على قاعدة البيانات"؛ مثل: "أظهر لي أسماء الطلاب الحاصلين على أكثر من 85 درجة في مادة Excel". من تبويب <span class="term-en">Create -> Query Design</span> نضيف الجداول المطلوبة، ثم ننزل الحقول إلى شبكة التصميم السفلية، ونكتب الشرط في خانة <strong><span class="term-en">Criteria</span></strong>، ثم نضغط زر التشغيل <strong><span class="term-en">Run (!)</span></strong>.'
      },
      {
        heading: 'ثانيًا: أمثلة معايير الاستعلام (Criteria) والبحث والتصفية',
        body: '• أكبر من 80: <code dir="ltr">&gt;80</code> | بين تاريخين: <code dir="ltr">Between #1/1/2026# And #12/31/2026#</code>\n• يبدأ بحرف م: <code dir="ltr">Like "م*"</code> | أكثر من شرط في نفس الصف = <strong>AND</strong>، وفي صف <span class="term-en">Or</span> = <strong>OR</strong>.\n• كما يمكنك داخل أي جدول مفتوح الضغط على <span class="kbd">Ctrl + F</span> للبحث الفوري عن اسم، أو استخدام أيقونة القمع <span class="term-en">Filter</span> لتصفية السجلات سريعًا.'
      }
    ],
    ribbonTools: [
      { glyph: '🔍', en: 'Query Design', ar: 'تصميم الاستعلام', desc: 'إنشاء استعلامات مرنة تجمع حقولًا من عدة جداول مع شروط وفرز.', how: 'Create > Query Design > أضف الجداول واكتب الشرط في Criteria.' },
      { glyph: '❗', en: 'Run (!)', ar: 'تشغيل الاستعلام', desc: 'تنفيذ الاستعلام وعرض النتائج المطابقة في جدول منظم.', how: 'من تبويب Query Design اضغط زر Run الأحمر (!).' },
      { glyph: '🌪️', en: 'Filter & Sort', ar: 'التصفية والفرز', desc: 'ترتيب السجلات تصاعديًا أو تنازليًا وإخفاء السجلات غير المطابقة مؤقتًا.', how: 'Home > Filter أو اضغط السهم بجانب عنوان العمود.' }
    ],
    practicalSteps: [
      'أنشئ استعلامًا عبر Create > Query Design يجمع اسم الطالب من tbl_Students والمادة والدرجة من tbl_Grades.',
      'في خانة Sort تحت الدرجة اختر Descending (تنازلي)، وفي Criteria اكتب >=80.',
      'اضغط Run (!) لمشاهدة قائمة المتفوقين مرتبة من الأعلى.'
    ],
    video: {
      title: 'شرح برنامج الـ Access للمبتدئين - الاستعلامات والتصفية',
      channel: 'My Channel (د. عبد الرحمن رؤوف)',
      videoId: 'xksdd4efYV8',
      watchUrl: 'https://www.youtube.com/watch?v=xksdd4efYV8',
      embedUrl: 'https://www.youtube.com/embed/xksdd4efYV8'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: أين نكتب شرط الاستعلام (مثل > 90) داخل شاشة Query Design؟',
      options: ['في صف Table', 'في صف Sort', 'في صف Criteria', 'في صف Show'],
      correctIndex: 2,
      feedback: 'صحيح! خانة Criteria مخصصة لكتابة شروط التصفية في الاستعلامات.'
    },
    summary: [
      'الاستعلامات تسمح بجمع بيانات من أكثر من جدول وتصفيتها وفرزها.',
      'أيقونة Run (!) تنفذ الاستعلام وتعرض نتائجه.',
      'Ctrl + F يبحث عن أي نص داخل السجلات المفتوحة فورًا.'
    ],
    miniQuiz: [
      { q: 'ماذا يعني وضع المعيار >=50 في صف Criteria تحت حقل الدرجة؟', options: ['عرض الدرجات الأقل من 50', 'عرض الدرجات التي تساوي 50 أو أكثر', 'حذف الدرجات', 'ضرب الدرجة في 50'], answer: 1 },
      { q: 'لتنفيذ الاستعلام ومشاهدة نتائجه نضغط أيقونة:', options: ['Primary Key', 'Run (!)', 'Totals', 'Relationships'], answer: 1 },
      { q: 'ما الاختصار المستخدم للبحث السريع داخل سجل أو جدول؟', options: ['Ctrl + F', 'Ctrl + R', 'Ctrl + Q', 'Ctrl + T'], answer: 0 }
    ]
  },
  {
    id: 'access-4',
    stationId: 'access',
    order: 4,
    title: 'النماذج والتقارير وإدخال البيانات والاختصارات والمشروع العملي: قاعدة بيانات للطلاب',
    duration: '28 دقيقة',
    objectives: [
      'إنشاء النماذج (Forms) لإدخال البيانات وتعديلها بواجهة سهلة للمستخدمين.',
      'تصميم التقارير (Reports) القابلة للطباعة والتصدير بصيغة PDF.',
      'إتقان اختصارات Access وتنفيذ المشروع العملي: قاعدة بيانات متكاملة للطلاب.'
    ],
    illustration: 'assets/images/access-db.svg',
    illustrationCaption: 'النماذج لإدخال وتعديل بيانات الطلاب والتقارير للطباعة الرسمية',
    sections: [
      {
        heading: 'أولًا: النماذج (Forms) لإدخال وتعديل البيانات بسهولة',
        body: 'بدل إدخال البيانات داخل جداول جامدة، نصنع نموذجًا <span class="term-en">Form</span> يعرض بيانات كل طالب في شاشة أنيقة مع أزرار تنقل وإضافة وحفظ. حدد جدول الطلاب واضغط <span class="term-en">Create -> Form</span> (أو <span class="term-en">Form Wizard</span>)، ومن <span class="term-en">Design View</span> يمكنك إضافة أزرار <span class="term-en">Button</span> (مثل: إضافة طالب جديد، حفظ السجل، طباعة).'
      },
      {
        heading: 'ثانيًا: التقارير (Reports) وأهم اختصارات Access',
        body: 'التقرير <span class="term-en">Report</span> مخصص للعرض المنظم والطباعة الرسمية (مثل كشف أسماء ودرجات الطلاب). حدد الجدول أو الاستعلام واختر <span class="term-en">Create -> Report</span> أو <span class="term-en">Report Wizard</span>.\n<strong>اختصارات Access المهمة:</strong> <span class="kbd">Ctrl + S</span> حفظ الكائن | <span class="kbd">Ctrl + F</span> بحث | <span class="kbd">F5</span> تحديث البيانات | <span class="kbd">Ctrl + ;</span> تاريخ اليوم | <span class="kbd">Ctrl + \'</span> تكرار قيمة الحقل من السجل السابق!'
      },
      {
        heading: 'ثالثًا: المشروع العملي — إنشاء قاعدة بيانات للطلاب',
        body: 'طبّق في المعمل الرقمي (محاكي Access) بناء قاعدة بيانات طلابية كاملة:\n1) إنشاء حقول جدول الطلاب وتعيين المفتاح الأساسي <span class="term-en">PK</span> وأنواع البيانات.\n2) ربط جدول الطلاب بجدول الدرجات بعلاقة 1:∞.\n3) إضافة سجلات طلاب وتشغيل استعلام تصفية للناجحين فقط.'
      }
    ],
    ribbonTools: [
      { glyph: '🖥️', en: 'Create > Form', ar: 'إنشاء نموذج إدخال', desc: 'واجهة تفاعلية لإدخال وتعديل وحذف سجلات الطلاب بأمان.', how: 'حدد الجدول من الجزء الأيمن/الأيسر واضغط Create > Form.' },
      { glyph: '📄', en: 'Create > Report', ar: 'إنشاء تقرير للطباعة', desc: 'تنسيق السجلات ونتائج الاستعلامات للطباعة أو الحفظ كـ PDF.', how: 'حدد الاستعلام واضغط Create > Report Wizard.' },
      { glyph: '🔘', en: 'Form Command Button', ar: 'أزرار الأوامر في النموذج', desc: 'إضافة زر حفظ أو إضافة سجل أو بحث أو إغلاق النموذج.', how: 'في Form Design اختر Button واتبع المعالج Wizard.' }
    ],
    practicalSteps: [
      'حدد جدول tbl_Students واضغط Create > Form واحفظ النموذج باسم frm_Students.',
      'أضف طالبًا جديدًا من خلال النموذج في Form View وعدّل درجة طالب آخر.',
      'حدد استعلام المتفوقين وأنشئ له تقريرًا عبر Create > Report ثم عاينه قبل الطباعة.',
      'افتح المعمل الرقمي قسم Access وأكمل مهمة بناء قاعدة بيانات الطلاب.'
    ],
    video: {
      title: 'دورة Access كاملة: النماذج والتقارير والمشروع التطبيقي',
      channel: 'Mahmoud Gafar محمود جعفر',
      videoId: 'x2jF6bwvt4A',
      watchUrl: 'https://www.youtube.com/watch?v=x2jF6bwvt4A',
      embedUrl: 'https://www.youtube.com/embed/x2jF6bwvt4A'
    },
    practiceDrill: {
      prompt: 'تدريب تفاعلي: أي كائن في Access يُعد الأنسب لتجهيز كشف درجات رسمي منسق للطباعة؟',
      options: ['Table', 'Query', 'Form', 'Report'],
      correctIndex: 3,
      feedback: 'أحسنت! التقارير (Reports) مصممة خصيصًا للتنسيق والطباعة والتصدير.'
    },
    summary: [
      'النماذج Forms تسهل إدخال وتعديل البيانات للمستخدم غير المتخصص.',
      'التقارير Reports تجهز البيانات للطباعة والتجميع الاحترافي.',
      'قاعدة بيانات الطلاب المتكاملة تدمج الجداول والعلاقات والاستعلامات والنماذج والتقارير.'
    ],
    miniQuiz: [
      { q: 'ما الكائن المخصص لإنشاء واجهة إدخال بيانات سهلة الاستخدام في Access؟', options: ['Form', 'Report', 'Macro', 'Module'], answer: 0 },
      { q: 'عند إنشاء تقرير (Report) مبني على استعلام، ماذا يحدث إذا أضفنا طلابًا جددًا في الجدول؟', options: ['لا يتغير التقرير أبدًا', 'يتحدث التقرير تلقائيًا بالبيانات الجديدة', 'يُحذف الاستعلام', 'تتوقف قاعدة البيانات'], answer: 1 },
      { q: 'ما الاختصار المستخدم لتحديث البيانات (Refresh) في Access؟', options: ['F5', 'F1', 'Ctrl + B', 'Ctrl + E'], answer: 0 }
    ]
  }
];

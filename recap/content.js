/* Your 2026 Story: all copy, English and Arabic.
   Meaning follows "Your 2026 Story V11". Arrays are designed line breaks. */
(() => {
const J = window.J26 = window.J26 || {};
/* Arabic counted nouns: one, two, 3 to 10, 11+ */
const ar = (n, one, two, few, many) => { const r = n % 100; return n === 1 ? one : n === 2 ? two : r >= 3 && r <= 10 ? few : many; };
const en = (n, one, many) => (n === 1 ? one : many);
J.nf = n => n.toLocaleString('en-US');           // the app uses 0-9 in both languages

const months = { en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
  ar: ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'] };

J.copy = {
  ui: {
    title: { en: 'Your 2026 Journey', ar: 'قصتك في 2026' }, priv: { en: 'Only you can see this', ar: 'لا يراها أحد سواك' },
    close: { en: 'Close story', ar: 'إغلاق القصة' }, pause: { en: 'Pause', ar: 'إيقاف مؤقت' }, play: { en: 'Resume', ar: 'متابعة' },
    next: { en: 'Next story', ar: 'القصة التالية' }, prev: { en: 'Previous story', ar: 'القصة السابقة' },
    replay: { en: 'Watch again', ar: 'إعادة المشاهدة' }, done: { en: 'Back to Jusur', ar: 'العودة إلى جسور' },
    of: { en: (a, b) => `Story ${a} of ${b}`, ar: (a, b) => `القصة ${a} من ${b}` },
    state: { new: { en: 'new', ar: 'جديدة' }, progress: { en: 'in progress', ar: 'لم تكتمل' }, viewed: { en: 'viewed', ar: 'تمت مشاهدتها' },
      completed: { en: 'completed', ar: 'مكتملة' }, replay: { en: 'watch again', ar: 'إعادة المشاهدة' } }
  },
  chapter: {
    opening: ['Opening', 'الافتتاحية'], years: ['Years with Channels', 'سنواتك مع قنوات'], goals: ['Goals', 'الأهداف'],
    midyear: ['Mid-year review', 'مراجعة منتصف السنة'], delegation: ['Delegation', 'التكليف'], tasks: ['Tasks closed', 'المهام المنجزة'],
    requests: ['Requests raised', 'الطلبات'], services: ['Most used services', 'الخدمة الأكثر استخدامًا'], training: ['Training certificates', 'الشهادات التدريبية'],
    leave: ['Annual leave', 'الإجازة السنوية'], sick: ['Sick leave', 'الإجازة المرضية'], accompany: ['Accompany leave', 'إجازة المرافقة'],
    life: ['Life moments', 'لحظات الحياة'], benefits: ['Benefits', 'المزايا'], attendance: ['Attendance', 'الحضور'],
    promotion: ['Promotion', 'الترقية'], performance: ['End of year performance', 'أداء نهاية السنة'], closing: ['Closing', 'الختام']
  },
  benefit: {
    NPL: ['Interest-free loan', 'القرض الحسن'], CRL: ['Car loan', 'قرض السيارة'], EA: ['Education assistance for dependents', 'إعانة تعليم الأبناء'],
    SHK: ['Sharekaty', 'شركتي'], HL: ['Home loan support', 'دعم القرض السكني'], SNE: ['Special needs education', 'تعليم ذوي الاحتياجات الخاصة'],
    MG: ['Marriage gift', 'هدية الزواج'], EL: ['Education assistance loan', 'قرض المساعدة التعليمية'], AH: ['Advance housing', 'بدل السكن المقدم'],
    NA: ['Nursery allowance', 'بدل الحضانة'], HLSY: ['Home loan, sixth year support', 'دعم القرض السكني للسنة السادسة'], EDA: ['Educational allowance', 'بدل تعليم']
  },
  service: { trip: ['Business trip request', 'طلب رحلة عمل'], leave: ['Leave request', 'طلب إجازة'], salary: ['Salary certificate', 'تعريف بالراتب'], letter: ['Employment letter', 'خطاب تعريف'], annual: ['Annual leave', 'الإجازة السنوية'], letterreq: ['Letter request', 'خطاب التعريف'], eduallow: ['Educational allowance', 'بدل تعليم'] },
  rating: { exceeds: { en: ['Exceeds', 'Expectations'], ar: ['يفوق', 'التوقعات'] } },
  result: { ontrack: { en: ['Right on track.'], ar: ['على الطريق الصحيح.'] } },
  life: {
    newborn: { en: 'A newborn joined your family', ar: 'مولود جديد انضم إلى عائلتك' },
    marriage: { en: 'You got married', ar: 'زواجك' },
    education: { en: 'You earned a new qualification', ar: 'مؤهل علمي جديد' }
  }
};

/* t(chapter, version, lang, data, employee) -> named text slots */
J.text = (ch, v, L, d, e) => {
  const A = L === 'ar', n = d.n, N = n != null ? J.nf(n) : '', nm = e.name[L];
  const m = {
    'opening.yes': A ? { h: [`${nm}،`, 'كل لحظة فيها', 'كانت لك.'], s: 'خلّنا نسترجع سوا ذكريات السنة' }
      : { h: [`${nm},`, 'every moment made', 'this year yours.'], s: 'Let’s look back at it together' },
    'years.yes': A ? { h: [ar(n, 'سنة', 'سنتان', 'سنوات', 'سنوات') + ' من العطاء', 'مع قنوات.'], s: 'والقادم أحلى.', u: ar(n, 'سنة', 'سنتان', 'سنوات', 'سنة') }
      : { h: [en(n, 'A year of', 'Years of') + ' dedication', 'to Channels.'], s: 'And the best is yet to come.', u: en(n, 'year', 'years') },
    'years.no': A ? { h: ['من هنا', 'بدأت حكايتك.'], s: 'أهلًا بك في عائلة قنوات. والقادم أحلى.' }
      : { h: ['Where your', 'journey began.'], s: 'Welcome to the Channels family. The best is yet to come.' },
    'goals.yes': A ? { h: ['حددت وجهتك', 'من البداية.'], u: ar(n, 'هدف', 'هدفان', 'أهداف', 'هدفًا'), s: 'كتبتها في بداية السنة، وكلك حماس.' }
      : { h: ['You set your', 'direction early.'], u: en(n, 'goal', 'goals'), s: 'Written at the start of the year, with real energy.' },
    'goals.no': A ? { h: ['السنة الجاية', 'تبدأ بهدف.'], s: 'هالسنة بدأت بحماس. وفي 2027، خلّنا نحدد أهدافك سوا من أول يوم.', a: 'يناير' }
      : { h: ['Next year starts', 'with a goal.'], s: 'This year began with energy. In 2027, let’s set your goals together, from day one.', a: 'January' },
    'midyear.yes': A ? { w: 'المنتصف', p: ['في يوليو، جلست مع مديرك', 'لمراجعة ما أنجزته.'], k: 'وكانت النتيجة', s: ['ونظرت إلى', 'ما هو قادم.'] }
      : { w: 'Halfway', p: ['In July, you sat down with your', 'manager to review your progress.'], k: 'The verdict', s: ['You took a moment', 'to look ahead.'] },
    'midyear.no': A ? { w: 'يوليو', p: ['مرّ منتصف السنة بسرعة.'], s: ['في 2027، لا تفوتك', 'جلسة المراجعة مع مديرك.'], k: 'هذي فرصتك للتألق' }
      : { w: 'July', p: ['The middle of the year flew by.'], s: ['In 2027, make time for', 'your mid-year review.'], k: 'It’s your chance to shine' },
    'delegation.yes': A ? { h: ['تكلّفت بالمهمة،', 'وكنت قدّ الثقة.'], u: ar(n, 'يوم تكليف', 'يوما تكليف', 'أيام تكليف', 'يوم تكليف'), s: 'توليت مهام أحد زملائك، وأديتها كما يجب.' }
      : { h: ['Someone needed', 'to step up. You did.'], u: 'days delegated', s: 'You took on a teammate’s duties and lived up to the trust.' },
    'delegation.no': A ? { h: ['دورك', 'الجاي؟'], s: 'كل يوم تعلّمت شي جديد من فريقك. ويمكن في 2027 تكون القيادة لك.' }
      : { h: ['Your turn', 'next?'], s: 'Every day, you learned from your team. Maybe 2027 is your turn to take the lead.' },
    'tasks.yes': A ? { h: ['وطول السنة', 'ما وقفت.'], u: ar(n, 'مهمة منجزة', 'مهمتان منجزتان', 'مهام منجزة', 'مهمة منجزة'), s: d.week > 1 ? `يعني ${d.week} كل أسبوع تقريبًا` : 'وكل مهمة لها أثر' }
      : { h: ['All year long,', 'you never stopped.'], u: en(n, 'task closed', 'tasks closed'), s: d.week > 1 ? `About ${d.week} every week` : 'And each one counted' },
    'tasks.no': A ? { h: ['لكل بداية', 'قوتها.'], s: 'مهامك الجاية بانتظارك، و2027 فرصة لبداية قوية.' }
      : { h: ['A clean slate,', 'ready for you.'], s: 'Your next tasks are waiting. 2027 is your chance to start strong.' },
    'requests.yes': A ? { h: ['كل ما احتجتنا،', 'كنا معك.'], u: ar(n, 'طلب', 'طلبان', 'طلبات', 'طلبًا'), s: 'قدّمتها عبر جسور، وكنا معك في كل واحد منها.' }
      : { h: ['Whenever you', 'needed us, we', 'were there.'], u: en(n, 'request', 'requests'), s: 'Raised through Jusur. We were with you on every one.' },
    'requests.no': A ? { h: ['جسور', 'دايم معك.'], s: 'ما احتجت لأي طلب هالسنة. ومتى ما احتجت، خدماتنا جاهزة لك.' }
      : { h: ['Jusur is always', 'here for you.'], s: 'You didn’t need to raise a request this year. Whenever you do, we’re ready.' },
    'services.yes': A ? { h: [(d.list || []).length > 1 ? 'أكثر ما رجعت له' : 'الخدمة اللي رجعت لها', 'هالسنة.'], x: k => ar(k, 'مرة', 'مرتان', 'مرات', 'مرة') }
      : { h: ['What you came', 'back to most.'], x: k => en(k, 'time', 'times') },
    'services.no': A ? { h: ['خدمات أكثر', 'تسهّل يومك.'], s: 'جسور مليان خدمات، وكلها بانتظارك في 2027.' }
      : { h: ['More ways to make', 'your day easier.'], s: 'Jusur is full of services. Try them in 2027 and keep them close.' },
    'training.yes': A ? { h: ['استثمرت', 'في نفسك.'], u: { 1: ['شهادة', 'تدريبية'], 2: ['شهادتان', 'تدريبيتان'] }[n] || [ar(n, '', '', 'شهادات', 'شهادة'), 'تدريبية'], s: 'وكل شهادة خطوة لقدّام.' }
      : { h: ['You invested', 'in yourself.'], u: ['training', en(n, 'certificate', 'certificates')], s: 'Each one a step forward.' },
    'training.no': A ? { h: ['التعلّم', 'ينتظرك.'], s: 'هالسنة كانت مليانة شغل وإنجاز. وفي 2027، دورتك الجاية بانتظارك في أكاديمية قنوات.' }
      : { h: ['There’s more', 'to discover.'], s: 'This year was packed with work and achievement. In 2027, visit Channels Academy and pick your next course.' },
    'leave.yes': A ? { h: ['وما نسيت', 'نفسك.'], u: ar(n, 'يوم باقٍ', 'يومان باقيان', 'أيام باقية', 'يومًا باقيًا'), s: 'استمتعت بإجازتك السنوية، والباقي من حقك وينتظرك.' }
      : { h: ['You didn’t', 'forget yourself.'], u: en(n, 'day left', 'days left'), s: 'You enjoyed your annual leave, and there’s well-earned time still waiting.' },
    'leave.used': A ? { h: ['وقتك،', 'واستمتعت فيه.'], s: 'بين الشغل والإنجاز ما نسيت نفسك. استخدمت رصيد إجازتك كامل، وهذا بالضبط اللي نبيه.' }
      : { h: ['Time well', 'taken.'], s: 'Between work and achievement, you didn’t forget yourself. You used your full leave balance, exactly as we hoped.' },
    'sick.yes': A ? { h: ['ومرّت عليك', 'أيام تعب.'], s: 'الحمد لله على سلامتك.', b: 'صحتك عندنا أهم من أي شي.' }
      : { h: ['There were some', 'tough days, too.'], s: 'We’re glad to have you with us.', b: 'Your health matters more than anything.' },
    'sick.no': A ? { h: ['صحتك', 'تهمنا.'], s: 'نتمنى لك ولأحبابك دوام الصحة والعافية.', b: '' }
      : { h: ['Your wellbeing', 'comes first.'], s: 'Wishing you and your loved ones good health, always.', b: '' },
    'accompany.yes': A ? { h: ['كنت سندًا', 'لأحبابك.'], s: 'وقت احتاجوك، كنت معهم. الله يديم عليكم الصحة والعافية.' }
      : { h: ['You were there', 'when they needed you.'], s: 'Wishing you and your loved ones lasting health.' },
    'life.yes': A ? { h: ['لحظات', 'ما تنتسى.'], s: 'الله يتمم عليك أفراحك.' } : { h: ['Moments to', 'remember.'], s: 'May your joys keep growing.' },
    'life.no': A ? { h: ['وأجمل اللحظات', 'جاية.'], s: 'كل يوم معنا كان لحظة حلوة. الله يكتب لك أجملها في 2027.' }
      : { h: ['The best moments', 'are still ahead.'], s: 'Every day with us was a good one. May 2027 bring you the most beautiful of all.' },
    'benefits.yes': A ? { h: n === 1 ? ['كنا معك', 'في خطوة مهمة.'] : ['وطول السنة', 'كنا سندك.'], u: ar(n, 'ميزة استفدت منها', 'ميزتان استفدت منهما', 'مزايا استفدت منها', 'ميزة استفدت منها'), s: n === 1 ? 'ودايم معك.' : 'وهذا أقل شي نقدّمه لك.' }
      : { h: n === 1 ? ['With you for', 'a big step.'] : ['All year long,', 'we had your back.'], u: en(n, 'benefit used', 'benefits used'), s: n === 1 ? 'And always by your side.' : 'It’s the least we can do.' },
    'benefits.no': A ? { h: ['مزايا كثيرة', 'بانتظارك.'], s: 'تفاصيلها كلها في جسور، وكلها عشانك.' } : { h: ['There’s more', 'here for you.'], s: 'Many benefits are open to you. Discover them on Jusur, because you deserve it.' },
    'attendance.yes': A ? { h: ['حضورك مستمر', 'طول السنة.'], u: `يوم حضور من أصل ${J.nf(d.of || 0)} يوم عمل`, s: 'لا يشمل الإجازات والغياب' }
      : { h: ['You kept', 'showing up.'], u: `days present, of ${J.nf(d.of || 0)} workdays`, s: 'Excludes vacation and absences' },
    'promotion.yes': A ? { a: ['وجات', 'اللحظة اللي تعبت عشانها.'], g: 'الدرجة', h: ['مبروك', 'الترقية.'] } : { a: ['Then came the', 'moment you earned.'], g: 'Grade', h: ['Congratulations on', 'your promotion.'] },
    'promotion.no': A ? { h: ['كل جهد يبني', 'خطوتك الجاية.'], s: 'نتطلّع نحتفل معك بإنجازات أكبر في 2027.' }
      : { h: ['Every effort builds', 'your next step.'], s: 'We look forward to celebrating bigger wins with you in 2027.' },
    'performance.yes': A ? { a: ['وبعد كل هالذكريات،', 'هذا أداؤك في 2026'], s: 'مبروك عليك.' } : { a: ['After all these memories,', 'your performance in 2026'], s: 'Congratulations.' },
    'performance.no': A ? { w: ['شكرًا', 'لك.'], s: 'على كل جهد قدّمته هالسنة. ونتطلّع لسنة أجمل معك.' } : { w: ['Thank', 'you.'], s: 'For every effort this year. We look forward to an even better one with you.' },
    'closing.yes': A ? { h: ['كل لحظة', 'كان لها أثر.'], s: `شكرًا ${nm}، لأنك جزء من عائلة قنوات.`, y: 'نشوفك في ذكريات 2027.' }
      : { h: ['Every moment', 'mattered.'], s: `Thank you, ${nm}, for being part of the Channels family.`, y: 'Here’s to 2027.' }
  };
  return m[ch + '.' + v];
};
J.pick = (pair, L) => pair[L === 'ar' ? 1 : 0];
J.month = (iso, L) => { const [y, m] = iso.split('-'); return `${months[L][m - 1]} ${y}`; };
})();

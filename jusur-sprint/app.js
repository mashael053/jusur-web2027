/* Jusur Home prototype. State lives in S; each render function draws one part of the phone. */
{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* On the official address the older versions open as their own build in v24/, so they stay exactly as they were */
const OFFICIAL = /^(jusur-home-prototype|app\.jusur\.design$)/.test(location.hostname)||/[?&]official\b/.test(location.search);
const DEFAULT = {wsr:'mgr', ver:'27', rlife:'newborn', tod:'auto', rgen:'m', lang:'en', role:'emp', att:'ready', min:0, wl:'both', tab:'tasks', card:0, notif:'few', nav:'home', calView:'day', calM:11, day:8, events:true, team:true, studio:true, rad:'sharp', wel:'6', nOn:true, face:false, evv:'cards', tmv:'fold', tmo:false, tmHint:true, dark:false, shade:'purple', located:false, finM:59, finTab:0, finHide:true, perfHide:false, react:{}, saved:{}, codes:{}};
let S, D, layer = null, sheet = null, dialog = null;
/* Version 26: SAR, ريال and ر.س become the Saudi riyal symbol (user, 26 Dec, 19:46). Beside an amount it stands on its left with a space, in Arabic too, as SAMA's guideline asks */
const RY = '\u20c1', ryl = x => { if(typeof x!=='string'||!v26()||!/SAR|ريال|ر\.س/.test(x)) return x; const a = (m,n)=>`\u2066${RY}\u00a0${n}\u2069`; return x.replace(/\bSAR (\d[\d,.]*\d|\d)/g,a).replace(/(\d[\d,.]*\d|\d) (?:SAR\b|ريال|ر\.س)/g,a).replace(/\bSAR\b|ريال|ر\.س/g,RY); };
const t = (en, ar) => ryl(S.lang === 'ar' ? ar : en);
const T = p => ryl(Array.isArray(p) ? p[S.lang === 'ar' ? 1 : 0] : p);
const ic = (n, c='') => `<svg class="ic ${c}" viewBox="${ICONS[n][0]}" aria-hidden="true">${ICONS[n][1]}</svg>`;
/* On light tiles the fingerprint keeps its purple to coral gradient */
const tile = n => ic(n==='finger' ? 'fingerColor' : n);
const chev2 = '<svg class="chev" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 6l4 4-4 4M10.5 6l4 4-4 4"/></svg>';
const chev = '<svg class="chev" viewBox="0 0 20 20" aria-hidden="true"><path d="M8 5l5 5-5 5"/></svg>';
const x = () => `<button class="x" data-a="close" aria-label="${t('Close','إغلاق')}">${ic('close')}</button>`;
const hm = m => String(Math.floor(m/60)).padStart(2,'0') + ':' + String(m%60).padStart(2,'0');
const START = 472; // 07:52

const MONTHS = [['January','يناير'],['February','فبراير'],['March','مارس'],['April','أبريل'],['May','مايو'],['June','يونيو'],['July','يوليو'],['August','أغسطس'],['September','سبتمبر'],['October','أكتوبر'],['November','نوفمبر'],['December','ديسمبر']];
const DAYS = [['Sunday','الأحد'],['Monday','الاثنين'],['Tuesday','الثلاثاء'],['Wednesday','الأربعاء'],['Thursday','الخميس'],['Friday','الجمعة'],['Saturday','السبت']];
const EVENTS = [
 {m:11,d:8,h:11,n:['Q1 planning kick-off','انطلاق تخطيط الربع الأول'],w:['Meeting room 4B','قاعة الاجتماعات 4B']},
 {m:11,d:8,h:15,n:['Wellness break: desk yoga','استراحة صحية: يوغا المكتب'],w:['HQ gym, level 2','نادي المقر، الدور 2']},
 {m:11,d:10,h:10,n:['Town hall with the CEO','لقاء مفتوح مع الرئيس التنفيذي'],w:['Auditorium','المسرح']},
 {m:13,d:8,hol:1,n:['Ramadan begins','بداية رمضان'],w:['Nationwide','جميع المناطق']},
 {m:13,d:22,hol:1,n:['Founding Day','يوم التأسيس'],w:['Nationwide','جميع المناطق']}];
/* Version 24 Dec lists the year's holidays (n = days off, sample dates from the design) beside the same work events */
const EV23 = [...EVENTS], EV24 = [...EVENTS.slice(0,3),
 ...[[13,22,1,'Foundation Day','يوم التأسيس'],[14,9,5,'Fitr Eid','عيد الفطر'],[16,17,5,'Hajj Eid','عيد الأضحى'],[19,28,1,'Long Weekend','إجازة نهاية أسبوع مطولة'],[20,23,1,'National Day','اليوم الوطني']].map(h=>({m:h[0],d:h[1],n:[h[3],h[4]],hol:1,off:h[2],w:['Nationwide','جميع المناطق']}))];
const loadEvents = () => EVENTS.splice(0,EVENTS.length,...(S.ver!=='23'?EV24:EV23));
/* Each channel holds one or more slides (p). A headline is split into lines with | ; rc = like, celebrate, support, insightful */
const STORIES = [
 {img:'news',ini:'CC',n:['News','الأخبار'],by:['Corporate Comms','التواصل المؤسسي'],m:['Weekly edition · No. 48','العدد الأسبوعي · 48'],rc:[64,32,19,13],p:[
  {h:['Five things|that moved|us this week','خمسة أحداث|حرّكتنا|هذا الأسبوع'],s:['Weekly news edition · 3 min','العدد الأسبوعي · 3 دقائق'],cta:['Read the edition','اقرأ العدد'],b:['The Digital Summit recap, the new travel policy, 4 million customers kept online during the storm, our running club hitting 600 members, and year-end evaluations closing Friday.','ملخص القمة الرقمية، وسياسة السفر الجديدة، وبقاء 4 ملايين عميل متصلين أثناء العاصفة، ووصول نادي الجري إلى 600 عضو، وإغلاق تقييمات نهاية العام يوم الجمعة.']}]},
 {img:'offers',ini:'EB',n:['Offers','العروض'],by:['Employee Benefits','مزايا الموظفين'],m:['2 offers for you','عرضان لك'],p:[
  {offer:0,h:['25% off|Hajj 1448|packages','خصم 25%|على باقات|حج 1448'],s:['Licensed operators · registration closes 31 Jan','شركات مرخّصة · يغلق التسجيل 31 يناير'],cta:['Get the offer','احصل على العرض']},
  {offer:1,img:'desert',h:['Car financing|support up to|SAR 2,000/mo','دعم تمويل|السيارات حتى|2,000 ر.س شهريًا'],s:['For grade 12+ with 2 years of service','للمرتبة 12 فأعلى مع خدمة سنتين'],cta:['Get the offer','احصل على العرض']}]},
 {img:'comms',ini:'CC',n:['Corporate communications','التواصل المؤسسي'],by:['Corporate Communications','التواصل المؤسسي'],m:['Official update','تحديث رسمي'],rc:[82,41,25,16],p:[
  {h:['Behind|the scenes:|Leap 2026','خلف|الكواليس:|ليب 2026'],s:['On the stand with the communications crew','في الجناح مع فريق التواصل'],cta:['Read the update','اقرأ التحديث'],b:['A look back at the week: the stand, the talks and the people behind them.','نظرة على الأسبوع: الجناح والجلسات ومن وقف خلفها.']},
  {pos:'zoom',h:['Town hall:|our 2027|priorities','اللقاء المفتوح:|أولوياتنا|في 2027'],s:['Recap and Q&A · 4 min read','الملخص والأسئلة · 4 دقائق'],cta:['Read the update','اقرأ التحديث'],b:['What we focus on next year, and answers to the questions you sent before the town hall.','ما سنركز عليه العام القادم، وإجابات الأسئلة التي أرسلتموها قبل اللقاء.']}]},
 {img:'people',ini:'PE',n:['People experience','تجربة الموظف'],by:['People Experience','تجربة الموظف'],m:['Celebrating our people','نحتفي بزملائنا'],rc:[31,28,14,4],p:[
  {cal:1,h:['Reem’s team|kept 4M|customers online','فريق ريم|أبقى 4 ملايين|عميل متصلين'],s:['Network Excellence Award 2026','جائزة تميّز الشبكة 2026']},
  {cm:1,img:'academy',h:['Say|congrats!','قل لهم|مبروك!'],s:['Leave a note for the team','اترك كلمة للفريق'],cta:['Write a note','اكتب كلمة']}]},
 {img:'sector',ini:'SI',n:['Sector','القطاع'],by:['Sector Insights','رؤى القطاع'],m:['Industry brief','موجز القطاع'],rc:[44,18,11,15],p:[
  {h:['What’s next|for the digital|sector','ما القادم|للقطاع|الرقمي'],s:['Sector brief · 3 min read','موجز القطاع · 3 دقائق'],cta:['Read the brief','اقرأ الموجز'],b:['Three shifts to watch: immersive services, private networks for industry, and AI in customer care.','ثلاثة تحولات تستحق المتابعة: الخدمات الغامرة، والشبكات الخاصة للصناعة، والذكاء الاصطناعي في خدمة العملاء.']},
  {img:'esim',h:['eSIM moves|into everyday|devices','الشريحة الإلكترونية|في أجهزتنا|اليومية'],s:['Watches, cars and more','الساعات والسيارات وغيرها'],cta:['Read the brief','اقرأ الموجز'],b:['More devices now ship without a SIM tray. Here is what that means for activation and support.','أجهزة أكثر تصدر دون منفذ شريحة. إليك أثر ذلك على التفعيل والدعم.']}]}];
const PAST = [['sector',['VR labs open on Floor 9','مختبرات الواقع الافتراضي في الدور 9'],['18 Nov','18 نوفمبر']],['esim',['eSIM now live for all staff','الشريحة الإلكترونية متاحة للجميع'],['13 Nov','13 نوفمبر']],['academy',['Academy intake for Q1 is open','فتح التسجيل في أكاديمية الربع الأول'],['7 Nov','7 نوفمبر']],['desert',['Solar sites hit 100% uptime','مواقع الطاقة الشمسية تعمل بنسبة 100%'],['30 Oct','30 أكتوبر']],['comms',['Recap: Leap 2026 week','ملخص أسبوع ليب 2026'],['21 Oct','21 أكتوبر']],['news',['New Riyadh HQ wing opens','افتتاح الجناح الجديد لمقر الرياض'],['9 Oct','9 أكتوبر']]];
const OFFERS = [
 {i:'HJ',n:['Hajj 1448 with licensed operators','حج 1448 مع شركات مرخّصة'],by:['Licensed Hajj operators','شركات حج مرخّصة'],e:['31 January 2027','31 يناير 2027'],l:['54 days left','متبقٍ 54 يومًا'],b:['Packages from approved partner operators, booked through Employee Benefits. Subject to availability and Hajj permit approval.','باقات من شركات معتمدة تُحجز عبر مزايا الموظفين، حسب التوفر وصدور تصريح الحج.'],c:'JUSUR-HAJJ25'},
 {i:'CF',n:['Car financing support','دعم تمويل السيارات'],by:['Employee Benefits','مزايا الموظفين'],e:['28 February 2027','28 فبراير 2027'],l:['82 days left','متبقٍ 82 يومًا'],b:['A monthly contribution of up to SAR 2,000 towards your car loan, for grade 12 and above with 2 years of service.','مساهمة شهرية تصل إلى 2,000 ر.س في قرض سيارتك، للمرتبة 12 فأعلى مع خدمة سنتين.'],c:'JUSUR-CAR2K'}];
const REACT = [['like','👍',['Like','إعجاب']],['celebrate','👏',['Celebrate','احتفاء']],['support','❤️',['Support','دعم']],['insight','💡',['Insightful','ملهم']]];
const AWARD = {st:1,m:11,d:10,h:14,n:['Network Excellence Award','جائزة تميّز الشبكة'],w:['Floor 12','الدور 12']};
const PEOPLE = [['FQ',['Faisal Al-Qahtani','فيصل القحطاني'],['Your manager · Product','مديرك · المنتجات']],['LS',['Lama Saad','لمى سعد'],['UX Designer','مصممة تجربة مستخدم']],['OH',['Omar Haddad','عمر حداد'],['Backend engineer','مهندس أنظمة']],['RD',['Reem Al-Dosari','ريم الدوسري'],['Network ops lead','قائدة عمليات الشبكة']],['SM',['Sara Al-Mutairi','سارة المطيري'],['HR Business Partner','شريك أعمال الموارد البشرية']]];
const FORMS = {
 leave:{n:['Book leave','حجز إجازة'],i:'cal',f:[['chips',['Type','النوع'],[['Annual leave','إجازة سنوية'],['Sick leave','إجازة مرضية'],['Emergency leave','إجازة طارئة']]],['date',['From','من'],'2027-01-10'],['date',['To','إلى'],'2027-01-12']]},
 room:{n:['Book a room','حجز قاعة'],i:'home',f:[['chips',['Room','القاعة'],[['Room 4B','قاعة 4B'],['Room 2A','قاعة 2A'],['Auditorium','المسرح']]],['date',['Date','التاريخ'],'2026-12-09'],['chips',['Time','الوقت'],['09:00','11:00','13:00','15:00']]]},
 adjust:{n:['Adjust attendance','تعديل الحضور'],i:'finger',f:[['chips',['What to adjust','المطلوب تعديله'],[['Check-in time','وقت الدخول'],['Check-out time','وقت الخروج']]],['time',['Correct time','الوقت الصحيح'],'08:00'],['area',['Reason','السبب']]]},
 letter:{n:['Request a letter','طلب خطاب'],i:'menu',f:[['chips',['Letter','الخطاب'],[['Salary certificate','شهادة راتب'],['Employment letter','خطاب تعريف'],['Experience letter','شهادة خبرة']]],['text',['Addressed to','موجّه إلى'],['To whom it may concern','إلى من يهمه الأمر']]]},
 remote:{n:['Work remotely','العمل عن بُعد'],i:'home',f:[['date',['Date','التاريخ'],'2026-12-13'],['area',['Reason','السبب']]]},
 trip:{n:['Book trip','حجز رحلة عمل'],i:'cal',f:[['text',['Destination','الوجهة'],['Jeddah','جدة']],['date',['From','من'],'2027-02-03'],['date',['To','إلى'],'2027-02-04']]}};
const COMMS = {announce:{n:['Announce','إعلان'],i:'cAnn'},recognise:{n:['Recognise','تقدير'],i:'cHeart'},poll:{n:['Poll','استطلاع'],i:'cPoll'},event:{n:['Event','فعالية'],i:'cEvent'}};
const TEAM = [['in',['In office','في المكتب'],10,'#4f008c'],['rem',['Remote','عن بُعد'],2,'#b81cf8'],['lv',['On leave','في إجازة'],1,'#dc8ffb'],['tr',['Business trip','رحلة عمل'],1,'#ff375e']];
const TEAMP = {in:[1,2,3,4],rem:[3,4],lv:[['MA',['Majed Al-Harbi','ماجد الحربي'],['Network engineer · back 18 Dec','مهندس شبكات · يعود 18 ديسمبر']]],tr:[2]};
/* name, purpose, dates, then for the tile: number of stops, or the city code */
const TRIPS = [[['Dubai → Bahrain → Shanghai','دبي ← البحرين ← شنغهاي'],['Regional visit','زيارة إقليمية'],['18–25 Jan','18–25 يناير'],3],[['Jeddah','جدة'],['Western region review','مراجعة المنطقة الغربية'],['3–4 Feb','3–4 فبراير'],'JED']];
const stops = r => r[3]>1 ? t(`Multi-city · ${r[3]} stops`,`عدة مدن · ${r[3]} محطات`) : '';

/* Work list per role. Items with ask:true need a decision; the others are opened and marked as done.
   Finished items leave the home row and stay in the full list. */
const WORK = () => ({
 emp:{tasks:[
   {id:'AM - 11555215',ask:true,n:['Annual Leave Cover','تغطية إجازة سنوية'],who:['Lama Saad','لمى سعد'],d:['22–24 Dec','22–24 ديسمبر'],when:['Today','اليوم']},
   {id:'AM - 11555208',n:['Cybersecurity Policy','سياسة الأمن السيبراني'],d:['Read and confirm by 17 Dec','اقرأ وأكّد قبل 17 ديسمبر'],when:['9 days left','متبقٍ 9 أيام']}],
  reqs:[
   {id:'AM - 11555198',n:['Salary Certificate','شهادة راتب'],d:['7 Dec 2026','7 ديسمبر 2026'],by:['HR Services','خدمات الموارد البشرية']},
   {id:'AM - 11555184',n:['Business Trip · Jeddah','رحلة عمل · جدة'],d:['6 Dec 2026','6 ديسمبر 2026'],by:['Faisal Al-Qahtani','فيصل القحطاني']},
   {id:'AM - 11555176',n:['Laptop Replacement','استبدال الحاسب المحمول'],d:['3 Dec 2026','3 ديسمبر 2026'],by:['IT Support','الدعم التقني']},
   {id:'AM - 11555141',n:['Business Card','بطاقة عمل'],d:['24 Nov 2026','24 نوفمبر 2026'],st:'done',gone:true},
   {id:'AM - 11555120',n:['Overtime · 4 Hours','عمل إضافي · 4 ساعات'],d:['19 Nov 2026','19 نوفمبر 2026'],st:'rej',gone:true}]},
 mgr:{tasks:[
   {id:'AM - 11555215',ask:true,n:['Annual Leave','إجازة سنوية'],who:['Lama Saad','لمى سعد'],d:['22–24 Dec','22–24 ديسمبر'],when:['Today','اليوم']},
   {id:'AM - 11555211',ask:true,n:['Business Trip','رحلة عمل'],who:['Omar Haddad','عمر حداد'],d:['18–25 Jan','18–25 يناير'],when:['Today','اليوم']},
   {id:'AM - 11555202',ask:true,n:['Overtime · 4 Hours','عمل إضافي · 4 ساعات'],who:['Reem Al-Dosari','ريم الدوسري'],d:['6 Dec','6 ديسمبر'],when:['Yesterday','أمس']}],
  reqs:[
   {id:'AM - 11555190',n:['New Hire · UX Designer','توظيف · مصمم تجربة'],d:['6 Dec 2026','6 ديسمبر 2026'],by:['Talent Acquisition','استقطاب المواهب']},
   {id:'AM - 11555165',n:['Training Budget','ميزانية تدريب'],d:['1 Dec 2026','1 ديسمبر 2026'],by:['Finance','المالية']},
   {id:'AM - 11555133',n:['Annual Leave · 2 Days','إجازة سنوية · يومان'],d:['20 Nov 2026','20 نوفمبر 2026'],st:'done',gone:true}]},
 hr:{tasks:[
   {id:'AM - 11555213',ask:true,n:['Story Approval','اعتماد قصة'],who:['Sara Al-Mutairi','سارة المطيري'],d:['Academy intake','التسجيل في الأكاديمية'],when:['Today','اليوم']},
   {id:'AM - 11555206',n:['Ramadan Hours Notice','إعلان دوام رمضان'],d:['Review the text by 13 Dec','راجع النص قبل 13 ديسمبر'],when:['5 days left','متبقٍ 5 أيام']}],
  reqs:[
   {id:'AM - 11555195',n:['Photographer Booking','حجز مصوّر'],d:['7 Dec 2026','7 ديسمبر 2026'],by:['Procurement','المشتريات']},
   {id:'AM - 11555172',n:['Auditorium Booking','حجز المسرح'],d:['2 Dec 2026','2 ديسمبر 2026'],by:['Facilities','المرافق']},
   {id:'AM - 11555129',n:['Newsletter Tool','أداة النشرة البريدية'],d:['18 Nov 2026','18 نوفمبر 2026'],st:'done',gone:true}]},
 lead:{tasks:[
   {id:'AM - 11555214',ask:true,n:['Budget Transfer','مناقلة ميزانية'],who:['Faisal Al-Qahtani','فيصل القحطاني'],d:['Q1 2027','الربع الأول 2027'],when:['Today','اليوم']},
   {id:'AM - 11555204',ask:true,n:['Senior Hire','توظيف قيادي'],who:['Sara Al-Mutairi','سارة المطيري'],d:['Network Ops','عمليات الشبكة'],when:['Yesterday','أمس']}],
  reqs:[
   {id:'AM - 11555188',n:['Business Trip · Dubai','رحلة عمل · دبي'],d:['6 Dec 2026','6 ديسمبر 2026'],by:['Travel Desk','مكتب السفر']},
   {id:'AM - 11555151',n:['Annual Leave · 3 Days','إجازة سنوية · 3 أيام'],d:['26 Nov 2026','26 نوفمبر 2026'],st:'done',gone:true}]}
});

const freshData = () => ({
 work:WORK(), seq:11555231,
 notes:[
  {k:'task',n:['Approve annual leave','اعتماد إجازة سنوية'],d:['Lama Saad · 22–24 Dec','لمى سعد · 22–24 ديسمبر'],p:['Waiting for you','بانتظارك'],c:'w',i:'cal'},
  {k:'req',n:['Request approved','تم اعتماد الطلب'],d:['Business card request','طلب بطاقة عمل'],p:['Approved','معتمد'],c:'h',i:'done'},
  {k:'req',n:['Request rejected','تم رفض الطلب'],d:['Overtime · 4 hours','عمل إضافي · 4 ساعات'],p:['Rejected','مرفوض'],c:'r',i:'close'},
  {k:'news',n:['New edition of Jusur News','عدد جديد من أخبار جسور'],d:['Five things that moved us this week','خمسة أحداث حرّكتنا هذا الأسبوع'],p:['News','أخبار'],c:'',i:'bell'}].map(n => ({...n, un:true})),
 cont:[{img:'news',n:['Five things that moved us this week','خمسة أحداث حرّكتنا هذا الأسبوع'],d:['Story · Published 2 days ago','قصة · نُشرت قبل يومين'],p:['Live','منشور'],c:'h'},{img:'majlis',n:['Ramadan working hours','ساعات العمل في رمضان'],d:['Story · Goes live Sun 13 Dec · 09:00','قصة · تُنشر الأحد 13 ديسمبر · 09:00'],p:['Scheduled','مجدول'],c:'w'},{img:'sector',n:['Family gaming & VR day','يوم الألعاب للعائلات'],d:['Event · Fri 18 Dec · 16:00','فعالية · الجمعة 18 ديسمبر · 16:00'],p:['Live','منشور'],c:'h'},{img:'academy',n:['Academy intake for Q1','التسجيل في أكاديمية الربع الأول'],d:['Announcement · Published 7 Nov','إعلان · نُشر 7 نوفمبر'],p:['Live','منشور'],c:'h'}],
 chat:[], comments:[[['FQ',['Faisal Al-Qahtani','فيصل القحطاني'],['The summit recap was great. Proud of the team!','ملخص القمة رائع. فخور بالفريق!'],['32m','32 د']],['LS',['Lama Saad','لمى سعد'],['Agreed, the network demo was 🔥','أتفق، عرض الشبكة كان 🔥'],['20m','20 د']],['OH',['Omar Haddad','عمر حداد'],['Will the full session be on Channels?','هل ستُنشر الجلسة كاملة في القنوات؟'],['1h','1 س']]],[],[],[['SM',['Sara Al-Mutairi','سارة المطيري'],['Well deserved, Reem and team!','تستاهلون يا ريم والفريق!'],['12m','12 د']]],[]]
});

/* ---------- home ---------- */
const W = () => D.work[S.role];
const count = k => W()[k].filter(c => !c.st).length;
const shown = k => W()[k].filter(c => !c.gone);
/* Which types to show: the panel's choice, minus any type that has nothing left */
const kinds = () => (S.wl==='tasks'?['tasks']:S.wl==='reqs'?['reqs']:['tasks','reqs']).filter(k => shown(k).length);
const tabName = k => k==='tasks' ? t('Tasks','المهام') : t('Requests','الطلبات');
const tabsHtml = ks => `<div class="tabs" role="tablist">${ks.map(k=>`<button class="tab" role="tab" aria-selected="${k===S.tab}" data-a="tab:${k}">${tabName(k)}<em>${count(k)}</em></button>`).join('')}</div>`;
/* Time and greeting (Version 27 Dec): the real time in Riyadh, everywhere. From 04:00 Good morning with the sun, from 12:00 Good afternoon with the sun, from sunset Good evening with the moon.
   Sunset is worked out for Riyadh, within about 2 minutes. The Time of day control can hold one of the three for a demo */
const sunsetAt = (d=new Date(),lat=24.71,lon=46.68) => { const n = Math.floor((d-Date.UTC(d.getUTCFullYear(),0,0))/864e5), r = Math.PI/180, b = 2*Math.PI*(n-81)/364, eq = 9.87*Math.sin(2*b)-7.53*Math.cos(b)-1.5*Math.sin(b), dec = 23.45*Math.sin(b)*r, h = Math.acos((Math.sin(-.833*r)-Math.sin(lat*r)*Math.sin(dec))/(Math.cos(lat*r)*Math.cos(dec)))/r; return Math.round(720-4*lon-eq+4*h)+180; }; /* minutes after midnight, Riyadh */
const HOLD = {am:START,pm:780,eve:1065}, riyadh = () => (Math.floor(Date.now()/6e4)+180)%1440;
const nowMin = () => !v27() ? START : HOLD[S.tod] ?? riyadh();
const dayPart = () => { if(!v27()) return START+S.min>=720&&S.att!=='ready'&&S.att!=='failed'?'pm':'am'; const m = HOLD[S.tod] ?? riyadh(); return m>=sunsetAt()||m<240?'eve':m>=720?'pm':'am'; };
/* check-in time: the moment of the hold. For the sample states it is set back by the hours already worked */
const inAt = () => v27() ? S.inAt ?? nowMin() : START, stampIn = () => { S.inAt = S.att==='ready'||S.att==='failed' ? null : S.tod==='am' ? START : (nowMin()-S.min+1440)%1440; };
const hmd = m => hm((m%1440+1440)%1440), clock = () => hmd(S.att==='ready' ? inAt() : S.att==='failed' ? (v27()?inAt():START+6) : inAt()+S.min);
const statusTime = () => v27()&&S.tod==='auto' ? hm(riyadh()) : clock();
const unread = () => S.notif === 'none' ? 0 : D.notes.filter(n => n.un).length + (S.notif === 'many' ? 20 : 0);
function attBar(){
 const a = S.att, done = a === 'done', on = a === 'work' || a === 'sync';
 const L = done ? [t('Day complete','اكتمل اليوم'), `<bdi dir="ltr">${hmd(inAt())} → ${clock()}</bdi>`]
  : on ? [t('Hold to check out','اضغط مطولًا للخروج'), t('Checked in ','تم الدخول ')+hmd(inAt())]
  : [t('Hold to check in','اضغط مطولًا للدخول'), t('Keep your finger on the square','أبقِ إصبعك على المربع')];
 return `<${done?'div':'button'} class="bar ${done?'done':on?'on':''}" id="bar" ${done?'':'data-hold'}>
  <span class="lab"><b>${L[0]}</b><span>${L[1]}</span></span>
  ${done||on?`<span class="time" dir="ltr">${hm(S.min)}</span>`:''}
  <span class="fill" aria-hidden="true">${ic(done?'done':'finger')}<span class="lab"><b>${t('Keep holding','استمر بالضغط')}</b><span>${t('Almost there','لحظات وننتهي')}</span></span></span></${done?'div':'button'}>`;
}
/* Time management under the check-in bar, three layouts picked in the control panel */
const statCells = l => l.map(s=>`<div class="stat"><b>${s[0]}</b><span>${T(s[1])}</span><i style="--w:${s[2]}%"></i></div>`).join('');
const tmTiles = () => `<div class="stats">${statCells([[1,['Absent<br>Days','أيام<br>الغياب'],10],[5,['Remote Days<br>Left','أيام العمل<br>عن بُعد'],100],[13,['Leave<br>Balance','رصيد<br>الإجازات'],52]])}
 <button class="stat tm" data-a="page:time">${chev}<span>${t('Time<br>Management','إدارة<br>الوقت')}</span></button></div>`;
const tmFold = () => `<div class="tm2 ${S.tmo?'open':''} ${S.tmHint?'hint':''}"><button class="tm2-i" data-a="tmFold" aria-expanded="${S.tmo}" aria-label="${t('Attendance summary','ملخص الحضور')}">${ic('timeM')}</button>
 <div class="tm2-r"><button class="tm2-c" data-a="page:time" ${S.tmo?'inert':''}><span>${t('Time Management','إدارة الوقت')}</span>${chev}</button>
 <div class="tm2-o" ${S.tmo?'':'inert'}>${statCells([[1,['Absent<br>Days','أيام<br>الغياب'],10],[5,['Remote<br>Days Left','أيام العمل<br>عن بُعد'],100],[13,['Leave<br>Balance','رصيد<br>الإجازات'],52]])}<button class="tm2-g" data-a="page:time" aria-label="${t('Time Management','إدارة الوقت')}">${chev}</button></div></div></div>`;
const tmRow = () => `<div class="tm3"><div class="tm3-s">${[[1,['Absent days','أيام الغياب'],10],[5,['Remote days left','أيام العمل عن بُعد'],100],[13,['Leave balance','رصيد الإجازات'],52]].map(s=>`<div><b>${s[0]}</b><span>${T(s[1])}</span><i style="--w:${s[2]}%"></i></div>`).join('')}</div><button class="tm3-g" data-a="page:time">${t('Time management','إدارة الوقت')}${chev}</button></div>`;
const attCard = () => `<section class="att" aria-label="${t('Attendance','الحضور')}">${attBar()}
 ${S.att==='failed'?`<div class="alert">${ic('warning')}<div><b>${t('Check-in not recorded','لم يُسجَّل دخولك')}</b><span>${t("We couldn't reach the attendance system. Try again.",'تعذّر الوصول إلى نظام الحضور. حاول مرة أخرى.')}</span></div><button class="btn" data-a="retryAtt">${t('Retry','إعادة')}</button></div>`:''}
 ${S.att==='sync'?`<div class="alert wait">${ic('warning')}<div><b>${t('Saved on your phone','محفوظ على جوالك')}</b><span>${t("We'll send it when you're back online.",'سنرسله عند عودة الاتصال.')}</span></div></div>`:''}
 ${{fold:tmFold,row:tmRow}[S.tmv]?.()||tmTiles()}</section>`;

function card(c, kind, full){
 if(S.ver!=='23') return card24(c,kind,full);
 const fin = c.st === 'done' && !c.wait, rej = c.st === 'rej' && !c.wait; // wait: decided here, now with the next step
 return `<div data-k="${kind}" class="card ${full?'full wide':''} ${fin?'fin':''} ${rej?'rej fin':''} ${c.wait?`wait ${c.fresh?'faded':''}`:c.dim&&!full?'dim':''} ${!c.ask||c.st?'wide':''}" ${c.wait?'aria-disabled="true"':`role="button" tabindex="0" data-a="item:${kind}:${c.id}"`}>
 <div class="top"><span><span class="tag ${kind==='reqs'?'o':''}">${kind==='reqs'?t('Request','طلب'):t('Task','مهمة')}</span></span><bdi class="num">${c.id}</bdi></div>
 <h3>${esc(T(c.n))}</h3><div class="d">${c.who?`<b style="font-weight:500">${T(c.who)}</b> · `:''}${esc(T(c.d))}</div>
 ${c.ask&&!c.st?`<div class="dec"><button data-a="reject:${c.id}" aria-label="${t('Reject','رفض')}">${ic('close')}</button><button class="ok" data-a="approve:${c.id}" aria-label="${t('Approve','اعتماد')}">${ic('done')}</button></div>`:''}
 <div class="prog"><i></i></div><div class="stg"><span>${t('Submitted','مُرسل')}</span><span>${t('In progress','قيد المعالجة')}</span><span>${rej?t('Rejected','مرفوض'):t('Completed','مكتمل')}</span></div></div>`;
}
/* Finished tasks and requests, still reachable from the empty state */
const history = () => ['tasks','reqs'].flatMap(k => W()[k].filter(c=>c.st&&!c.wait).map(c=>[c,k]));
function worklist(){
 const w = S.wl, head = `<h2 class="st">${t('Worklist','قائمة العمل')}</h2>`;
 const ks = kinds();
 if (w === 'empty' || (w !== 'load' && w !== 'err' && !ks.length)) { const h = history().length;
  return `<section>${head}<div class="mt"><div class="card msg"><span class="sq">${ic('done')}</span><b>${t('Nothing here yet','لا يوجد شيء حتى الآن')}</b><p>${t('You have no tasks or requests.','ليس لديك مهام أو طلبات.')}</p></div>${h?`<button class="card all" data-a="page:list"><span class="sq">${ic('menu')}</span>${t('See all','عرض الكل')}<small>${t(`${h} finished`,`${h} منتهية`)}</small></button>`:''}</div></section>`; }
 if (w === 'load') { const k = (a,b,c,d)=>`<i class="sk" style="inset-inline-start:${a}px;top:${b}px;width:${c}px;height:${d}px"></i>`, one = `<div class="card">${k(16,14,64,20)+k(200,16,72,16)+k(16,48,150,16)+k(16,72,84,12)+k(16,98,256,6)+k(16,108,54,10)}</div>`;
  return `<section aria-busy="true">${head}<div class="tabs"><i class="sk" style="position:relative;width:141px;height:33px"></i><i class="sk" style="position:relative;width:141px;height:33px"></i></div><div class="row-scroll" style="gap:10px;overflow:hidden">${one+one}</div></section>`; }
 if (!ks.includes(S.tab)) S.tab = ks[0] || 'tasks';
 const T1 = head + tabsHtml(ks);
 if (w === 'err') return `<section>${T1}<div class="card msg"><span class="sq e">${ic('warning')}</span><b>${t("Couldn't load your worklist",'تعذّر تحميل قائمة العمل')}</b><p>${t('Check your connection and try again.','تحقق من الاتصال وأعد المحاولة.')}</p><button class="btn" data-a="retryWl">${t('Retry','إعادة المحاولة')}</button></div></section>`;
 const each = ks.map(k => shown(k).map(c => [c,k]));
 /* Version 26: a task, a request, a task and so on, what is left over at the end (user, 26 Dec, 19:52) */
 const list = v26() ? Array.from({length:Math.max(...each.map(l=>l.length))},(_,i)=>each.flatMap(l=>l[i]?[l[i]]:[])).flat() : each.flat(), n = ks.reduce((a,k) => a+W()[k].length, 0);
 return `<section>${T1}<div class="row-scroll cards" id="cards">${list.map(([c,k])=>card(c,k)).join('')}<button class="card all" data-a="page:list"><span class="sq">${ic('menu')}</span>${t('See all','عرض الكل')}<small>${n} ${t('items','عناصر')}</small></button></div><div class="dots" id="dots">${[...list,0].map((_,i)=>`<i class="${i===S.card?'on':''}"></i>`).join('')}</div></section>`;
}
/* ---------- version 24 Dec, from Figma 4223:13395 ---------- */
const CLOCK = '<svg class="ck" viewBox="0 0 14 14" aria-hidden="true"><path d="M12.250 7a5.250 5.250 0 1 1-10.500 0 5.250 5.250 0 0 1 10.500 0zM7 3.500V7h2.600"/></svg>';
function card24(c, kind, full){
 const fin = c.st==='done'&&!c.wait, rej = c.st==='rej'&&!c.wait, req = kind==='reqs';
 const st = rej?t('Rejected','مرفوض'):fin?t('Completed','مكتمل'):req||c.wait?t('In Progress','قيد المعالجة'):t('Pending','بانتظارك');
 return `<div data-k="${kind}" class="card c24 ${full?'full':''} ${fin?'fin':''} ${rej?'rej':''} ${c.wait?`wait ${c.fresh?'faded':''}`:c.dim&&!full?'dim':''}" ${c.wait?'aria-disabled="true"':`role="button" tabindex="0" data-a="item:${kind}:${c.id}"`}>
 <div class="top"><span class="tag ${req?'q':''}">${req?t('Request','طلب'):t('Task','مهمة')}</span><span>${esc(T(req||c.st&&!c.wait?c.d:c.when||c.d))}</span></div><h3>${esc(T(c.n))}</h3>
 <div class="prog"><i></i></div><div class="stg"><span>${rej?ic('close'):fin?ic('done'):CLOCK}${st}</span><bdi>${c.id}</bdi></div></div>`;
}
/* One compact button instead of the full bar; it uses the same hold and the same scatter */
function hold24(){
 const done = S.att==='done', on = S.att==='work'||S.att==='sync', tx = done?t('Day complete','اكتمل اليوم'):on?t('Hold to check out','اضغط مطولًا للخروج'):t('Hold to check in','اضغط مطولًا للدخول');
 return `<${done?'div':'button'} class="hb ${done?'done':on?'on':''}" id="bar" ${done?'':'data-hold'}><i class="hf" aria-hidden="true"></i><span class="hi">${ic(done?'done':'finger')}</span><s></s><b>${tx}</b><b class="hw" aria-hidden="true">${t('Keep holding','استمر بالضغط')}</b>${done||on||v26()?`<span class="time" dir="ltr">${hm(done||on?S.min:0)}</span>`:''}</${done?'div':'button'}>`;
}
const alert24 = () => S.att==='failed'?`<div class="alert">${ic('warning')}<div><b>${t('Check-in not recorded','لم يُسجَّل دخولك')}</b><span>${t("We couldn't reach the attendance system. Try again.",'تعذّر الوصول إلى نظام الحضور. حاول مرة أخرى.')}</span></div><button class="btn" data-a="retryAtt">${t('Retry','إعادة')}</button></div>`
 :S.att==='sync'?`<div class="alert wait">${ic('warning')}<div><b>${t('Saved on your phone','محفوظ على جوالك')}</b><span>${t("We'll send it when you're back online.",'سنرسله عند عودة الاتصال.')}</span></div></div>`:'';
const two = n => String(n).padStart(2,'0');
const time24 = () => `<section><h2 class="st">${t('Time Management','إدارة الوقت')}</h2><div class="gp"><div class="tm24">${[['c',1,['Not Adjusted<br>Absent','غياب<br>غير معدّل']],['y',3,['Remote Work<br>Remaining','المتبقي من<br>العمل عن بُعد']],['g',13,['Annual Leave<br>Balance','رصيد الإجازة<br>السنوية']]].map(s=>`<div class="${s[0]}"><b>${two(s[1])}</b> <em>${t(s[1]===1?'Day':'Days',s[1]>10||s[1]===1?'يوم':'أيام')}</em><span>${T(s[2])}</span></div>`).join('')}</div><button class="more" data-a="page:time">${t('More','المزيد')}${chev2}</button></div></section>`;
const daysBox = e => `<span class="dys"><b>${two(e.off)}</b><small>${t(e.off>1?'Days':'Day',e.off>1?'أيام':'يوم')}</small></span>`;
const daysOff = e => t(e.off>1?`${e.off} days off`:'1 day off',e.off>1?`إجازة ${e.off} أيام`:'إجازة يوم واحد');
function events24(){
 if(!S.events) return ''; const l = EVENTS.filter(e=>e.hol);
 return `<section class="evsec"><h2 class="st">${t('Events','الفعاليات')}</h2><div class="gp">${S.noev?`<p class="none">${t('No upcoming events.','لا توجد فعاليات قادمة.')}</p>`:l.map(e=>`<button class="e24" data-a="event:${EVENTS.indexOf(e)}"><span class="dt"><b>${two(e.d)}</b><small>${S.lang==='ar'?T(evName(e)):evName(e)[0].slice(0,3)}</small></span><span class="n"><b>${T(e.n)}</b><small>${t('Holiday','إجازة')}</small></span>${daysBox(e)}</button>`).join('')}<button class="more" data-a="calYear">${t('More','المزيد')}${chev2}</button></div></section>`;
}
const evName = e => MONTHS[e.m%12];
const evDate = e => `${T(DAYS[new Date(2026,e.m,e.d).getDay()])}${t(',','،')} ${e.d} ${T(evName(e))} ${e.m>11?2027:2026}`;
const evTime = e => e.hol ? t('All day','طوال اليوم') : `<bdi dir="ltr">${hm(e.h*60)} – ${hm(e.h*60+60)}</bdi>`;
const evCard = (e,date=1) => `<button class="ev" data-a="event:${EVENTS.indexOf(e)}"><span class="dt ${date?'':'tm'}">${date?`<b>${e.d}</b><small>${S.lang==='ar'?T(evName(e)):evName(e)[0].slice(0,3).toUpperCase()}</small>`:e.hol?`<b>${t('All day','طوال اليوم')}</b>`:`<b dir="ltr">${hm(e.h*60)}</b>`}</span><span class="n"><b>${T(e.n)}</b><small>${date?(S.ver!=='23'&&e.off?t('Holiday','إجازة'):evTime(e)):T(e.w)}</small></span>${S.ver!=='23'?(e.off?daysBox(e):''):`<span class="kind ${e.hol?'h':''}">${e.hol?t('Holiday','إجازة'):t('Event','فعالية')}</span>`}</button>`;
/* Events as swipe cards: date, title, Hijri date, type at the end. The last card opens the calendar */
const evSwipe = e => `<div class="card evc" role="button" tabindex="0" data-a="event:${EVENTS.indexOf(e)}"><div class="evc-t"><span><b>${e.d}</b><small>${S.lang==='ar'?T(evName(e)):evName(e)[0].slice(0,3).toUpperCase()}</small></span><em class="kind ${e.hol?'h':''}">${e.hol?t('Holiday','إجازة'):t('Event','فعالية')}</em></div><h3>${T(e.n)}</h3><div class="d">${hijri(e.m,e.d)}</div></div>`;
const evRow = () => `<div class="row-scroll cards" id="evs">${EVENTS.map(evSwipe).join('')}<button class="card all" data-a="cal"><span class="sq">${ic('cal')}</span>${t('Open calendar','فتح التقويم')}<small>${EVENTS.length} ${t('events','فعاليات')}</small></button></div><div class="dots" id="evDots">${[...EVENTS,0].map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`;
function syncEv(){ const c = $('#evs'), x = Math.abs(c.scrollLeft), i = x+c.clientWidth >= c.scrollWidth-4 ? c.children.length-1 : Math.round(x/300); document.querySelectorAll('#evDots i').forEach((d,j)=>d.className = j===i?'on':''); }
function events(){
 if (!S.events) return '';
 return `<section class="evsec"><div class="sh"><h2 class="st">${t('Upcoming events','الفعاليات القادمة')}</h2>${S.evv==='list'||S.noev?`<button class="cal-btn" data-a="cal">${t('Calendar','التقويم')}${chev}</button>`:''}</div>
 ${S.noev?`<p class="none bx">${t('No upcoming events.','لا توجد فعاليات قادمة.')}</p>`:S.evv==='list'?EVENTS.map(e=>evCard(e)).join(''):evRow()}</section>`;
}
/* Calendar page. Months count from January 2026, so 11 is December 2026 and 13 is February 2027 */
const TODAY = {m:11,d:8}, isToday = (m,d) => m===TODAY.m&&d===TODAY.d;
const evOn = (m,d) => S.noev ? [] : EVENTS.filter(e=>e.m===m&&(d==null||(d>=e.d&&d<e.d+(e.off||1))));
const hijri = (m,d) => { try{ const p = Object.fromEntries(new Intl.DateTimeFormat((S.lang==='ar'?'ar':'en')+'-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long',year:'numeric'}).formatToParts(new Date(2026,m,d,12)).map(x=>[x.type,x.value])); return `${p.day} ${p.month} ${p.year} ${t('AH','هـ')}`; }catch(e){ return ''; } };
const wkHead = () => DAYS.map(d=>`<small>${S.lang==='ar'?d[1].slice(2,3):d[0][0]}</small>`).join('');
function dayCell(m,d,out){ const v = evOn(m,d), off = [5,6].includes(new Date(2026,m,d).getDay()), k = [...new Set(v.map(e=>e.hol?'h':'e'))];
 return `<button class="${out?'out ':''}${off?'off ':''}${isToday(m,d)?'today':''}" aria-pressed="${!out&&m===S.calM&&d===S.day}" aria-label="${evDate({m,d})}${v.length?t(`, ${v.length} on this day`,`، ${v.length} في هذا اليوم`):''}" data-a="day:${m}:${d}"><span>${d}</span><i>${k.map(c=>`<u class="${c}"></u>`).join('')}</i></button>`; }
const CAL = {
 day(){ const m = S.calM, s = S.day-new Date(2026,m,S.day).getDay(), v = evOn(m,S.day), all = v.filter(e=>e.hol), H = 52, now = +clock().slice(0,2)+(+clock().slice(3))/60;
  const cells = Array.from({length:7},(_,i)=>{ const x = new Date(2026,m,s+i), mm = (x.getFullYear()-2026)*12+x.getMonth(); return mm<0||mm>23?'<span></span>':dayCell(mm,x.getDate(),false); }).join('');
  return `<div class="wk">${wkHead()}${cells}</div><div class="day">${evDate({m,d:S.day})}<small>${hijri(m,S.day)}</small></div>
  ${all.map(e=>`<button class="allday" data-a="event:${EVENTS.indexOf(e)}"><b>${T(e.n)}</b><span>${t('All day','طوال اليوم')}</span></button>`).join('')}${v.length?'':`<p class="nil">${t('Nothing scheduled','لا يوجد شيء مجدول')}</p>`}
  <div class="hrs">${Array.from({length:12},(_,i)=>`<div class="hr"><span dir="ltr" ${isToday(m,S.day)&&Math.abs(now-i-7)<.35?'style="visibility:hidden"':''}>${hm((i+7)*60)}</span></div>`).join('')}${v.filter(e=>!e.hol).map(e=>`<button class="slot" style="top:${(e.h-7)*H+1}px" data-a="event:${EVENTS.indexOf(e)}"><b>${T(e.n)}</b>${T(e.w)}</button>`).join('')}${isToday(m,S.day)&&now>=7&&now<18?`<i class="now" style="top:${(now-7)*H}px"><em><bdi dir="ltr">${clock()}</bdi></em></i>`:''}</div>`; },
 month(){ const m = S.calM, first = new Date(2026,m,1).getDay(), n = new Date(2026,m+1,0).getDate(), rows = Math.ceil((first+n)/7)*7;
  return `<div class="wk mo">${wkHead()}${Array.from({length:rows},(_,i)=>{ const d = i-first+1; return d<1||d>n?'<span></span>':dayCell(m,d); }).join('')}</div>`; },
 year(){ const y = S.calM>11?1:0; return `<div class="yr">${Array.from({length:12},(_,j)=>{ const m = y*12+j, first = new Date(2026,m,1).getDay(), n = new Date(2026,m+1,0).getDate(), c = evOn(m).length;
  return `<button class="${m===TODAY.m?'cur':''}" data-a="calMonth:${m}" aria-label="${T(MONTHS[j])}${c?t(`, ${c} events`,`، ${c} فعاليات`):''}"><b>${T(MONTHS[j])}</b><span class="mini" aria-hidden="true">${Array.from({length:first+n},(_,i)=>{ const d = i-first+1, v = d>0?evOn(m,d):[]; return `<i class="${isToday(m,d)?'t':v.length?(v[0].hol?'h':'e'):''}">${d>0?d:''}</i>`; }).join('')}</span></button>`; }).join('')}</div>`; }
};
function calPage(){ const v = S.calView, m = S.calM, y = m>11?2027:2026, end = d => { const x = v==='year' ? (d<0?m<12:m>11) : v==='month' ? (d<0?m<=0:m>=23) : (d<0?m<=0&&S.day<8:m>=23&&S.day>24); return x?'disabled':''; };
 const here = evOn(m,S.day), rest = evOn(m).filter(e=>e.d!==S.day), yr = EVENTS.filter(e=>!S.noev&&(e.m>11?2027:2026)===y);
 const list = (n,l,d) => l.length?`<p class="sub">${n}</p>${l.map(e=>evCard(e,d)).join('')}`:'';
 return `<div class="page calp">${head(t('Calendar','التقويم'))}<div class="ctl">${strip([['day2',t('Day','يوم'),'calView:day'],['month2',t('Month','شهر'),'calView:month'],['year2',t('Year','سنة'),'calView:year']],['day','month','year'].indexOf(v),{id:'cal',cls:'st sm',label:t('View','طريقة العرض')})}<button class="tdy" data-a="calToday" ${v==='year'?(y===2026?'disabled':''):isToday(m,S.day)?'disabled':''}>${t('Today','اليوم')}</button><div class="arrows"><button class="pv" data-a="calMove:-1" ${end(-1)} aria-label="${t('Previous','السابق')}">${chev}</button><button data-a="calMove:1" ${end(1)} aria-label="${t('Next','التالي')}">${chev}</button></div></div>
 <h2 class="ttl" aria-live="polite">${v==='year'?y:`${T(MONTHS[m%12])} <span>${y}</span>`}</h2>
 <div class="cal">${CAL[v]()}</div>
 ${v==='month'?`<p class="sub dd"><b>${evDate({m,d:S.day})}</b><span>${hijri(m,S.day)}</span></p>${here.map(e=>evCard(e,0)).join('')||`<p class="nil box">${t('Nothing scheduled','لا يوجد شيء مجدول')}</p>`}${list(t('Also this month','أيضًا هذا الشهر'),rest,1)}`:v==='year'?list(t(`Events in ${y}`,`فعاليات ${y}`),yr,1):''}
 ${S.ver!=='23'?'':`<p class="key"><span><u class="e"></u>${t('Event','فعالية')}</span><span><u class="h"></u>${t('Holiday','إجازة')}</span></p>`}</div>`; }
const person = (p, extra='') => `<div class="per"><span class="ini">${p[0]}</span><div><b>${T(p[1])}</b><span>${T(p[2])}</span></div>${extra}</div>`;
const team = () => { const m = TEAMP.lv[0], who = t('Danial Khan','دانيال خان'); return `<section><div class="box tmb"><div class="tmb-h"><h2>${t('Team today','الفريق اليوم')}</h2><button data-a="sheet:team:in">${t('14 members','14 عضوًا')}</button></div>
 <div class="tmb-n">${TEAM.map(x=>`<button data-a="sheet:team:${x[0]}"><b>${x[2]}</b><span>${T(x[1])}${chev}</span></button>`).join('')}</div><div class="tmb-b">${TEAM.map(x=>`<i style="flex:${x[2]};background:${x[3]}"></i>`).join('')}</div>
 <div class="tmb-l" aria-hidden="true">${TEAM.map(x=>`<span><i style="background:${x[3]}"></i>${T(x[1])}</span>`).join('')}</div><h3>${t('On leave today','في إجازة اليوم')}</h3>
 <div class="tmb-p"><span class="av">${m[0]}</span><div><b>${T(m[1])}</b><span>${T(m[2])}</span></div><em>${t('On leave','في إجازة')}</em></div>
 <div class="tmb-p dg"><span class="av">DK</span><div><small>${t('Delegate','المفوَّض')}</small><b>${who}</b><span>${t('Senior engineer','مهندس أول')}</span></div><button data-a="reach:call" aria-label="${t('Call','اتصال بـ')} ${who}">${ic('call')}</button><button data-a="reach:chat" aria-label="${t('Message','مراسلة')} ${who}">${ic('chat')}</button></div></div></section>`; };
const contRow = c => `<div class="cont"><img src="img/${c.img}.jpg" alt=""><div><b>${esc(T(c.n))}</b><span>${T(c.d)}</span></div><span class="stt ${c.c}">${T(c.p)}</span></div>`;
const studio = () => `<section><div class="sh"><h2 class="st">${t('Comms studio','استوديو التواصل')}</h2><button class="cal-btn" data-a="sheet:insights">${t('Insights','الإحصائيات')}${chev}</button></div><div class="box cs"><div class="quad">${Object.entries(COMMS).map(([k,v])=>`<button data-a="sheet:comms:${k}"><span class="sq">${ic(v.i)}</span>${T(v.n)}</button>`).join('')}</div><div class="cs-h"><span>${t('Your content','محتواك')}</span><button data-a="sheet:content">${t('See all','عرض الكل')}<b>${D.cont.length}</b></button></div>${D.cont.slice(0,3).map(contRow).join('')}</div></section>`;
const leader = () => `<section class="att"><div class="box"><div class="sh"><b class="md">${t('Upcoming business trips','رحلات العمل القادمة')}</b><button class="btn line" data-a="sheet:form:trip">${t('Book trip','حجز رحلة')}</button></div><div class="trl">${TRIPS.map((r,i)=>`<button data-a="sheet:trip:${i}">${r[3]>1?`<span class="ti m">${ic('plane')}<u>${r[3]}</u></span>`:`<span class="ti">${r[3]}</span>`}<div><b>${T(r[0])}</b><span>${stops(r)?`<em>${stops(r)}</em> · `:''}${T(r[1])}</span></div><strong>${T(r[2])}</strong>${chev}</button>`).join('')}</div>
 <div class="sh" style="margin:22px 0 0"><span><b style="font-size:30px;color:var(--pt)">13</b> ${t('of 25 leave days left','من 25 يوم إجازة متبقية')}</span><button class="btn line" data-a="sheet:form:leave">${t('Book leave','حجز إجازة')}</button></div><div class="meter"><i style="width:52%"></i></div><small>${t('12 taken · 3 booked, 3–5 Jan','12 مستخدمة · 3 محجوزة، 3–5 يناير')}</small></div></section>`;

/* the greeting changes in place while the app is open */
const greetNow = () => { if(S.nav!=='home'||!$('.greet .sun')) return; const x = document.createElement('div'); x.innerHTML = headHtml(); ['span','.sun'].forEach(q=>{ $('.greet '+q).textContent = x.querySelector('.greet '+q).textContent; }); };
function headHtml(){
 const dp = dayPart(), u = unread();
 return `<button class="glass greet" data-a="sheet:profile" aria-label="${t('Your profile','ملفك الشخصي')}"><img src="img/avatar.jpg" alt=""><span>${dp==='eve'?t('Good evening','مساء الخير'):dp==='pm'?t('Good afternoon','مساء الخير'):t('Good morning','صباح الخير')}</span>${S.nav==='home'?`<i class="sun" aria-hidden="true">${dp==='eve'?'🌙':v27()?'☀️':'🌞'}</i>`:''}</button>
 <div class="glass acts"><button data-a="page:search" aria-label="${t('Search','بحث')}">${ic('search')}</button><button data-a="sheet:notes" aria-label="${t('Notifications','الإشعارات')}${u?`, ${u}`:''}">${ic('bell')}${u?`<span class="dotn">${u}</span>`:''}</button></div>`;
}
/* Your 2026 Story: the recap of Faisal's year, from jusur-your-2026-story.vercel.app (user, 26 Dec, 19:32). Its own code is in recap/, kept apart in a shadow root because both use names such as .head */
const RCT = ['Your 2026 Journey','قصتك في 2026'];
const rcCard = () => { const r = D.recap||{}; return `<button class="story new rcs${r.done?' seen':''}" data-a="recap" aria-label="${T(RCT)}${r.done?', '+t('watched','تمت مشاهدتها'):''}"><i class="cv rcv${r.done?' n':''}${v27()?' s':''}" dir="ltr" aria-hidden="true"><b>20</b><b>${r.done?27:26}</b><u></u></i><span>${T(RCT)}</span><em class="cap" aria-hidden="true">${T(RCT)}</em></button>`; };
let rcL = null, rcP = null, rcN = false;
const rcLoad = () => rcL ||= (async()=>{ for(const f of ['content','data','engine','scenes','scenes27']) await new Promise((ok,no)=>{ const e = document.createElement('script'); e.src = `recap/${f}.js`; e.onload = ok; e.onerror = no; document.head.append(e); }); await Promise.all([window.J26.loadFonts(),fetch('recap/recap.css').then(x=>{ if(!x.ok) throw 0; return x.text(); }).then(x=>rcCss=x)]); })().catch(e=>{ rcL = null; throw e; });
let rcCss = '';
const rcInert = v => [...$('#screen').children].forEach(n=>{ if(n.id!=='rcx') n.inert = v; });
const rcEmp = () => { const e = window.J26.employees[0]; return v27()?{...e,life:[S.rlife],gender:S.rgen}:e; };
function rcMake(start,from){
 const J = window.J26, x = $('#rcx'), sc = $('#screen');
 const p = new J.Player({host:x.shadowRoot.querySelector('.rch'),emp:rcEmp(),lang:S.lang,start,from,manual:v27(),reduced:calmNow(),
  onstate:v=>{ const o = D.recap||{}; D.recap = {i:v.i,done:o.done||v.done}; }, onclose:q=>{ if(q.i===q.seq.length-1) D.recap.done = true; rcClose(q); }});
 const ink = () => { sc.dataset.rc = p.el.dataset.ink||'light'; sc.classList.toggle('rcheld',p.el.classList.contains('is-held')); }; new MutationObserver(()=>{ if(rcP===p) ink(); }).observe(p.el,{attributes:true,attributeFilter:['data-ink','class']});
 return p;
}
async function openRecap(){
 if(rcP||rcN) return; rcN = true; try { await rcLoad(); const J = window.J26; J.use(v27()); if(v27()) await J.loadIll(J.illFor(rcEmp(),J.sequence(rcEmp()).seq)); } catch { rcN = false; return toast(t('The story could not load. Try again.','تعذّر تحميل القصة. حاول مرة أخرى.')); } rcN = false;
 const c = $('#view .rcs'); if(!c||layer||sheet) return; const x = document.createElement('div'); x.id = 'rcx'; const sh = x.attachShadow({mode:'open'}); sh.innerHTML = `<style>:host{all:initial}.rch{position:absolute;inset:0}button{font:inherit}${rcCss.replace(/url\((['"]?)(img|fonts)\//g,`url($1${new URL('recap/',location.href).href}$2/`)}</style><div class="rch"></div>`; $('#screen').append(x);
 const o = spot(c), q = c.querySelector('u'), a = $('#screen').getBoundingClientRect(), b = q.getBoundingClientRect(), W = a.width/scale, H = a.height/scale, k = Math.min(W/430,H/932), r = D.recap||{};
 const from = {x:((b.left-a.left)/scale-W/2)/k+215,y:((b.top-a.top)/scale-H/2)/k+466,w:Math.max(6,b.width/scale/k),h:Math.max(6,b.height/scale/k),c:'#FF375E',o:1,r:0};
 rcP = rcMake(r.done?0:r.i||0,from); rcInert(true); const e = rcP.el;
 if(!calmNow()&&o) e.animate([{clipPath:rcClip(c)},{clipPath:'inset(0px 0px 0px 0px round 0px)'}],{duration:620,easing:'cubic-bezier(.7,0,.18,1)'}); else e.animate([{opacity:0},{opacity:1}],200);
 rcP.start();
}
const rcClip = c => { const a = $('#screen').getBoundingClientRect(), b = c.getBoundingClientRect(); return `inset(${(b.top-a.top)/scale}px ${(a.right-b.right)/scale}px ${(a.bottom-b.bottom)/scale}px ${(b.left-a.left)/scale}px round ${getComputedStyle(c).borderRadius})`; };
function rcEnd(){ if(!rcP) return; const p = rcP; rcP = null; p.destroy(); $('#rcx')?.remove(); delete $('#screen').dataset.rc; $('#screen').classList.remove('rcheld'); rcInert(false); }
function rcClose(p){
 delete $('#screen').dataset.rc; const old = $('#view .rcs'); if(old) old.outerHTML = rcCard(); const c = $('#view .rcs'), o = c&&spot(c), e = p.el, m = e.style.transform||'none', no = 'inset(0px 0px 0px 0px round 0px)';
 const an = o&&!calmNow() ? e.animate([{clipPath:no,transform:m,opacity:1},{opacity:1,offset:.72},{clipPath:rcClip(c),transform:'none',opacity:0}],{duration:480,easing:'cubic-bezier(.7,0,.18,1)',fill:'forwards'}) : e.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'});
 an.onfinish = () => { if(rcP===p) rcEnd(); $('#view .rcs')?.focus({preventScroll:true}); };
}
/* Language changed from the controls while it is open: the same story in the new language */
function rcLang(){ if(!rcP||rcP.closing||rcP.lang===S.lang) return; const o = rcP, i = o.i; rcP = rcMake(i,null); rcP.start(); o.destroy(); rcInert(true); }
function home(){
 const n24 = S.ver!=='23', ld = S.role==='lead';
 return `<div class="hero ${S.role==='lead'?'lead':S.tmv==='fold'?'fold':''}"><div class="head-space"></div>
 ${n24?`<button class="hl" data-a="highlights">${t('Highlights','المختارات')}${chev}</button>`:''} <div class="row-scroll stories d1">${S.role==='hr'?`<button class="story add" data-a="sheet:comms:announce">${ic('add','plus')}<span>${t('Add story','إضافة قصة')}</span><em class="cap" aria-hidden="true">${t('Add story','إضافة قصة')}</em></button>`:''}${v26()?rcCard():''}${STORIES.map((s,i)=>`<button class="story new${n24&&D.seen?.[i]?' seen':''}" data-a="story:${i}"${n24&&D.seen?.[i]?` aria-label="${T(s.n)}, ${t('watched','تمت مشاهدتها')}"`:''}><svg class="cv ia" viewBox="${VB[s.img]}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[s.img]}</svg><span>${T(s.n)}</span><em class="cap" aria-hidden="true">${T(s.n)}</em></button>`).join('')}</div>
 ${n24?(ld?'':hold24()):ld?leader():attCard()}</div>
 <div class="secs">${n24?(ld?leader():alert24()+time24()):''}${S.team&&(S.role==='mgr'||S.role==='lead')?team():''}${worklist()}${S.studio&&S.role==='hr'?studio():''}${n24?events24():events()}</div>`;
}
const TICK = '<svg class="vf" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0l2.6 2.3 3.5-.4.8 3.4L20 7.2l-1.3 3.2 1.3 3.2-3.1 1.9-.8 3.4-3.5-.4L10 20l-2.6-1.5-3.5.4-.8-3.4L0 13.6l1.3-3.2L0 7.2l3.1-1.9.8-3.4 3.5.4z" fill="#ff375e"/><path d="M6.3 10.3l2.5 2.4 5-5" fill="none" stroke="#fff" stroke-width="1.8"/></svg>';
let chTab = 0, chI = 0;
/* Version 26: every Highlights channel has its own short profile, under the same name as its card (user, 26 Dec, 22:28). Order as in STORIES. Sample content */
const CHAN = [
 {d:["Your weekly digest of what's moving Jusur.",'ملخصك الأسبوعي لما يحدث في جسور.'],past:PAST},
 {d:['Discounts and benefits for you and your family.','خصومات ومزايا لك ولعائلتك.'],past:[['esim',['Family eSIM lines at half price','شرائح العائلة بنصف السعر'],['12 Nov','12 نوفمبر']],['majlis',['15% off at partner cafés','خصم 15% في مقاهي الشركاء'],['3 Nov','3 نوفمبر']],['academy',['Course fees covered this quarter','تغطية رسوم الدورات هذا الربع'],['24 Oct','24 أكتوبر']]]},
 {d:['Official updates from the company and its leaders.','التحديثات الرسمية من الشركة وقيادتها.'],past:[['news',['All Riyadh teams under one roof','فرق الرياض في مقر واحد'],['16 Nov','16 نوفمبر']],['majlis',['Open majlis with the leadership','مجلس مفتوح مع القيادة'],['5 Nov','5 نوفمبر']],['academy',['Women in tech week','أسبوع المرأة في التقنية'],['22 Oct','22 أكتوبر']]]},
 {d:['The people behind the work, and their moments.','زملاؤنا ولحظاتهم المميزة.'],past:[['majlis',['Welcome to our new joiners','أهلًا بزملائنا الجدد'],['17 Nov','17 نوفمبر']],['comms',['Long service awards evening','أمسية تكريم سنوات الخدمة'],['6 Nov','6 نوفمبر']],['sector',['Bring your kids to work day','يوم أبناء الموظفين'],['27 Oct','27 أكتوبر']]]},
 {d:['Short briefs on telecom and technology.','موجزات قصيرة عن الاتصالات والتقنية.'],past:[['people',['Solar power for remote towers','الطاقة الشمسية للأبراج النائية'],['14 Nov','14 نوفمبر']],['news',['Smart city networks in Riyadh','شبكات المدينة الذكية في الرياض'],['4 Nov','4 نوفمبر']],['comms',['5G at large events','الجيل الخامس في الفعاليات الكبرى'],['25 Oct','25 أكتوبر']]]}];
const chName = i => v26() ? T(STORIES[i].n) : t('Jusur News','أخبار جسور'), chMark = (i,cls) => chIc(STORIES[i].img,cls,i?STORIES[i].ini:'JN'), chMuted = () => v26()&&chI ? !!S.mutes?.[chI] : S.muted;
/* Version 26: the approved channel icons in place of the initials (user, 26 Dec, 21:19). Sector has none yet and keeps its initials */
const chIc = (k,cls,ini) => v26()&&/^(news|offers|comms|people)$/.test(k) ? `<img class="${cls} cic" src="img/ch-${k}.svg" alt="">` : `<span class="${cls}">${ini}</span>`;
const channels = over => { const c = CHAN[chI], now = STORIES[chI].p.map((p,k)=>`<button class="story" data-a="story:${chI}:${k}"><img src="img/${p.img||STORIES[chI].img}.jpg" alt=""><em>${t('Today','اليوم')}</em><span>${T(p.h).replace(/\|/g,' ')}</span></button>`);
 return `<div class="page chp">${over?`<button class="rnd dn" data-a="${sv?'profClose':'closeLayer'}" aria-label="${t('Back to story','رجوع للقصة')}">${chev}</button>`:''}<button class="rnd bl ${chMuted()?'':'on'}" data-a="follow" aria-pressed="${!chMuted()}" aria-label="${t('Channel alerts','تنبيهات القناة')}">${ic('bell')}</button>
 <div class="ch-head ${over?'ov':''}"><div class="ch-id">${chMark(chI,'av')}<div><h2${chName(chI).length>20?" class=\"lgn\"":""}>${chName(chI)} ${TICK}</h2><small>${t('Official channel','قناة رسمية')}</small></div></div><p>${T(c.d)}</p>
 ${strip([['pin2',`${t('Pinned','المثبّتة')} · ${c.past.length+now.length}`,'chTab:0'],['star2',`${t('Highlights','المختارات')} · ${c.past.length}`,'chTab:1']],chTab,{id:'chan',cls:'st onp',label:t('Channel','القناة')})}</div>
 <div class="ch-grid">${chTab?'':now.join('')}${c.past.map((c,i)=>`<button class="story" data-a="past:${i}"><img src="img/${c[0]}.jpg" alt=""><span><small>${T(c[2])}</small>${T(c[1])}</span></button>`).join('')}</div>${chTab?`<p class="ch-note">${t('Stories move to Highlights after 24 hours.','تنتقل القصص إلى المختارات بعد 24 ساعة.')}</p>`:''}</div>`; };
const li = (i,a,b,act,end='') => `<${act?`button data-a="${act}"`:'div'} class="li"><span class="sq">${tile(i)}</span><div><b>${a}</b><span>${b}</span></div>${end||(act?chev:'')}</${act?'button':'div'}>`;

/* ---------- full pages ---------- */
const head = n => `<header><button class="back" data-a="closeLayer" aria-label="${t('Back','رجوع')}">${chev}</button><span>${n}</span></header>`;
const PAGES = {
 list(){ if(S.wl==='empty'||!kinds().length) return `<div class="page">${head(t('Worklist','قائمة العمل'))}<p class="sub" style="margin-bottom:8px">${t('In progress','قيد المعالجة')}</p><p class="nil box">${t('You have no tasks or requests.','ليس لديك مهام أو طلبات.')}</p><p class="sub" style="margin-bottom:8px">${t('Finished','منتهية')}</p>${history().map(([c,k])=>card(c,k,1)).join('')}</div>`;
  const ks = S.wl==='tasks'?['tasks']:S.wl==='reqs'?['reqs']:['tasks','reqs']; if(!ks.includes(S.tab)) S.tab = ks[0];
  const all = W()[S.tab], open = all.filter(c=>!c.st||c.wait), fin = all.filter(c=>c.st&&!c.wait), g = (n,l) => l.length?`<p class="sub" style="margin-bottom:8px">${n}</p>${l.map(c=>card(c,S.tab,1)).join('')}`:'';
  return `<div class="page">${head(t('Worklist','قائمة العمل'))}${tabsHtml(ks)}${g(t('In progress','قيد المعالجة'),open)}${g(t('Finished','منتهية'),fin)}</div>`; },
 time(){ const out = S.att==='ready'||S.att==='failed', m = out?0:S.min;
  return `<div class="page">${head(t('Time management','إدارة الوقت'))}<p style="color:var(--mute2)">${t('Today · Tue 8 Dec','اليوم · الثلاثاء 8 ديسمبر')}</p><div class="big">${t(`${Math.floor(m/60)}h ${String(m%60).padStart(2,'0')}m`,`${Math.floor(m/60)} س ${String(m%60).padStart(2,'0')} د`)}</div><div class="meter"><i style="width:${Math.min(100,m/4.8)}%"></i></div>
  <div class="grid2"><div><b>${out?'–':hmd(inAt())}</b><span>${t('Check-in','الدخول')}</span></div><div><b>${S.att==='done'?clock():'–'}</b><span>${t('Check-out','الخروج')}</span></div><div><b>${hm(Math.max(0,480-m))}</b><span>${t('Remaining','المتبقي')}</span></div><div><b dir="ltr">${(16.8+m/60).toFixed(1)} / 40</b><span>${t('Weekly working hours','ساعات العمل الأسبوعية')}</span></div></div>
  <div class="wkbars">${[[84],[84],[m/4.8*.84,1],[0],[0]].map((b,i)=>`<div class="${b[1]?'n':''}"><i style="--h:${b[0]}px"></i>${T(DAYS[i]).slice(0,S.lang==='ar'?9:3)}</div>`).join('')}</div>
  <p class="sub">${t('Services','الخدمات')}</p>${li('menu',t('Attendance overview','نظرة على الحضور'),t('This month','هذا الشهر'),'sheet:over')}${['adjust','remote','leave'].map(f=>li(FORMS[f].i,T(FORMS[f].n),t('New request','طلب جديد'),'sheet:form:'+f)).join('')}</div>`; },
 cal: calPage,
 high: () => channels(true),
 search(){ return `<div class="page"><header><button class="back" data-a="closeLayer" aria-label="${t('Back','رجوع')}">${chev}</button><label class="fld" style="flex:1;margin:0;margin-inline-start:8px"><input id="q" type="search" autocomplete="off" aria-label="${S.ver==='23'?t('Search','بحث'):t('Search people','ابحث عن الأشخاص')}" placeholder="${S.ver==='23'?t('Search people, requests, events','ابحث عن أشخاص أو طلبات أو فعاليات'):t('Search people','ابحث عن الأشخاص')}"></label></header><div id="results">${results('')}</div></div>`; },
 ai(){ return `<div class="page ${v11()?'ai11':''}">${v11()?`<header><span>${t('Musaed AI','مساعد الذكي')}</span></header>`:head(t('Musaed AI','مساعد الذكي'))}<div class="chat" id="chat">${chat()}</div></div><form class="ask ${v11()?'ask11':''}" id="ask"><input id="askq" autocomplete="off" aria-label="${t('Ask me anything','اسألني')}" placeholder="${t('Ask me anything…','اسألني أي شيء…')}"><button class="btn">${t('Send','إرسال')}</button></form>`; }
};
const QS = [['How much leave do I have?','كم رصيد إجازاتي؟'],['Check me in','سجّل دخولي'],['I need a salary certificate','أحتاج شهادة راتب'],['Find a free room','ابحث عن قاعة متاحة']];
const chat = () => D.chat.length ? D.chat.map(m=>`<p class="${m[0]}">${esc(m[1])}</p>`).join('') : `<img src="img/ai.jpg" alt=""><h2>${t("What's happening today?",'كيف أساعدك اليوم؟')}</h2>${QS.map((q,i)=>`<button class="btn line" data-a="ask:${i}">${T(q)}</button>`).join('')}`;
function results(q){
 q = q.trim().toLowerCase(); const hit = a => !q || a.some(s=>s.toLowerCase().includes(q));
 const p = PEOPLE.filter(p=>hit([...p[1],...p[2]])).map(p=>person(p)).join(''),
  f = Object.entries(FORMS).filter(([,v])=>hit(v.n)).map(([k,v])=>li(v.i,T(v.n),t('Request','طلب'),'sheet:form:'+k)).join(''),
  e = EVENTS.map((e,i)=>[e,i]).filter(([e])=>hit(e.n)).map(([e,i])=>li('cal',T(e.n),evDate(e),'event:'+i)).join('');
 const g = (n,h) => h?`<p class="sub">${n}</p>${h}`:'';
 if(S.ver!=='23') return p ? `<div class="ponly">${p}</div>` : `<p class="empty">${t('No people found. Try another name.','لا يوجد أشخاص بهذا الاسم. جرّب اسمًا آخر.')}</p>`;
 return g(t('People','الأشخاص'),p)+g(t('Requests','الطلبات'),f)+g(t('Events','الفعاليات'),e) || `<p class="empty">${t('No results. Try a name or a request.','لا توجد نتائج. جرّب اسمًا أو نوع طلب.')}</p>`;
}

/* ---------- sheets ---------- */
let filt = 'all', chips = {};
const noteText = n => { if(n.k!=='task') return [v26()&&n.k==='news'?['New weekly edition','العدد الأسبوعي الجديد']:n.n,n.d,n.p,n.c]; const c = W().tasks[0]; return [c.n, c.who?[0,1].map(i=>c.who[i]+' · '+c.d[i]):c.d, c.st==='rej'?['Rejected','مرفوض']:c.wait?['Approved','معتمد']:c.st?['Done','منجزة']:n.p, c.st==='rej'?'r':c.st?'h':n.c]; };
/* Line icons for the profile sheet */
const LN = Object.fromEntries(Object.entries({
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path class="c" d="M12 3.200C7 8.500 7 15.500 12 20.800C17 15.500 17 8.500 12 3.200z"/>',
 moon:'<path d="M20.500 14.500A9 9 0 0 1 9.500 3.500a9 9 0 1 0 11 11z"/><circle class="c" cx="17" cy="6.500" r="2"/>',
 sun:'<path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800"/><circle class="c" cx="12" cy="12" r="4"/>',
 sliders:'<path d="M3 6h11M18 6h3M3 12h4M11 12h10M3 18h12M19 18h2M16 4v4M9 10v4M17 16v4"/>',
 file:'<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
 bell:'<path d="M6 16.500V10.500a6 6 0 0 1 12 0v6M3.500 16.500h17M12 4.500V2.500"/><path class="c" d="M9.500 20h5"/>',
 face:'<path d="M3.500 8V3.500H8M16 3.500h4.500V8M20.500 16v4.500H16M8 20.500H3.500V16"/><path class="c" d="M9 8.500v2M15 8.500v2M12.200 8.500v4.500h-1.200M8.500 15.500c2 1.700 5 1.700 7 0"/>',
 finger:'<path d="M6.300 4.700C8 3.500 9.900 2.900 12 2.900s4 .6 5.700 1.800M3.400 9.800C5.100 7.100 8.300 5.900 12 5.900s6.900 1.200 8.600 3.900M4.700 18c1.200-1.700 1.700-3.400 1.700-5.200C6.400 10.400 8.900 9 12 9s5.600 1.400 5.600 3.800c0 2.300 0 4.300-.7 6.700"/><path class="c" d="M7.700 20.900c1.400-2.200 2-4.700 2-7.600 0-.8 1-1.300 2.300-1.300s2.300.5 2.300 1.300c0 3-.5 5.600-1.700 8.200"/>',
 pin:'<path d="M12 21.500C16.800 16.500 19 13 19 9.700a7 7 0 0 0-14 0C5 13 7.200 16.500 12 21.500z"/><circle class="c" cx="12" cy="9.700" r="2.500"/>',
 head:'<path d="M4 13.500V11.500a8 8 0 0 1 16 0v2M4 13h3.500v6H4zM20 13h-3.500v6H20z"/><path class="c" d="M18.300 19v2.500H13.500"/><circle class="c" cx="12" cy="21.300" r="1.200"/>',
 lock:'<path d="M6 11h12v9H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11"/>'
}).map(([k,v])=>[k,`<svg class="ln" viewBox="0 0 24 24" aria-hidden="true">${v}</svg>`]));
/* Sections that can be switched off, by role. Changes wait in draft until Save */
let draft = {}, outT = 0;
const onOff = v => v?t('Enabled','مفعّل'):t('Off','متوقف'), onSw = v => v?t('On','مفعّل'):t('Off','متوقف');
const extras = () => [...(S.role==='mgr'||S.role==='lead'?[['team',t('Team today','الفريق اليوم')]]:[]),...(S.role==='hr'?[['studio',t('Comms studio','استوديو التواصل')]]:[]),['events',t('Upcoming events','الفعاليات القادمة')]];
/* Light, or one of two dark looks: Purple, and Black with the mystc colours */
const THEMES = [['light',['Light','فاتح'],['Default','الافتراضي'],'#f8f8f9','#4f008c','#fff','#fff'],['purple',['Purple','بنفسجي'],['Dark','داكن'],'#230846','#4f008c','#2f0c5e','#2f0c5e'],['black',['Black','أسود'],['Dark','داكن'],'#101418','#29005a','#1d252d','#1d252d']];
const theme = () => S.dark ? S.shade==='black'?'black':'purple' : 'light', themeName = () => T(THEMES.find(x=>x[0]===theme())[S.dark?1:2]);
const SHEETS = {
 spPI(i){ const p = PROF[+i]; return [T(p[1]), `<div class="kv spkv">${p[3].map(k=>`<div><span>${T(k[0])}</span><b>${k[1][0].includes('@')||/^\d[\dX ]+$/.test(k[1][0])?`<bdi dir="ltr">${T(k[1])}</bdi>`:T(k[1])}</b></div>`).join('')}</div>`, p[2]?`<button class="btn line" data-a="close">${t('Close','إغلاق')}</button><button class="btn" data-a="later:edit">${t('Edit','تعديل')}</button>`:`<button class="btn" data-a="close">${t('Close','إغلاق')}</button>`]; },
 spLoans(){ return [t('Loans and benefits','القروض والمزايا'), `<div class="gp spl2 spl-s">${SP_ELIG.map(spLn).join('')}</div>`, '']; },
 spBC(){ spS('BC','Business card','بطاقة عمل',['My card','بطاقتي']); return [t('Request a business card','طلب بطاقة عمل'),`<div class="svc">${svcF('bc',[['t',['Name in English','الاسم بالإنجليزي'],'Faisal Al-Harbi'],['t',['Name in Arabic','الاسم بالعربي'],'فيصل الحربي'],['t',['Job title','المسمى الوظيفي'],['Senior product specialist','أخصائي منتجات أول']],['t',['Mobile','الجوال'],'+966 55 000 1234'],['t',['Email','البريد الإلكتروني'],'faisal.h@channels.sa'],['r',['Quantity','الكمية'],[['100 cards','100 بطاقة'],['200 cards','200 بطاقة']]],['s',['Deliver to','التوصيل إلى'],[['HQ · Tower B · Floor 7','المقر · البرج B · الدور 7'],['Riyadh branch','فرع الرياض']]]])}</div>`,`<button class="btn line" data-a="close">${t('Cancel','إلغاء')}</button><button class="btn" data-a="spgo:BC">${t('Submit','إرسال')}</button>`]; },
 spPols(){ return [t('My policies','سياساتي'),`<div class="gp rows">${SP_POL.map(i=>{ const no = i===3&&!S.pol3; return `<button class="rw pol ${no?'no':''}" data-a="sheet:policy:${i}"><span class="t2">${no?duo('j-alert'):ic('done')}</span><div><b>${T(POLS[i])}</b>${no?`<span>${t('Needs your acknowledgement','تحتاج إقرارك')}</span>`:''}</div>${chev}</button>`; }).join('')}</div>`]; },
 spAssets(){ return [t('My assets','عُهدي'),`<div class="gp rows">${SP_ASSETS2.map(x=>`<div class="rw">${sq2(x[0]==='Car'?'car':x[0]==='Phone'?'mobile':'computer')}<div><b>${spNm(x[2])}</b><span>${t(x[0],x[1])} · ${t('Asset','أصل')} ${x[3]} · ${T(x[4])}</span></div></div>`).join('')}</div>`,`<button class="btn line" data-a="close">${t('Close','إغلاق')}</button><button class="btn" data-a="sheet:svc:gen:0:3">${t('Report an issue','بلّغ عن مشكلة')}</button>`]; },
 sp(code){ const x = SPN[code] || [['Service','خدمة'],['','']]; return [T(x[0]),`<p class="chpath">${T(x[1])}</p><div class="svc">${svcF('gen',SVC.gen[1])}</div>`,`<button class="btn line" data-a="close">${t('Cancel','إلغاء')}</button><button class="btn" data-a="spgo:${code}">${t('Submit','إرسال')}</button>`]; },
 theme(){ return [t('Theme','المظهر'),`<div class="thm" role="radiogroup" aria-label="${t('Theme','المظهر')}">${THEMES.map(x=>`<button role="radio" aria-checked="${theme()===x[0]}" data-a="theme:${x[0]}"><i style="--a:${x[3]};--b:${x[4]};--d:${x[5]};--e:${x[6]}"><u></u></i><b>${T(x[1])}</b><small>${T(x[2])}</small></button>`).join('')}</div>`]; },
 notes(){ const list = S.notif==='none'?[]:D.notes.filter(n=>filt==='all'||n.k===filt);
  return [t('Notifications','الإشعارات'),`${strip([['bell2',t('All','الكل'),'filt:all'],['assessment',t('Tasks','المهام'),'filt:task'],['document',t('Requests','الطلبات'),'filt:req'],['news2',t('News','الأخبار'),'filt:news']],['all','task','req','news'].indexOf(filt),{id:'notes',label:t('Filter','تصفية')})}
  ${list.length?`<div class="sh" style="margin:0"><span>${unread()} ${t('unread','غير مقروء')}</span><button class="link" data-a="readAll">${t('Mark all as read','تعليم الكل كمقروء')}</button></div>${list.map(n=>`<button class="li ${n.un?'un':''}" data-a="note:${D.notes.indexOf(n)}"><span class="sq">${ic(n.i)}</span><div><b>${T(noteText(n)[0])}</b><span>${T(noteText(n)[1])}</span></div><span class="pill ${noteText(n)[3]}">${T(noteText(n)[2])}</span>${n.un?'<i class="new"></i>':''}</button>`).join('')}`:`<p class="empty">${t("You're all caught up.",'لا توجد إشعارات جديدة.')}</p>`}`]; },
 profile(){ const armed = sheet[1]==='out';
  return [t('Faisal Al-Harbi','فيصل الحربي'),`<div class="pf-h"><img src="img/avatar.jpg" alt=""><div><h2>${t('Faisal Al-Harbi','فيصل الحربي')}</h2><p>${t('Senior product specialist · Digital Channels','أخصائي منتجات أول · القنوات الرقمية')}</p></div></div>
  <div class="pf-t six">${[['globe',t('Language','اللغة'),t('English','العربية'),1,'lang:'+(S.lang==='ar'?'en':'ar')],['bell',t('Notifications','الإشعارات'),onOff(S.nOn),S.nOn,'pref:nOn'],[OFFICIAL?'face':'finger',OFFICIAL?t('Face ID','بصمة الوجه'):t('Biometric','السمات الحيوية'),onSw(S.face),S.face,'pref:face'],['pin',t('Location','الموقع'),onSw(S.located),S.located,'pref:located'],[S.dark?'moon':'sun',t('Theme','المظهر'),themeName(),1,'sheet:theme'],['head',t('Team contact','تواصل مع الفريق'),'',0,'later:contact']].map(x=>`<button data-a="${x[4]}"${x[4].startsWith('pref')?` role="switch" aria-checked="${!!x[3]}"`:''}>${LN[x[0]]}<span>${x[1]}</span>${x[2]?`<em class="${x[3]?/face|located/.test(x[4])?'pfon':'':'pfno'}">${x[2]}</em>`:`<em class="off">${chev}</em>`}</button>`).join('')}</div>
  <button class="pf-o ${armed?'on':''}" data-a="logout">${armed?t('Tap again to log out','اضغط مرة أخرى لتسجيل الخروج'):t('Log out','تسجيل الخروج')}</button>`]; },
 custom(){ const role = {emp:t('Daily employee','الموظف اليومي'),mgr:t('Team manager','مدير الفريق'),hr:t('HR & Comms admin','الموارد البشرية والتواصل'),lead:t('Leadership','القيادة')}[S.role];
  return [t('Customize home','تخصيص الرئيسية'),`<p class="cu-i">${t(`Showing sections for <b>${role}</b>. Switch off what you don't need.`,`الأقسام الظاهرة لـ<b>${role}</b>. أوقف ما لا تحتاجه.`)}</p><p class="sub">${t('Always on','ظاهرة دائمًا')}</p>${[t('Stories','القصص'),S.role==='lead'?t('Business trips','رحلات العمل'):t('Attendance','الحضور'),t('Worklist','قائمة العمل')].map(n=>`<div class="cu">${LN.lock}<b>${n}</b><span>${t('Always on','ظاهرة دائمًا')}</span></div>`).join('')}<p class="sub">${t('More sections','أقسام إضافية')}</p>${extras().map(([k,n])=>`<div class="cu"><b>${n}</b><button class="sw" role="switch" aria-checked="${draft[k]}" data-a="cuFlip:${k}" aria-label="${n}"></button></div>`).join('')}`,`<button class="btn line" data-a="cuReset">${t('Reset','إعادة ضبط')}</button><button class="btn" data-a="cuSave">${t('Save','حفظ')}</button>`]; },
 event(i){ const e = EVENTS[i]; return [T(e.n),`${li('cal',evDate(e),t('Date','التاريخ'))}${li('bell',e.hol?(e.off>1?daysOff(e):t('All day','طوال اليوم')):`<bdi dir="ltr">${hm(e.h*60)} – ${hm(e.h*60+60)}</bdi>`,t('Time','الوقت'))}${li('home',T(e.w),t('Location','المكان'))}`,layer==='cal'&&S.calView==='day'?'':`<button class="btn" data-a="viewCal:${i}">${t('View in calendar','عرض في التقويم')}</button>`]; },
 item(kind,id){ const c = W()[kind].find(c=>c.id===id); return [T(c.n),`${card(c,kind,1).replace(/<div class="dec">.*?<\/div>/s,'').replace(/role="button" tabindex="0" data-a="[^"]*"/,'')}<div style="height:12px"></div>${c.who?li('profile',T(c.who),t('Requested by','مقدّم الطلب')):''}${li('cal',esc(T(c.d)),t('Details','التفاصيل'))}${c.when&&!c.st?li('bell',T(c.when),c.ask?t('Received','وصلت'):t('Due','موعد الإنجاز')):''}${c.by&&!c.st?li('profile',T(c.by),t('Now with','حاليًا لدى')):''}`,kind==='tasks'&&!c.st&&!c.ask?`<button class="btn" data-a="approve:${id}">${t('Mark as done','تحديد كمنجزة')}</button>`:c.ask&&!c.st?`<button class="btn line" data-a="reject:${id}" style="color:var(--c)">${t('Reject','رفض')}</button><button class="btn" data-a="approve:${id}">${t('Approve','اعتماد')}</button>`:'']; },
 form(k){ const f = FORMS[k]; return [T(f.n),`<form id="form">${f.f.map((q,i)=>q[0]==='chips'?`<div class="fld"><span>${T(q[1])}</span><div class="chips">${q[2].map((o,j)=>`<button type="button" aria-pressed="${(chips[i]||0)===j}" data-a="chip:${i}:${j}">${T(o)}</button>`).join('')}</div></div>`:`<label class="fld"><span>${T(q[1])}</span>${q[0]==='area'?`<textarea></textarea>`:`<input type="${q[0]}" value="${q[2]?T(q[2]):''}">`}</label>`).join('')}</form>`,`<button class="btn" data-a="submit:${k}">${t('Submit request','إرسال الطلب')}</button>`]; },
 content(){ return [`${t('Your content','محتواك')} <b class="cnt">${D.cont.length}</b>`,`<div class="box cs">${D.cont.map(contRow).join('')}</div>`]; },
 insights(){ const l = STORIES.map((s,i)=>[T(s.by),VIEWS[i],s.rc?counts(i).reduce((a,b)=>a+b,0):0,i]), sum = k => l.reduce((a,x)=>a+x[k],0).toLocaleString('en'), top = Math.max(...VIEWS);
  return [t('Insights','الإحصائيات'),`<div class="grid2" style="margin-top:0"><div><b>${sum(1)}</b><span>${t('Story views','مشاهدات القصص')}</span></div><div><b>${sum(2)}</b><span>${t('Likes','الإعجابات')}</span></div></div><p class="sub">${t('Views by channel','المشاهدات حسب القناة')}</p><div class="box">${l.sort((a,b)=>b[1]-a[1]).map(x=>`<div class="vw"><div><span>${T(STORIES[x[3]].n)}</span><b>${x[1].toLocaleString('en')}</b></div><i style="--w:${x[1]/top*100}%"></i></div>`).join('')}</div>`]; },
 comms(k){ return [T(COMMS[k].n),`<label class="fld"><span>${t('Title','العنوان')}</span><input id="ct" placeholder="${t('What is it about?','عن ماذا؟')}"></label><label class="fld"><span>${t('Message','الرسالة')}</span><textarea></textarea></label>`,`<button class="btn" id="pubGo" disabled data-a="publish:${k}">${t('Publish','نشر')}</button>`]; },
 team(k){ const x = TEAM.find(x=>x[0]===k); return [`${T(x[1])} · ${x[2]}`,`<div class="chips">${TEAM.map(x=>`<button aria-pressed="${x[0]===k}" data-a="sheet:team:${x[0]}">${T(x[1])}</button>`).join('')}</div>${TEAMP[k].slice(0,x[2]).map(p=>person(Array.isArray(p)?p:PEOPLE[p])).join('')}`]; },
 trip(i){ const r = TRIPS[i]; return [T(r[0]),`${li('cal',T(r[2]),t('Dates','التواريخ'))}${li('menu',T(r[1]),t('Purpose','الغرض'))}${stops(r)?li('plane',stops(r),t('Route','المسار')):''}`]; },
 over(){ return [t('Attendance overview','نظرة على الحضور'),`<div class="grid2" style="margin-top:0"><div><b>96%</b><span>${t('Attendance rate','نسبة الحضور')}</span></div><div><b dir="ltr">18 / 19</b><span>${t('Days present','أيام الحضور')}</span></div></div>${[[t('On time','في الوقت'),16],[t('Late arrival','تأخر'),2],[t('Absent','غياب'),1],[t('Remote days','عمل عن بُعد'),3]].map(r=>`<div class="li"><div><b>${r[0]}</b></div><b>${r[1]}</b></div>`).join('')}`]; },
 article(i,k){ const c = STORIES[i], s = c.p[k]; return [T(c.m),`<h2 style="font-size:22px;margin-bottom:10px">${T(s.h).replace(/\|/g,' ')}</h2><p style="font-size:16px;line-height:1.7">${T(s.b)}</p>`]; },
 offer(i){ const o = OFFERS[i], c = S.codes[i]; return [t('Offer','العرض'),`<div class="of"><span class="av">${o.i}</span><div><h2>${T(o.n)}</h2><span>${T(o.by)}</span></div></div><div class="li"><span class="sq">${ic('cal')}</span><div><span>${t('Expires','ينتهي في')}</span><b>${T(o.e)}</b></div><span class="pill">${T(o.l)}</span></div><p class="sub" style="margin-top:18px">${t('About this offer','عن العرض')}</p><p style="font-size:15px;line-height:1.7">${T(o.b)}</p>${c?`<div class="code"><small>${t('Your promo code','رمز الخصم')}</small><b dir="ltr">${o.c}</b></div>`:''}`,`<button class="btn" data-a="code:${i}">${c?t('Copy code','نسخ الرمز'):t('Reveal promo code','إظهار رمز الخصم')}</button>`]; },
 reacts(i,f='all'){ const n = counts(i), sum = n.reduce((a,b)=>a+b,0), mine = S.react[i];
  const all = [...PEOPLE,['YS',['Yousef Al-Shehri','يوسف الشهري']],['HZ',['Hind Al-Zahrani','هند الزهراني']],['MG',['Majed Al-Ghamdi','ماجد الغامدي']]].map((p,j)=>[p,[0,1,3,2,0,1,0,2][j]]); if(mine!=null) all.unshift([['FH',['Faisal Al-Harbi','فيصل الحربي']],mine]);
  const l = f==='all'?all:all.filter(x=>x[1]===+f), more = (f==='all'?sum:n[f])-l.length;
  return [t('Reactions','التفاعلات'),`<div class="rx-f" role="tablist"><button role="tab" aria-selected="${f==='all'}" data-a="sheet:reacts:${i}:all">${t('All','الكل')} ${sum}</button>${REACT.map((r,j)=>`<button role="tab" aria-selected="${f==j}" aria-label="${T(r[2])}, ${n[j]}" data-a="sheet:reacts:${i}:${j}">${r[1]} ${n[j]}</button>`).join('')}</div>${l.map(([p,r])=>`<div class="rx-p"><span class="ini">${p[0]}<i>${REACT[r][1]}</i></span><div><b>${T(p[1])}</b><span>${T(REACT[r][2])}</span></div></div>`).join('')}${more>0?`<p class="ch-note" style="text-align:start">${t(`and ${more} more colleagues`,`و${more} من الزملاء`)}</p>`:''}`]; },
 comments(i){ const l = D.comments[i]; return [`${t('Comments','التعليقات')} <b class="cnt">${l.length}</b>`,l.map(c=>`<div class="cmt"><span class="ini">${c[0]}</span><div><b>${T(c[1])}</b> <small>${T(c[3])}</small><p>${Array.isArray(c[2])?T(c[2]):esc(c[2])}</p></div></div>`).join('')||`<p class="empty">${t('No comments yet. Be the first.','لا توجد تعليقات بعد. كن أول من يعلّق.')}</p>`,`<form id="cform"><img src="img/avatar.jpg" alt=""><input id="cq" autocomplete="off" aria-label="${t('Add a comment','أضف تعليقًا')}" placeholder="${t('Add a comment…','أضف تعليقًا…')}"><button class="btn" id="cGo" disabled aria-label="${t('Send','إرسال')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5L10 14M20.5 3.5L14 20.5 10 14 3.5 10z"/></svg></button></form>`]; }
};
/* Approving or rejecting always asks first; a rejection also needs a reason */
const confirmHtml = (id,no) => { const c = W().tasks.find(c=>c.id===id); return `<div class="tx"><i class="mk ${no?'no':''}">${ic(no?'close':'done')}</i><b id="dlgT">${no?t('Reject this request?','رفض هذا الطلب؟'):t('Approve this request?','اعتماد هذا الطلب؟')}</b><p>${no?t(`${T(c.who)} will be told, with your reason.`,`سيصل إشعار إلى ${T(c.who)} مع السبب.`):t(`${T(c.who)} will be told right away.`,`سيصل إشعار إلى ${T(c.who)} مباشرة.`)}</p>
 <div class="rq"><strong>${T(c.n)}</strong><span>${T(c.who)} · ${T(c.d)}</span><span dir="ltr">${c.id}</span></div>${no?`<label class="fld"><span>${t('Reason','السبب')}</span><textarea id="why" placeholder="${t('So they can fix it and resubmit','ليتمكن من التعديل وإعادة التقديم')}"></textarea></label>`:''}</div>
 <div class="two"><button class="btn line" data-a="closeDialog">${t('Cancel','إلغاء')}</button><button class="btn ${no?'coral':''}" ${no?'id="rejGo" disabled':''} data-a="${no?'rejectGo':'approveGo'}:${id}">${no?t('Reject','رفض'):t('Approve','اعتماد')}</button></div>`; };
const DIALOGS = {
 approve:id=>confirmHtml(id,false), reject:id=>confirmHtml(id,true),
 loc:()=>`<div class="art">${ic('finger')}</div><div class="tx"><b>${t('Allow “Jusur” to use your location?','السماح لجسور باستخدام موقعك؟')}</b><p>${t("Used only when you check in or out, to confirm you're at your work location. Never tracked in the background.",'يُستخدم فقط عند تسجيل الدخول أو الخروج للتأكد من وجودك في موقع العمل، ولا يُتتبَّع في الخلفية.')}</p></div><button data-a="loc:1">${t('Allow Once','السماح مرة واحدة')}</button><button class="main" data-a="loc:1">${t('Allow While Using App','السماح أثناء استخدام التطبيق')}</button><button data-a="loc:0">${t("Don't Allow",'عدم السماح')}</button>`,
 early:()=>{ const l = 480-S.min; return `<div class="tx"><b>${t('Check out early?','تسجيل خروج مبكر؟')}</b><p>${t(`You're ${Math.floor(l/60)}h ${String(l%60).padStart(2,'0')}m short of today's 8 hours. Leaving before the shift ends may need a shortage exception.`,`متبقٍ ${Math.floor(l/60)} س ${l%60} د على إكمال 8 ساعات. قد تحتاج إلى طلب استثناء نقص ساعات.`)}</p></div><button class="main" data-a="out">${t('Check out now','تسجيل الخروج الآن')}</button><button data-a="closeDialog">${t('Keep working','متابعة العمل')}</button>`; }
};

/* ---------- story viewer ----------
   Grows out of the tapped card and shrinks back into it. Tap = slide, side swipe = channel, swipe down = close,
   swipe up = open the call to action, press and hold = pause. */
let sv = null, raf = 0, g = null, rxT = 0;
const SLIDE = 7000, GO = 420, P1 = 'M4.13 9.62h2.75v8.71H4.13zM6.88 9.62l3.2-6.14c.24-.33.57-.56.96-.66.38-.1.79-.07 1.16.08.36.16.66.45.84.8.19.35.24.76.16 1.15l-.82 3.39h4.58c.26 0 .53.05.77.16.24.11.46.27.63.47.18.2.31.44.38.7.07.25.09.52.05.78l-1.1 6.42c-.06.44-.29.83-.62 1.12-.34.29-.77.44-1.21.44H6.88z';
const thumb = `<svg viewBox="0 0 22 22" aria-hidden="true"><path d="${P1}"/></svg>`;
const mark = '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M5.96 3.21h10.08v16.04L11 15.58l-5.04 3.67z"/></svg>';
const linkIc = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8.3 11.7a3.2 3.2 0 0 0 4.5 0l2.7-2.7a3.2 3.2 0 1 0-4.5-4.5l-.9.9M11.7 8.3a3.2 3.2 0 0 0-4.5 0l-2.7 2.7a3.2 3.2 0 1 0 4.5 4.5l.9-.9"/></svg>';
const counts = i => STORIES[i].rc.map((n,j)=>n+(S.react[i]===j?1:0));
const inCal = () => EVENTS.includes(AWARD);
const ctaText = s => s.cal ? (inCal()?t('Added to calendar','أُضيفت للتقويم'):t('Add to calendar','أضف للتقويم')) : T(s.cta);
const barHtml = (i,k) => { const c = STORIES[i], m = S.react[i], sv_ = S.saved[i+'-'+k];
 return `${c.rc?`<button class="add-c" data-a="sheet:comments:${i}" aria-label="${t('Comments','التعليقات')}, ${D.comments[i].length}">${t('Add a comment…','أضف تعليقًا…')}<b>${D.comments[i].length}</b></button><span class="rxw"><button class="vc ${m!=null?'on':''}" data-like data-a="like" aria-pressed="${m!=null}" aria-haspopup="true" aria-label="${m!=null?T(REACT[m][2]):t('Like. Hold for more reactions','إعجاب. اضغط مطولًا لتفاعلات أكثر')}">${m?`<i>${REACT[m][1]}</i>`:thumb}</button></span>`:'<span style="flex:1"></span>'}<button class="vc sv-b ${sv_?'on':''}" data-a="save" aria-pressed="${!!sv_}" aria-label="${t('Save','حفظ')}">${mark}</button>`; };
const VIEWS = [2418,1906,3052,1287,964];
const eye = '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M1.8 11S5 4.8 11 4.8 20.2 11 20.2 11 17 17.2 11 17.2 1.8 11 1.8 11z"/><circle cx="11" cy="11" r="2.8"/></svg>';
const rxHtml = i => { const n = STORIES[i].rc ? counts(i).reduce((a,b)=>a+b,0) : 0, v = VIEWS[i].toLocaleString('en');
 return `<div class="rx"><span role="img" aria-label="${v} ${t('views','مشاهدة')}">${eye}<b>${v}</b></span>${n?`<button data-a="sheet:reacts:${i}" aria-label="${n} ${t('likes','إعجاب')}">${thumb}<b>${n}</b></button>`:''}</div>`; };
const slideHtml = (i,k,anim) => { const c = STORIES[i], s = c.p[k], b = s.cal&&inCal();
 return `<div class="ph ${s.pos||''}"><img src="img/${s.img||c.img}.jpg" alt=""></div><div class="tx ${anim?'in':''}"><span class="tag">${T(c.n)}</span><h2>${T(s.h).split('|').map((l,j)=>`<span><i style="animation-delay:${80+j*70}ms">${l}</i></span>`).join('')}</h2><p>${T(s.s)}</p><button class="btn ${b?'ok':''}" data-a="cta">${b?ic('done'):linkIc}${ctaText(s)}</button></div>`; };
const svHtml = (i,k,anim) => { const c = STORIES[i];
 return `<div class="sv" data-i="${i}" role="dialog" aria-label="${T(c.n)}"><div class="md">${slideHtml(i,k,anim)}</div><div class="bars">${c.p.map((_,j)=>`<i class="${j<k?'was':j===k?'now':''}"></i>`).join('')}</div>
 <div class="tapz"><button data-a="step:-1" aria-label="${t('Previous','السابق')}"></button><button data-a="step:1" aria-label="${t('Next','التالي')}"></button></div>
 <div class="who"><button class="pf" data-a="prof" aria-label="${t('View channel profile','عرض ملف القناة')}">${chIc(c.img,'ini',c.ini)}<b>${T(v26()?c.n:c.by)}</b><small>${T(c.m)}</small></button><button class="cl" data-a="svClose" aria-label="${t('Close story','إغلاق القصة')}">${ic('close')}</button></div>
 <div class="rxs">${rxHtml(i)}</div><div class="cm">${barHtml(i,k)}</div></div>`; };
const cur = () => $('.svw>.sv:not(.old)');
const el = h => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };
/* Channels sit on the sides of a shallow box: p is the distance from the centre, in screens */
const place = (e,p) => { e.style.transformOrigin = p<0?'100% 50%':'0 50%'; e.style.transform = p?`translateX(${p*100}%) rotateY(${p*26}deg)`:''; };
const fwd = () => S.lang==='ar' ? -1 : 1;

/* Where the story should shrink to: its card on the page underneath */
function spot(e){ if(!e||!e.isConnected) return null; const s = $('#screen').getBoundingClientRect(), r = e.getBoundingClientRect(); if(!r.width||r.right<s.left+8||r.left>s.right-8||r.bottom<s.top||r.top>s.bottom) return null; const w = r.width/scale, h = r.height/scale, k = w/(s.width/scale); return {x:(r.left-s.left)/scale, y:(r.top-s.top)/scale, k, cut:Math.max(0,(s.height/scale-h/k)/2)}; }
const small = o => ({transform:`translate(${o.x}px,${o.y-o.cut*o.k}px) scale(${o.k})`,clipPath:`inset(${o.cut}px 0)`});
const full = {transform:'none',clipPath:'inset(0)'};

/* Version 26: a story keeps its outline until every slide has been watched to its end or tapped past (user, 26 Dec, 22:28). Earlier versions: once it has been opened */
const watched = i => { (D.seen ||= {})[i] = 1; if(S.ver!=='23') $(`#view .story[data-a="story:${i}"]`)?.classList.add('seen'); };
const opened = i => { if(!v26()) watched(i); };
const slideDone = (i,k) => { if(!v26()) return; const p = ((D.slides ||= {})[i] ||= {}); p[k] = 1; if(STORIES[i].p.every((_,j)=>p[j])) watched(i); };
function openStory(i,k=0,from=null){
 const o = spot(from&&from.matches('.story')?from:null);
 sv = {i,k,v:0,hold:false}; g = null; drawStory(true); opened(i);
 if(o && !calmNow()){ const e = cur(); e.style.transformOrigin = '0 0'; e.animate([small(o),full],{duration:380,easing:'cubic-bezier(.22,.8,.3,1)'}); $('.svbg').animate([{opacity:0},{opacity:1}],{duration:380}); }
 else if(!calmNow()) cur().animate([{transform:'scale(.94)',opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'ease-out'});
 cancelAnimationFrame(raf); let last = performance.now();
 const tick = n => { if(!sv) return; const dt = Math.min(100,n-last); last = n;
  if(!sv.hold && !sv.busy && !sv.prof && !sv.rx && !sheet && !$('.past') && !document.hidden){ sv.v += dt/SLIDE*100; if(sv.v>=100) stepStory(1); }
  if(!sv) return; const b = cur()?.querySelector('.bars .now'); if(b) b.style.setProperty('--v',Math.min(100,sv.v)+'%'); raf = requestAnimationFrame(tick); };
 raf = requestAnimationFrame(tick);
}
function drawStory(anim){ layer = 'story'; $('#layer').innerHTML = `<div class="svw"><i class="svbg"></i>${svHtml(sv.i,sv.k,anim)}</div>${sv.prof?channels(true):''}`; if(!anim&&sv.prof) $('#layer .chp').style.animation = 'none'; chrome(); }
function drawBar(){ const e = cur(); sv.rx = false; e.querySelector('.cm').innerHTML = barHtml(sv.i,sv.k); e.querySelector('.rxs').innerHTML = rxHtml(sv.i); }
function settle(){ document.querySelectorAll('.svw>.old').forEach(e=>e.remove()); const e = cur(); if(e){ e.style.transition = ''; place(e,0); } clearTimeout(sv.bt); sv.busy = false; }
/* Next or previous slide; past the ends it moves to the neighbouring channel */
function stepStory(d){
 if(!sv||sv.closing) return; settle(); if(d>0) slideDone(sv.i,sv.k); const k = sv.k+d;
 if(k<0) return sv.i ? goChannel(-1) : (sv.v = 0);
 if(k>=STORIES[sv.i].p.length) return goChannel(1);
 sv.k = k; sv.v = 0; const e = cur(); e.querySelector('.md').innerHTML = slideHtml(sv.i,k,true); e.querySelectorAll('.bars i').forEach((b,j)=>{ b.className = j<k?'was':j===k?'now':''; b.style.removeProperty('--v'); }); drawBar();
}
function goChannel(d,nb=null,p=0){
 const i = sv.i+d; if(i<0) return back(); if(i>=STORIES.length) return closeStory();
 const old = cur(), s = d*fwd(); if(!nb){ nb = el(svHtml(i,0,true)); place(nb,s); } else nb.querySelector('.tx').classList.add('in'); nb.classList.remove('old');
 old.classList.add('old'); if(!nb.isConnected) $('.svw').append(nb);
 Object.assign(sv,{i,k:0,v:0,rx:false,busy:true}); opened(i);
 if(calmNow()) return settle();
 void nb.offsetWidth; for(const e of [old,nb]) e.style.transition = `transform ${GO}ms cubic-bezier(.25,.8,.3,1)`;
 old.style.transformOrigin = s>0?'100% 50%':'0 50%'; old.style.transform = `translateX(${-s*100}%) rotateY(${-s*26}deg)`; nb.style.transform = 'translateX(0) rotateY(0)';
 sv.bt = setTimeout(()=>{ if(sv) settle(); },GO);
}
function back(){ const e = cur(); if(!e) return; document.querySelectorAll('.svw>.old').forEach(n=>n.remove()); e.style.transition = 'transform .28s cubic-bezier(.22,.8,.3,1)'; e.style.transform = ''; $('.svbg').style.opacity = ''; }
function closeStory(){
 if(!sv||sv.closing) return; if(sheet) closeSheet(); const e = cur(), me = sv; settle0(e); sv.closing = sv.busy = true;
 let c = S.nav==='my' ? null : $(`#view .story[data-a="story:${sv.i}"]`); const row = c&&c.closest('.row-scroll');
 if(row){ const a = row.getBoundingClientRect(), b = c.getBoundingClientRect(); if(b.left<a.left||b.right>a.right) row.scrollLeft += (b.left+b.width/2-a.left-a.width/2)/scale; }
 const o = spot(c), end = () => { if(sv===me) closeLayer(); };
 if(calmNow()) return end();
 const now = e.style.transform||'none', bg = $('.svbg'); bg.animate([{opacity:bg.style.opacity||1},{opacity:0}],{duration:320,fill:'forwards'});
 e.style.transformOrigin = '0 0';
 const an = e.animate(o ? [{transform:now==='none'?'translate(0,0) scale(1)':now,clipPath:'inset(0)',opacity:1},{opacity:1,offset:.75},{...small(o),opacity:0}] : [{transform:now,opacity:1},{transform:'translateY(60%) scale(.9)',opacity:0}],{duration:340,easing:'cubic-bezier(.3,.7,.3,1)',fill:'forwards'});
 an.onfinish = end; setTimeout(end,500);
}
function settle0(e){ document.querySelectorAll('.svw>.old').forEach(n=>n.remove()); clearTimeout(sv.bt); e.style.transition = ''; e.querySelectorAll('.tapz button').forEach(b=>b.blur()); }
function storyCta(){ const s = STORIES[sv.i].p[sv.k];
 if(s.offer!=null) return A.sheet('offer',s.offer); if(s.cm) return A.sheet('comments',sv.i), $('#cq').focus({preventScroll:true});
 if(s.cal){ if(inCal()) return toast(t('Already in your calendar','موجودة في تقويمك')); EVENTS.splice(3,0,AWARD); cur().querySelector('.md').innerHTML = slideHtml(sv.i,sv.k,false); return toast(t('Added to your calendar · 10 Dec, 14:00','أُضيفت إلى تقويمك · 10 ديسمبر، 14:00')); }
 A.sheet('article',sv.i,sv.k); }

/* Reactions: tap for a like, hold for the four choices */
function picker(){ sv.rx = true; const w = cur().querySelector('.rxw'); navigator.vibrate?.(10); w.insertAdjacentHTML('beforeend',`<div class="rx-pick" role="menu" aria-label="${t('Choose a reaction','اختر تفاعلًا')}">${REACT.map((r,j)=>`<button role="menuitemradio" aria-checked="${S.react[sv.i]===j}" aria-label="${T(r[2])}" data-a="react:${j}" style="animation-delay:${j*40}ms">${r[1]}</button>`).join('')}</div>`); }
function pick(j){ S.react[sv.i] = j; drawBar(); if(calmNow()) return; const w = cur().querySelector('.rxw'); for(let n=0;n<5;n++){ const e = document.createElement('i'); e.className = 'fly'; e.textContent = REACT[j][1]; w.append(e); e.animate([{transform:'translate(0,0) scale(.5)',opacity:1},{transform:`translate(${(Math.random()-.5)*70}px,${-120-Math.random()*130}px) scale(${1+Math.random()*.5})`,opacity:0}],{duration:900+Math.random()*400,delay:n*60,easing:'ease-out',fill:'both'}).onfinish = () => e.remove(); } }

/* Gestures */
function storyDown(e){
 if(!sv||sv.closing||sheet||sv.prof||e.button) return; const z = e.target.closest('.svw .sv'); if(!z) return;
 if(sv.rx && !e.target.closest('.rx-pick')){ drawBar(); sv.eat = true; return; }
 if(e.target.closest('[data-like]')){ clearTimeout(rxT); rxT = setTimeout(()=>{ rxT = 0; if(sv){ picker(); sv.held = true; } },380); return; }
 if(e.target.closest('.cm,.who,.rxs,.btn')) return;
 if(sv.busy) settle();
 g = {x:e.clientX,y:e.clientY,t:performance.now(),ax:'',d:0}; sv.hold = true; g.q = setTimeout(()=>{ if(g&&!g.ax){ g.long = true; cur().classList.add('quiet'); } },260);
}
function storyMove(e){
 if(!g||!sv) return; const dx = (e.clientX-g.x)/scale, dy = (e.clientY-g.y)/scale, c = cur();
 if(!g.ax){ if(Math.hypot(dx,dy)<9) return; clearTimeout(g.q); c.classList.remove('quiet'); g.ax = Math.abs(dx)>Math.abs(dy)?'x':'y'; c.style.transition = ''; }
 dragged = true;
 if(g.ax==='x'){ const W = 430, d = dx*fwd()<0?1:-1, i = sv.i+d, has = i>=0&&i<STORIES.length;
  if(g.d!==d){ g.nb?.remove(); g.nb = null; g.d = d; if(has){ g.nb = el(svHtml(i,0,false)); g.nb.classList.add('old'); $('.svw').append(g.nb); } }
  const p = dx/W*(has?.85:.25); place(c,p); if(g.nb) place(g.nb,p+d*fwd()); g.p = p; }
 else { const y = dy>0?dy*.75:dy*.2; c.style.transformOrigin = '50% 40%'; c.style.transform = `translateY(${y}px) scale(${1-Math.max(0,y)*.0006})`; $('.svbg').style.opacity = 1-Math.min(.55,Math.max(0,y)/400); g.y1 = dy; }
}
function storyUp(e){
 if(rxT){ clearTimeout(rxT); rxT = 0; }
 if(sv&&sv.held){ sv.held = false; dragged = true; setTimeout(()=>dragged=false,0); const b = document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-a^="react:"]'); if(b) pick(+b.dataset.a.split(':')[1]); }
 if(sv&&sv.eat){ sv.eat = false; dragged = true; setTimeout(()=>dragged=false,0); }
 if(!g) return; const q = g, ms = performance.now()-q.t; clearTimeout(q.q); g = null; if(!sv) return; sv.hold = false; cur()?.classList.remove('quiet');
 if(q.long) dragged = true; if(q.long||q.ax) setTimeout(()=>dragged=false,0);
 if(e.type==='pointercancel') return q.ax && back();
 if(q.ax==='x'){ const far = Math.abs(q.p||0), quick = ms<280&&far>.04; if(far>.2||quick||(!q.nb&&q.d>0&&far>.07)){ if(q.nb||q.d>0) return goChannel(q.d,q.nb); } back(); }
 else if(q.ax==='y'){ if(q.y1>110||(q.y1>40&&ms<280)) return closeStory(); back(); if(q.y1<-60) storyCta(); }
}

/* Channel profile and past stories */
const leave = (e,to) => { if(!e) return; if(calmNow()) return e.remove(); e.style.animation = 'none'; e.animate([{transform:'none'},{transform:to}],{duration:260,easing:'ease-in',fill:'forwards'}).onfinish = () => e.remove(); };
/* My jusur and My channels are outside this phase: a simple page that says so (user, 24 Dec) */
const soon = n => { const p = n==='my' ? ['navMe',t('My jusur','جسوري'),t('Profile, payroll, benefits and documents.','الملف الشخصي والرواتب والمزايا والمستندات.')] : ['navTeam',t('My channels','قنواتي'),t('News, leadership posts, communities and events.','الأخبار ومنشورات القيادة والمجتمعات والفعاليات.')];
 return `<div class="page soon"><span class="sq">${ic(p[0])}</span><h1>${p[1]}</h1><p>${p[2]}</p><p class="nt">${t("Outside this phase's scope. Shown only to demonstrate navigation.",'خارج نطاق هذه المرحلة. تظهر هنا لتوضيح التنقل فقط.')}</p><button class="btn line" data-a="nav:home">${t('Back to home','العودة للرئيسية')}</button></div>`; };
function reChan(){ const o = $('#layer .chp'); if(o){ const n = el(channels(true)); n.style.animation = 'none'; o.replaceWith(n); } else if(S.nav==='ch') draw(); }
function openPast(i,from){ const p = CHAN[chI].past[i], o = spot(from), e = el(`<div class="past" role="dialog" aria-label="${T(p[1])}"><img src="img/${p[0]}.jpg" alt=""><div class="who">${chMark(chI,'av')}<div><b>${chName(chI)}</b><small>${t('Highlight','مختارات')} · ${T(p[2])}</small></div><button class="cl" data-a="pastClose" aria-label="${t('Close','إغلاق')}">${ic('close')}</button></div><h2>${T(p[1])}</h2></div>`);
 if(!layer) layer = 'past'; $('#layer').append(e); chrome(); e.from = from; if(o&&!calmNow()){ e.style.transformOrigin = '0 0'; e.animate([small(o),full],{duration:340,easing:'cubic-bezier(.22,.8,.3,1)'}); } }
function closePast(){ const e = $('.past'); if(!e||e.off) return; e.off = true; const o = spot(e.from), end = () => { e.remove(); if(layer==='past') layer = null; chrome(); };
 if(!o||calmNow()) return end(); e.style.transformOrigin = '0 0'; e.animate([{...full,opacity:1},{opacity:1,offset:.75},{...small(o),opacity:0}],{duration:300,easing:'cubic-bezier(.3,.7,.3,1)',fill:'forwards'}).onfinish = end; }

/* ---------- My jusur and My channels, from Figma "jusur 26" (trial link). Sample people and numbers only ---------- */
const duo = (n,c='') => `<svg class="duo ${c}" viewBox="${DUO[n][0]}" aria-hidden="true">${DUO[n][1]}</svg>`;
const sq2 = n => `<span class="t2">${duo(n)}</span>`;
const down = '<svg class="dwn" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8l5 5 5-5"/></svg>';
const num = n => n.toLocaleString('en');
const isTab = () => S.ver!=='23' && S.nav!=='home';
/* Six months of pay: [month index, earning, deduction] */
const DOTS = '••••••';
/* Sixty months, January 2022 to December 2026. Per service: first figure (purple) and third figure (coral); the middle one is their sum. All sample numbers */
const PY0 = 2022, PN = 60, pYear = i => PY0+Math.floor(i/12);
const LAST6 = [[[14200,2600],[19600,3400],[15800,2600],[24300,3900],[16700,3100],[18400,2600]],[[52000,46000],[56500,41500],[38000,34000],[44500,45500],[49000,41000],[54000,36000]],[[600,300],[900,700],[500,350],[1000,900],[800,250],[1000,600]]];
const PAYS = [Array.from({length:PN},(_,i)=>{ const y = Math.floor(i/12), m = i%12; return i>53 ? LAST6[0][i-54] : [Math.round((10200+1150*y)*[1,1.12,1.62,.94,1.2,1.04,.9,1.3,1.02,1.5,.96,1.24][m]/100)*100, 1500+[0,300,900,0,500,200,0,700,100,1100,0,400][m]+(y>2?600:0)]; }),
 Array.from({length:PN},(_,i)=>{ if(i>53) return LAST6[1][i-54]; const c = i%9, total = [48000,62000,54000,76000,90000,84000][Math.floor(i/9)%6], p = Math.round(total*(.16+c*.085)/500)*500; return [p,total-p]; }),
 Array.from({length:PN},(_,i)=>i>53?LAST6[2][i-54]:[[700,350],[1000,650],[550,250],[900,800],[650,500],[1000,300],[450,350]][i%7])];
const PMAX = PAYS.map(l=>Math.max(...l.map(x=>x[0]+x[1])));
const figs = () => { const k = S.finTab||0, f = FIN[k], [x,y] = PAYS[k][S.finM], v = n => S.finHide?DOTS:num(n); return [['p',v(x),T(f.a)],['g',v(x+y),T(f.x)],['c',v(y),T(f.b)]].map(x=>`<div class="${x[0]}"><b dir="ltr">${x[1]}</b><span>${x[2]} · ${t('SAR','ريال')}</span></div>`).join(''); };
/* Bar heights at page position q, so they move with the finger between two services */
const barAt = (q,i) => { const k = Math.min(1,Math.floor(q)), r = q-k, h = j => [0,1].map(n=>PAYS[j][i][n]/PMAX[j]*90), A = h(k), B = h(k+1); return `--n:${(A[0]+(B[0]-A[0])*r).toFixed(1)}px;--d:${Math.max(6,A[1]+(B[1]-A[1])*r).toFixed(1)}px;--w:${[52,70,44,82,58,66,48,76][i%8]}px;--k:${i%6}`; };
/* The label over the chosen month: the whole bar. With amounts hidden there is no label and the bars are a fixed pattern, not the real values */
const barTip = i => { const [x,y] = PAYS[S.finTab||0][i], v = x+y; return v<10000 ? num(v) : `${+(v/1000).toFixed(1)}${t('K',' ألف')}`; };
const payName = () => `${T(MONTHS[S.finM%12])} ${pYear(S.finM)}`;
/* The Financial card is a pager: drag anywhere on it and the pill, the labels and the page follow the finger */
const finV = n => S.finHide?DOTS:num(n);
const finRing = f => { const [a,b] = f.v, sum = a+b, C = 2*Math.PI*84, g = 5, x = b/sum*C;
 return `<div class="don"><div class="ring"><svg viewBox="0 0 190 190" aria-hidden="true"><g transform="rotate(-90 95 95)"><circle class="r1" cx="95" cy="95" r="84" stroke-dasharray="${C-x-g*2} ${C}" stroke-dashoffset="${-g}"/><circle class="r2" cx="95" cy="95" r="84" stroke-dasharray="${x-g} ${C}" stroke-dashoffset="${-(C-x)}"/></g></svg><div><b dir="ltr">${finV(sum)}</b><span>${T(f.x)} · ${t('SAR','ريال')}</span></div></div><div class="figs two"><div class="p"><b dir="ltr">${finV(a)}</b><span>${T(f.a)} · ${t('SAR','ريال')}</span></div><div class="c"><b dir="ltr">${finV(b)}</b><span>${T(f.b)} · ${t('SAR','ريال')}</span></div></div></div>`; };
const finTable = () => { const f = FIN[S.finTab||0]; return `<div class="gp"><table class="${f.h.length===4?'t4':''}"><tr>${f.h.map(h=>`<th>${T(h)}</th>`).join('')}</tr>${f.r.map(r=>`<tr><td>${T(r[0])}</td>${r.slice(1).map((n,i)=>`<td class="${n?(f.h.length===4?['p','c','g']:['c','g'])[i]:''}" dir="ltr">${n?finV(n):'–'}</td>`).join('')}</tr>`).join('')}</table></div>${f.n?`<p class="nte">${duo('emergency')}<span>${T(f.n)}</span></p>`:''}`; };
/* The one tab style: a strip where the open tab is wide with its name and the others are icons. items = [icon, label, action, extra attributes] */
const strip = (items, on, {id='',cls='st',label=''}={}) => { const was = id&&document.querySelector(`.ptabs[data-tabs="${id}"]`), from = was?Math.min(items.length-1,[...was.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-selected')==='true')):on;
 if(id&&from!==on) requestAnimationFrame(()=>{ const e = document.querySelector(`.ptabs[data-tabs="${id}"]`); if(e){ e.getBoundingClientRect(); stripSet(e,on,!calmNow()); } });
 return `<div class="ptabs ${cls}" role="tablist" ${id?`data-tabs="${id}"`:''} ${label?`aria-label="${label}"`:''} style="--n:${items.length};--pp:${from}"><i class="pind"></i>${items.map((x,k)=>`<button role="tab" ${x[3]||''} aria-selected="${on===k}" tabindex="${on===k?0:-1}" data-a="${x[2]}" aria-label="${x[1]}" style="--p:${from===k?1:0}">${duo(x[0])}<span>${x[1]}</span></button>`).join('')}</div>`; };
function stripSet(e, p, anim){ e.classList.toggle('mv',!anim); e.style.setProperty('--pp',p.toFixed(4)); const on = Math.round(p); e.querySelectorAll('button').forEach((b,i)=>{ b.style.setProperty('--p',Math.max(0,1-Math.abs(p-i)).toFixed(4)); b.setAttribute('aria-selected',on===i); b.tabIndex = on===i?0:-1; }); }
/* Dragging a strip: the white tab follows the finger, then opens the nearest tab */
let stripD = null;
function stripDown(e){ const el = e.target.closest?.('.ptabs[data-tabs]'); if(!el||e.button) return; const n = el.querySelectorAll('button').length; stripD = {el,n,x:e.clientX,p:+el.style.getPropertyValue('--pp'),id:e.pointerId,w:(el.offsetWidth-6)/(n+2.4)}; stripD.s = stripD.p; }
function stripMove(e){ const d = stripD; if(!d||e.pointerId!==d.id) return; const dx = (e.clientX-d.x)/scale; if(!d.on){ if(Math.abs(dx)<8) return; d.on = true; dragged = true; try{ d.el.setPointerCapture(e.pointerId); }catch(_){} }
 d.p = Math.min(d.n-1,Math.max(0,d.s+dx/d.w*(S.lang==='ar'?-1:1))); stripSet(d.el,d.p,false); }
function stripUp(){ const d = stripD; stripD = null; if(!d||!d.on) return; const to = Math.round(d.p); stripSet(d.el,to,!calmNow()); setTimeout(()=>{ dragged = false; if(to!==d.s){ buzz(8); d.el.querySelectorAll('button')[to]?.click(); } },0); }
const payTabs = x => strip((v11()?['j-t-card','j-t-bank','j-t-mobile']:['card','bank','mobile']).map((i,k)=>[i,T(FINT[k]),'payTab:'+k,`id="pt${x}${k}" aria-controls="${x?`ppf${k}`:'ppc'}"`]),S.finTab||0,{cls:'',label:t('Financial','المالية')});
const finCard = () => `<div class="gp pay one ${S.finHide?'hid':''}"><div class="pbd" role="tabpanel" id="ppc" aria-labelledby="pt${S.finTab||0}"><div class="yrh"><button data-a="payYear:-1" aria-label="${t('Previous year','السنة السابقة')}">${chev}</button><b id="payY" aria-live="polite"></b><button data-a="payYear:1" aria-label="${t('Next year','السنة التالية')}">${chev}</button><button id="payM" data-a="paySel">${payName()}</button></div><div class="pbars row-scroll" role="group" aria-label="${t('Choose a month','اختر الشهر')}">${PAYS[0].map((_,i)=>`<button data-a="payMonth:${i}" aria-pressed="${i===S.finM}" aria-label="${T(MONTHS[i%12])} ${pYear(i)}"><span class="col"><em>${barTip(i)}</em><i style="${barAt(S.finTab||0,i)}"><u></u><s></s></i></span><span>${S.lang==='ar'?T(MONTHS[i%12]):MONTHS[i%12][0].slice(0,3)}</span></button>`).join('')}</div><div class="figs" id="payF" aria-live="polite">${figs()}</div></div>
 ${payTabs('')}<div class="pbd ftr"><button data-a="later:bank">${t('Bank accounts','الحسابات البنكية')}</button><button data-a="payOpen">${t('Details','التفاصيل')}${chev2}</button></div></div>`;
/* Months scroll sideways; the year above is the one that fills most of the view. barX is the first month in view */
let barX = PN-6;
const barCell = e => e.firstElementChild.offsetWidth;
function barsInit(){ const e = $('.pbars'); if(!e) return; e.scrollLeft = barX*barCell(e)*(S.lang==='ar'?-1:1); e.onscroll = barsYear; barsYear(); }
function barsYear(){ const e = $('.pbars'), w = barCell(e); if(!w) return; barX = Math.min(PN-6,Math.max(0,Math.abs(e.scrollLeft)/w)); const y = pYear(Math.min(PN-1,Math.floor(barX+3)));
 const h = $('#payY'); if(h.textContent!==String(y)){ h.textContent = y; if(!calmNow()) h.animate([{opacity:.2},{opacity:1}],{duration:220}); }
 const [a,b] = document.querySelectorAll('.yrh [data-a^=payYear]'); a.disabled = barX<.5; b.disabled = barX>PN-6.5; }
const barsTo = i => { const e = $('.pbars'); e.scrollTo({left:Math.min(PN-6,Math.max(0,i))*barCell(e)*(S.lang==='ar'?-1:1),behavior:glide()}); };
/* Employee cards: one badge at real size (54 x 85.6 mm). It turns with the finger; the ID card is the front, the Access card the back */
let cardA = 0, cardD = null;
function cardAt(a, anim){ const c = $('.idc'); if(!c) return; cardA = a; const on = Math.abs(Math.round(a/180))%2, p = (1-Math.cos(a*Math.PI/180))/2;
 c.classList.toggle('mv',!anim); c.style.setProperty('--a',a+'deg'); stripSet($('.ids'),p,anim);
 [0,1].forEach(j=>{ $('#idc'+j).inert = on!==j; }); $('.idx').classList.toggle('ac',!!on); if(sheet&&sheet[0]==='cards') sheet[1] = on; }
function cardFit(){ const w = $('.idw'); if(!w) return; const h = $('#screen').offsetHeight; w.style.zoom = Math.min(1,Math.max(.6,(h*.86-238)/473)).toFixed(3); cardAt((+sheet[1]||0)*180,false); }
function cardTo(i){ const n = Math.round(cardA/180); if(Math.abs(n)%2!==+i) cardAt((n+(+i?1:-1))*180,!calmNow()); else cardAt(n*180,!calmNow()); }
function cardDown(e){ if(e.button||!e.target.closest?.('.idc')) return; cardD = {x:e.clientX,y:e.clientY,a:cardA,id:e.pointerId,v:0}; }
function cardMove(e){ const d = cardD; if(!d||e.pointerId!==d.id) return; const dx = (e.clientX-d.x)/scale, dy = (e.clientY-d.y)/scale, now = performance.now();
 if(!d.on){ if(Math.hypot(dx,dy)<8) return; if(Math.abs(dy)>=Math.abs(dx)){ cardD = null; return; } d.on = true; d.o = dx; dragged = true; try{ $('.idc').setPointerCapture(e.pointerId); }catch(_){} }
 const a = d.a+(dx-d.o)*.62; if(d.t) d.v = (a-d.l)/Math.max(1,now-d.t); d.l = a; d.t = now; cardAt(a,false); }
function cardUp(){ const d = cardD; cardD = null; if(!d||!d.on) return; setTimeout(()=>dragged=false,0); const v = performance.now()-d.t>80?0:d.v, st = Math.round(d.a/180), m = cardA/180-st; let to = st; if(Math.abs(m)>.33||Math.abs(v)>.25) to = st+Math.sign(Math.abs(v)>.25?v:m); if(to!==st) buzz(8); cardAt(to*180,!calmNow()); }
/* p is the page position: 0, 1, 2 or anything between while dragging */
let pager = null, payP = 0, payOn = 0;
const clamp2 = n => Math.min(2,Math.max(0,n)), buzz = ms => { try{ navigator.vibrate?.(ms); }catch(e){} };
function payPos(p, anim){
 payP = p; const q = clamp2(p), on = Math.round(q);
 document.querySelectorAll('.pay').forEach(c=>{ c.classList.toggle('mv',!anim); c.style.setProperty('--pos',p.toFixed(4)); c.style.setProperty('--pp',q.toFixed(4));
 stripSet(c.querySelector('.ptabs'),q,anim);
 c.querySelectorAll('.pg').forEach((e,i)=>e.inert = i!==on);
  c.querySelectorAll('.pbars i').forEach((e,i)=>e.style.cssText = barAt(q,i)); });
 if(on!==payOn){ payOn = on; const f = $('#payF'); if(f){ const keep = S.finTab; S.finTab = on; f.innerHTML = figs(); document.querySelectorAll('.pbars em').forEach((e,i)=>e.textContent = barTip(i)); S.finTab = keep; $('#ppc').setAttribute('aria-labelledby','pt'+on); } }
}
function payGo(i, focus){ i = clamp2(i); if(i!==S.finTab){ S.finTab = i; buzz(8); if($('#finTb')) $('#finTb').innerHTML = finTable(); } payPos(i,true); if(focus) $((layer==='fin'?'#ptf':'#pt')+i)?.focus({preventScroll:true}); }
function payDown(e){ if(e.button||!e.target.closest?.('.pay')||e.target.closest('.ftr,.pbars,.yrh')) return; pager = {x:e.clientX,y:e.clientY,p:payP,ax:'',bar:!!e.target.closest('.ptabs'),id:e.pointerId,v:0,el:e.target.closest('.pay')}; }
function payMove(e){
 if(!pager||e.pointerId!==pager.id) return; const dx = (e.clientX-pager.x)/scale, dy = (e.clientY-pager.y)/scale, now = performance.now();
 if(!pager.ax){ if(Math.hypot(dx,dy)<8) return; if(Math.abs(dy)>=Math.abs(dx)){ pager = null; return; } pager.ax = 'x'; pager.off = dx; dragged = true; try{ pager.el.setPointerCapture(e.pointerId); }catch(_){} }
 const d = (dx-pager.off)*(S.lang==='ar'?-1:1); let p = pager.p+(pager.bar?d/73:-d/(pager.el.matches('.one')?220:364)); if(p<0) p *= .3; if(p>2) p = 2+(p-2)*.3;
 const was = Math.round(clamp2(payP)); payPos(p,false); if(was!==Math.round(clamp2(p))) buzz(5);
 if(pager.lt) pager.v = (p-pager.lp)/Math.max(1,now-pager.lt); pager.lp = p; pager.lt = now;
}
function payUp(){ if(!pager) return; const q = pager; pager = null; if(!q.ax) return; dragged = true; setTimeout(()=>dragged=false,0);
 const v = performance.now()-q.lt>80?0:q.v, st = Math.round(q.p); let to = Math.round(payP); if(!q.bar){ if(Math.abs(v)>.0009) to = st+Math.sign(v); else if(Math.abs(payP-st)>.3) to = st+Math.sign(payP-st); to = Math.min(st+1,Math.max(st-1,to)); } payGo(to); }
const FINT = [['Payments','المدفوعات'],['Installment','الأقساط'],['Etisalaty Flex','اتصالاتي فلكس']];
const eyeBtn = (k,off) => `<button class="eye" data-a="eye:${k}" aria-pressed="${!off}" aria-label="${off?t('Show','إظهار'):t('Hide','إخفاء')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 12s3.500-6 9.500-6 9.500 6 9.500 6-3.500 6-9.500 6-9.500-6-9.500-6z"/><circle cx="12" cy="12" r="2.800"/>${off?'<path d="M4.500 19.500l15-15"/>':''}</svg></button>`;
const LOANS = [['car',['Car loan','قرض السيارة'],['The amount is paid from the program’s budget, in the order requests are submitted.','يُصرف المبلغ من ميزانية البرنامج حسب أولوية تقديم الطلبات.'],['Employees can receive 48 times their transportation allowance, interest free, to buy a car.','يحصل الموظف على ما يعادل 48 ضعف بدل النقل بدون فوائد لشراء سيارة.']],['education',['Education allowance','بدل التعليم']],['loan',['Interest-free loan','قرض بدون فوائد']],['calls',['Sharekaty','شركتي']],['house',['Advance housing','بدل سكن مقدم']]];
const POLS = [['Code of Ethics and Business Conduct','مدونة الأخلاق وقواعد السلوك المهني'],['Anti-fraud, Corruption and Bribery','مكافحة الاحتيال والفساد والرشوة'],['Conflict of Interest and Related Parties Transactions','تعارض المصالح وتعاملات الأطراف ذات العلاقة'],['Cybersecurity Acceptable Usage','الاستخدام المقبول للأمن السيبراني'],['Whistle Blowing','الإبلاغ عن المخالفات'],['Data Privacy','خصوصية البيانات']];
const row = (i,a,b,act,end) => `<${act?`button data-a="${act}"`:'div'} class="rw">${sq2(i)}<div><b>${a}</b>${b?`<span>${b}</span>`:''}</div>${end==null?(act?chev:''):end}</${act?'button':'div'}>`;
const tiles = l => `<div class="tl">${l.map(x=>`<button data-a="${x[2]}">${sq2(x[0])}<span>${x[1]}</span></button>`).join('')}</div>`;
const NAME = () => t('Faisal Al-Harbi','فيصل الحربي');
const perf = () => { const h = S.perfHide, ok = h?DOTS:`<em class="ok">${t('Completed','مكتمل')}</em>`; return `<div class="gp pf"><div class="yr">${ic('cal')}<b>2026</b></div>${row('target',t('Objective setting','تحديد الأهداف'),ok,'',`<bdi>${h?DOTS:'PA-10234'}</bdi>`)}${row('assessment',t('Mid-year evaluation','تقييم منتصف العام'),ok,'',`<bdi>${h?DOTS:'PAR-10561'}</bdi>`)}${row('assessment',t('End-year evaluation','تقييم نهاية العام'),`<em>${t('Not submitted','لم يُقدّم')}</em>`,'',`<button class="btn line" disabled>${t('Start','ابدأ')}</button>`)}</div>`; };
const sec2 = (n,b,e='') => `<section><h2 class="st">${n}${e}</h2>${b}</section>`;
const myPage = () => `<div class="hero tabh"><div class="head-space"></div><div class="me"><button class="ph" data-a="later:photo" aria-label="${t('Change photo','تغيير الصورة')}"><img src="img/avatar.jpg" alt=""><i>${duo('edit')}</i></button><h1>${NAME()}</h1><p>${t('Senior product specialist · L5','أخصائي منتجات أول · L5')}</p><small>${t('Digital Channels · Manager: Faisal Al-Qahtani','القنوات الرقمية · المدير: فيصل القحطاني')}</small><button class="mp" data-a="page:me">${t('My profile','ملفي الشخصي')}${chev}</button></div></div>
 <div class="ecs"><button data-a="sheet:cards:0"><span>${duo('logo-channels','lg-c')}${chev}</span><b>${t('ID card','بطاقة الموظف')}</b><small>${t('Employee number 10234','الرقم الوظيفي 10234')}</small></button><button class="ac" data-a="sheet:cards:1"><span><i class="qr">${duo('qr')}</i>${chev}</span><b>${t('Access card','بطاقة الدخول')}</b><small>${t('Valid until 31 Dec 2027','صالحة حتى 31 ديسمبر 2027')}</small></button></div>
 <div class="secs"><div class="sc3">${[['sc-Business card',t('Business card','بطاقة العمل'),'sheet:bcard'],['sc-Organization',t('Organization','الهيكل التنظيمي'),'page:org'],['sc-Resignation',t('Resignation','الاستقالة'),'later:resign']].map(x=>`<button data-a="${x[2]}"><span>${duo(x[0])}</span><b>${x[1]}</b></button>`).join('')}</div>
 ${sec2(t('Financial','المالية'),`<div id="finc">${finCard()}</div>`,eyeBtn('fin',S.finHide))}${sec2(t('Performance','الأداء'),`<div id="perfc">${perf()}</div>`,eyeBtn('perf',S.perfHide))}
 ${sec2(t('Loans and benefits','القروض والمزايا'),tiles(LOANS.map((l,i)=>[l[0],T(l[1]),'sheet:loan:'+i])))}
 ${sec2(t('Policies','السياسات'),`<div class="gp rows">${POLS.map((n,i)=>`<button class="rw pol" data-a="sheet:policy:${i}"><span class="t2">${ic('done')}</span><div><b>${T(n)}</b></div>${chev}</button>`).join('')}</div>`)}</div>`;
const VOICE = [['authority',['Contact CEO','تواصل مع الرئيس'],''],['chat',['Let’s keep in touch','خلك قريب'],'sheet:touch'],['idea',['My suggestions','اقتراحاتي'],'later:ideas'],['inquiry',['Inquiry','استفسار'],'later:inquiry']];
const SUP = [['computer',['IT services','خدمات التقنية'],[['apps',['Applications access','صلاحيات التطبيقات']],['remote',['Remote services','الخدمات عن بُعد']],['shield',['Security services','خدمات الأمن']]]],['facility',['Facility management','إدارة المرافق'],[['car',['Car request','طلب سيارة']],['email',['Mailing request','طلب إرسال بريد']]]],['sales',['Sales support','دعم المبيعات'],[['policies',['Discount approval','اعتماد خصم']],['assessment',['Quantity approval','اعتماد كمية']]]]];
const chPage = () => `<div class="hero tabh"><div class="head-space"></div><h2 class="vt">${t('Employee voice','صوت الموظف')}</h2><div class="vo">${VOICE.map(v=>`<button ${v[2]?`data-a="${v[2]}"`:'disabled'}>${duo(v[0])}<span>${T(v[1])}</span></button>`).join('')}</div></div>
 <div class="secs">${sec2(t('Maak committee','لجنة معك'),`<div class="gp mk">${duo('logo-maak','lg-m')}<div><button data-a="sheet:maak">${duo('team')}<b>${t('Members','الأعضاء')}</b>${chev}</button><button data-a="later:maak">${duo('edit')}<b>${t('Apply','قدّم طلب')}</b>${chev}</button></div></div>`)}
 ${sec2(t('Support services','خدمات الدعم'),tiles(SUP.map((s,i)=>[s[0],T(s[1]),'sheet:support:'+i])))}
 <div class="bigs">${[['document',t('Document center','مركز المستندات'),t('Policies, processes and forms','السياسات والإجراءات والنماذج'),'page:docs'],['apps',t('Applications','التطبيقات'),t('Company systems in one place','أنظمة الشركة في مكان واحد'),'page:apps']].map(b=>`<button class="gp" data-a="${b[3]}"><i>${duo(b[0])}</i><div><b>${b[1]}</b><span>${b[2]}</span></div>${chev}</button>`).join('')}</div></div>`;
/* inner pages */
const PROF = [['person',['Personal information','المعلومات الشخصية'],1,[[['Date of birth','تاريخ الميلاد'],['14 May 1991','14 مايو 1991']],[['Place of birth','مكان الميلاد'],['Riyadh','الرياض']],[['Nationality','الجنسية'],['Saudi','سعودي']],[['Marital status','الحالة الاجتماعية'],['Married','متزوج']],[['Mobile number','رقم الجوال'],['05X XXX XXXX','05X XXX XXXX']],[['Email','البريد'],['faisal@example.com','faisal@example.com']]]],
 ['briefcase',['Employment information','المعلومات الوظيفية'],0,[[['Position','المسمى'],['Senior product specialist','أخصائي منتجات أول']],[['Level','المستوى'],['L5','L5']],[['Sector','القطاع'],['Digital Channels','القنوات الرقمية']],[['Manager','المدير'],['Faisal Al-Qahtani','فيصل القحطاني']]]],
 ['id-card',['Identification','الهوية'],1,[[['ID type','نوع الهوية'],['National ID','هوية وطنية']],[['ID number','رقم الهوية'],['1XXXXXXXXX','1XXXXXXXXX']],[['Place of issue','مكان الإصدار'],['Riyadh','الرياض']],[['Expiry date','تاريخ الانتهاء'],['20 Aug 2030','20 أغسطس 2030']]]],
 ['location',['National address','العنوان الوطني'],1,[[['City','المدينة'],['Riyadh','الرياض']],[['District','الحي'],['Sample district','حي تجريبي']],[['Building number','رقم المبنى'],['0000','0000']],[['Postal code','الرمز البريدي'],['00000','00000']]]],
 ['family',['Parents','الوالدان'],0,[[['Father','الأب'],['Khalid Al-Harbi','خالد الحربي']],[['Mother','الأم'],['Nora Al-Otaibi','نورة العتيبي']]]],
 ['relatives',['Dependents','المعالون'],0,[[['Wife','الزوجة'],['Reem Al-Harbi','ريم الحربي']],[['Son','الابن'],['Salman, 4 years','سلمان، 4 سنوات']]]],
 ['team',['Relatives','الأقارب'],1,[[['Relatives in the company','أقارب يعملون في الشركة'],['None','لا يوجد']]]],
 ['education',['Education','التعليم'],1,[[['Degree','الدرجة'],['Bachelor','بكالوريوس']],[['Major','التخصص'],['Information systems','نظم المعلومات']],[['University','الجامعة'],['Sample University','جامعة تجريبية']],[['Graduation year','سنة التخرج'],['2013','2013']]]],
 ['diploma',['Certificates and training courses','الشهادات والدورات'],1,[[['Product management','إدارة المنتجات'],['Mar 2025','مارس 2025']],[['Data analysis','تحليل البيانات'],['Oct 2023','أكتوبر 2023']]]],
 ['language',['Language','اللغة'],0,[[['Arabic','العربية'],['Native','اللغة الأم']],[['English','الإنجليزية'],['Excellent','ممتاز']]]],
 ['briefcase',['Work experience','الخبرات العملية'],1,[[['Sample Company','شركة تجريبية'],['Product specialist','أخصائي منتجات']],[['Period','المدة'],['2014 to 2019','2014 إلى 2019']]]],
 ['emergency',['Emergency contact','جهة اتصال الطوارئ'],1,[[['Name','الاسم'],['Khalid Al-Harbi','خالد الحربي']],[['Mobile number','رقم الجوال'],['05X XXX XXXX','05X XXX XXXX']]]]];
/* Profile sections open by scrolling. Each stays open for about 190 px of scroll; the change to the next takes the 108 px between (PMOVE of a step) */
const PSTEP = 300, PLEAD = 100, PMOVE = .36; let profH = [], profT = 0, profY0 = 0, profDir = 1, profHeld = false;
const profQ = y => Math.min(PROF.length-1,Math.max(0,(y-PLEAD)/PSTEP)), profY = i => i?PLEAD+i*PSTEP:0;
function profAt(p){
 const st = $('.pst'); if(!st) return; const n = PROF.length, q = Math.min(n-1,Math.max(0,p)), i = Math.floor(q), r = q-i, m = calmNow()?+(r>=.5):Math.min(1,Math.max(0,(r-.5+PMOVE/2)/PMOVE)), e = m*m*(3-2*m), on = Math.round(q); let h = 0;
 st.querySelectorAll('.acc').forEach((c,k)=>{ const o = k===i?1-e:k===i+1?e:0; h += o*profH[k]; c.style.setProperty('--o',o.toFixed(4)); c.style.setProperty('--h',(o*profH[k]).toFixed(1)+'px'); c.classList.toggle('on',o>.5); c.querySelector('.ah button').setAttribute('aria-expanded',k===on); c.querySelector('.kw').inert = k!==on; const d = c.querySelector('.ed'); if(d) d.inert = k!==on; });
 const box = st.querySelector('.pcl').clientHeight, full = st.querySelector('.pin').dataset.base*1+h; st.querySelector('.pin').style.transform = `translateY(${(-Math.max(0,full-box)*(calmNow()?on:q)/(n-1)).toFixed(1)}px)`;
 if(on!==accOpen){ accOpen = on; try{ navigator.vibrate?.(5); }catch(x){} }
}
function profInit(){
 const pg = $('.page.prof'); if(!pg) return; const pin = pg.querySelector('.pin'); profH = [...pg.querySelectorAll('.kw>div')].map(d=>d.offsetHeight);
 pg.querySelectorAll('.acc').forEach(c=>c.style.setProperty('--h','0px')); pin.dataset.base = pin.offsetHeight;
 pg.onscroll = () => { const y = pg.scrollTop; if(y!==profY0){ profDir = y>profY0?1:-1; profY0 = y; } profAt(profQ(pg.scrollTop)); clearTimeout(profT); profT = setTimeout(profRest,160); }; pg.scrollTop = profY0 = profY(accOpen); profAt(accOpen);
 pg.addEventListener('touchstart',()=>{ profHeld = true; },{passive:true}); for(const n of ['touchend','touchcancel']) pg.addEventListener(n,()=>{ profHeld = false; clearTimeout(profT); profT = setTimeout(profRest,160); },{passive:true});
 pg.addEventListener('focusin',e=>{ const c = e.target.closest('.acc'); if(c&&e.target.matches(':focus-visible')&&!c.classList.contains('on')) profGo(+c.dataset.i); const cl = pg.querySelector('.pcl'); if(cl) cl.scrollTop = 0; });
}
const profGo = i => $('.page.prof')?.scrollTo({top:profY(i),behavior:glide()});
/* Never rest half open: finish the change in the direction of the last scroll */
function profRest(){ const pg = $('.page.prof'); if(!pg||profHeld) return; const q = profQ(pg.scrollTop), r = q%1, d = PMOVE/2; if(r>.5-d+.01&&r<.5+d-.01) pg.scrollTo({top:PLEAD+(Math.floor(q)+(profDir<0?.5-d:.5+d))*PSTEP,behavior:glide()}); }
let accOpen = 0, docF = 0, mate = 0, bm = {0:1}, touchTo = 0, ack = {};
const FIN = [{a:['Net','الصافي'],b:['Deduction','الخصم'],x:['Earning','الدخل'],v:[18400,2600],h:[['Payroll','الراتب'],['Deduction','الخصم'],['Earning','الدخل']],r:[[['Basic salary','الراتب الأساسي'],0,14000],[['Housing allowance','بدل السكن'],0,3500],[['Transportation allowance','بدل النقل'],0,1400],[['Others','أخرى'],0,2100],[['GOSI','التأمينات'],1500,0],[['Car loan','قرض السيارة'],1100,0]]},
 {a:['Paid','المدفوع'],b:['Remaining','المتبقي'],x:['Total','الإجمالي'],v:[54000,36000],h:[['Loans and devices','القروض والأجهزة'],['Paid','المدفوع'],['Remaining','المتبقي'],['Total','الإجمالي']],r:[[['Car loan','قرض السيارة'],40000,20000,60000],[['Interest-free loan','قرض بدون فوائد'],12000,12000,24000],[['Laptop','حاسب محمول'],2000,4000,6000]]},
 {a:['Compensation','التعويض'],b:['Invoices','الفواتير'],x:['Total','الإجمالي'],v:[1000,600],h:[['Summary','الملخص'],['Comp.','التعويض'],['Invoices','الفواتير'],['Total','الإجمالي']],r:[[['Bill details','تفاصيل الفاتورة'],1000,600,1600]],n:['Etisalaty Flex pays employee bills up to the limit for each level in the HR policy.','يغطي اتصالاتي فلكس فواتير الموظف حتى الحد المحدد لكل مستوى في سياسة الموارد البشرية.']}];
const ORG = [['MA',['Majed Al-Harbi','ماجد الحربي'],['Chief Executive Officer','الرئيس التنفيذي']],['LS',['Lama Saad','لمى سعد'],['Vice President, Digital','نائب الرئيس للقطاع الرقمي']],['OH',['Omar Haddad','عمر حداد'],['General Manager, Products','المدير العام للمنتجات']],['FQ',['Faisal Al-Qahtani','فيصل القحطاني'],['Product Director · Your manager','مدير المنتجات · مديرك']],['FA',['Faisal Al-Harbi','فيصل الحربي'],['Senior product specialist · You','أخصائي منتجات أول · أنت']]];
const DOCS = [[['Customer classification guide','دليل تصنيف العملاء'],3,'10'],[['Onboarding procedures','إجراءات الاندماج الوظيفي'],2,'10'],[['Employee medical insurance','التأمين الطبي للموظفين'],1,'9'],[['Outsource recruitment process','إجراء توظيف الإسناد'],2,'9'],[['Change management processes','إجراءات إدارة التغيير'],2,'9'],[['Metadata population process','إجراء تعبئة البيانات الوصفية'],2,'8']];
const DCAT = [['All','الكل'],['Information bank','بنك المعلومات'],['Processes','الإجراءات'],['Policies','السياسات']];
const APPS = [['Thakya Knowledge Bank',['Residential and Jawal products, terms and packages','منتجات السكني والجوال وشروطها وباقاتها']],['OF Knowledge Bank',['Residential products, terms and packages','المنتجات السكنية وشروطها وباقاتها']],['myStore',['Smart devices, accessories and digital products','أجهزة ذكية وملحقات ومنتجات رقمية']],['Masar',['Internal job openings and career growth','الوظائف الداخلية والنمو المهني']],['Knowledge Bank for Salesman',['Knowledge bank for field sales','بنك معرفة للمبيعات الميدانية']],['IoT Information Bank',['Internet of Things products and packages','منتجات وباقات إنترنت الأشياء']],['iLegal',['Register legal cases and track their status','تسجيل القضايا القانونية ومتابعتها']],['HR Dashboard',['Overview of key HR metrics','نظرة على أهم مؤشرات الموارد البشرية']]];
const srch = (id,p) => `<label class="sr">${ic('search')}<input id="${id}" type="search" autocomplete="off" aria-label="${p}" placeholder="${p}"></label>`;
const match = (q,a) => !q || a.some(s=>s.toLowerCase().includes(q));
const docRows = q => { const l = DOCS.filter(d=>(!docF||d[1]===docF)&&match(q,d[0])); return l.length?`<div class="gp rows">${l.map(d=>`<div class="rw"><span class="t2 pdf">${duo('document')}<em>PDF</em></span><div><b>${T(d[0])}</b><span>${T(DCAT[d[1]])} · ${t(d[2]+' Dec 2026',d[2]+' ديسمبر 2026')}</span></div><button data-a="demo:open" aria-label="${t('Open','فتح')}">${eyeIc}</button><button data-a="demo:load" aria-label="${t('Download','تنزيل')}">${duo('download')}</button></div>`).join('')}</div>`:`<p class="empty">${t('No documents found.','لا توجد مستندات.')}</p>`; };
const eyeIc = '<svg class="ey" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 12s3.500-6 9.500-6 9.500 6 9.500 6-3.500 6-9.500 6-9.500-6-9.500-6z"/><circle cx="12" cy="12" r="2.800"/></svg>';
const appRows = q => { const l = APPS.map((a,i)=>[a,i]).filter(([a])=>match(q,[a[0],...a[1]])); return l.length?`<div class="gp rows">${l.map(([a,i])=>`<div class="rw">${sq2('apps')}<div><b dir="ltr">${a[0]}</b><span class="wrap">${T(a[1])}</span></div><button class="bk ${bm[i]?'on':''}" data-a="bookmark:${i}" aria-pressed="${!!bm[i]}" aria-label="${t('Bookmark','حفظ')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16l-5-4-5 4z"/></svg></button></div>`).join('')}</div>`:`<p class="empty">${t('No applications found.','لا توجد تطبيقات.')}</p>`; };
const backTo = (n,p) => head(n).replace('data-a="closeLayer"',`data-a="page:${p}"`);
Object.assign(PAGES,{
 me(){ return `<div class="page lb prof"><div class="pst">${head(t('My profile','ملفي الشخصي'))}<div class="pcl"><div class="pin"><div class="who2"><button class="ph" data-a="later:photo" aria-label="${t('Change photo','تغيير الصورة')}"><img src="img/avatar.jpg" alt=""><i>${duo('edit')}</i></button><h2>${NAME()}</h2></div>${PROF.map((p,i)=>`<div class="gp acc" data-i="${i}"><div class="ah"><button data-a="acc:${i}" aria-expanded="${accOpen===i}">${sq2(p[0])}<b>${T(p[1])}</b></button>${p[2]?`<button class="ed" data-a="later:edit" aria-label="${t('Edit','تعديل')} ${T(p[1])}">${duo('edit')}<span>${t('Edit','تعديل')}</span></button>`:''}</div><div class="kw"><div class="kv">${p[3].map(k=>`<div><span>${T(k[0])}</span><b>${k[1][0].includes('@')||/^\d[\dX ]+$/.test(k[1][0])?`<bdi dir="ltr">${T(k[1])}</bdi>`:T(k[1])}</b></div>`).join('')}</div></div></div>`).join('')}</div></div></div><div aria-hidden="true" style="height:${PLEAD*2+(PROF.length-1)*PSTEP}px"></div></div>`; },
 fin(){ return `<div class="page lb">${head(t('Financial','المالية'))}<div class="gp pay"><div class="pbd"><div class="pgv"><div class="pgt">${FIN.map((f,i)=>`<div class="pg" role="tabpanel" id="ppf${i}" aria-labelledby="ptf${i}">${finRing(f)}</div>`).join('')}</div></div></div>
 ${payTabs('f')}</div><div id="finTb">${finTable()}</div></div>`; },
 org(){ return `<div class="page lb">${head(t('Organization','الهيكل التنظيمي'))}<div class="org">${ORG.map((p,i)=>`<${i<4?`button data-a="mate:${i}"`:'div'} class="gp ${i===4?'you':''}" style="--i:${i}"><i>${p[0]}</i><div><b>${T(p[1])}</b><span>${T(p[2])}</span></div>${i<4?chev:''}</${i<4?'button':'div'}>`).join('')}</div></div>`; },
 mate(){ const p = ORG[mate]; return `<div class="page lb">${backTo(t('Profile','الملف'),'org')}<div class="gp who2"><i class="ini2">${p[0]}</i><h2>${T(p[1])}</h2><p>${T(p[2]).split(' · ')[0]}</p></div><div class="gp rows">${row('calls','<bdi dir="ltr">05X XXX XXXX</bdi>',t('Mobile','الجوال'),'demo:copy',duo('copy'))}${row('email','<bdi dir="ltr">name@example.com</bdi>',t('Email','البريد'),'demo:copy',duo('copy'))}${row('briefcase',t('Digital Channels','القنوات الرقمية'),t('Sector','القطاع'))}${row('facility',t('Headquarters','المقر الرئيسي'),t('Office','المكتب'))}${row('organization',t('Organization','الهيكل التنظيمي'),t('Reporting line','خط الارتباط'),'page:org')}</div><button class="btn line wide" data-a="demo:share">${t('Share contact','مشاركة جهة الاتصال')}</button></div>`; },
 docs(){ return `<div class="page lb">${head(t('Document center','مركز المستندات'))}${srch('dq',t('Search documents','ابحث في المستندات'))}${strip(DCAT.map((c,i)=>[['apps','idea','assessment','policies'][i],T(c),'docF:'+i]),docF,{id:'docs',label:t('Document type','نوع المستند')})}<div id="dr">${docRows('')}</div></div>`; },
 apps(){ return `<div class="page lb">${head(t('Applications','التطبيقات'))}${srch('aq',t('Search applications','ابحث في التطبيقات'))}<div id="ar">${appRows('')}</div></div>`; }
});
const para = (h,...p) => `<div class="gp par"><h3>${h}</h3>${p.map(x=>`<p>${x}</p>`).join('')}</div>`;
Object.assign(SHEETS,{
 cards(i){ i=+i; return [t('Employee cards','بطاقات الموظف'),`<div class="idw"><div class="idc" style="--a:${i*180}deg">
 <div class="idf" id="idc0" role="tabpanel" aria-labelledby="idt0"><i class="hole"></i>${duo('logo-channels','lg-c')}<img src="img/avatar.jpg" alt=""><h2><bdi lang="ar">فيصل الحربي</bdi></h2><h2 class="b"><bdi>Faisal Al-Harbi</bdi></h2><p>${t('Senior product specialist','أخصائي منتجات أول')}</p><div class="idb"><div><span>${t('Employee number','الرقم الوظيفي')}</span><b>10234</b></div><div><span>${t('Nationality','الجنسية')}</span><b>${t('Saudi','سعودي')}</b></div></div></div>
 <div class="idf bk2" id="idc1" role="tabpanel" aria-labelledby="idt1"><i class="hole"></i>${duo('logo-channels','lg-c')}<div class="qrb" role="img" aria-label="${t('Sample QR code','رمز QR تجريبي')}">${duo('qr')}</div><h2 class="b">${t('Access card','بطاقة الدخول')}</h2><p>${t('Hold the code up to the reader','قرّب الرمز من القارئ')}</p><div class="idb"><div><span>${t('Valid until','صالحة حتى')}</span><b>${t('31 Dec 2027','31 ديسمبر 2027')}</b></div><div><span>${t('Employee number','الرقم الوظيفي')}</span><b>10234</b></div></div></div>
 </div></div>${strip([['id-card',t('ID card','بطاقة الموظف'),'cardTo:0','id="idt0" aria-controls="idc0"'],['qrm',t('Access card','بطاقة الدخول'),'cardTo:1','id="idt1" aria-controls="idc1"']],i,{cls:'st ids'})}<div class="idx"><p>${t('Swipe the card to turn it over','اسحب البطاقة لتقلبها')}</p><button class="wal" data-a="demo:wallet"><img src="img/apple-wallet-${S.lang==='ar'?'ar':'en'}.svg" alt="${t('Add to Apple Wallet','إضافة إلى محفظة Apple')}"></button></div>`]; },
 bcard(){ return [t('Business card','بطاقة العمل'),`<div class="gp emt">${duo('sc-Business card')}<b>${t('You don’t have a business card','ليس لديك بطاقة عمل')}</b><p>${t('Request one and it will show here.','اطلب واحدة وستظهر هنا.')}</p></div>`,`<button class="btn line" data-a="close">${t('Back','رجوع')}</button><button class="btn" data-a="askCard">${t('Request new card','طلب بطاقة جديدة')}</button>`]; },
 loan(i){ const l = LOANS[i]; return [T(l[1]),l[2]?`${para(t('Description','الوصف'),T(l[2]))}${para(t('Policy','السياسة'),T(l[3]))}<p class="nel">${duo('emergency')}${t('You are not eligible yet','غير مؤهل حاليًا')}</p>`:para(t('Description','الوصف'),t('This service is not designed yet. It will follow the same layout as Car loan.','لم تُصمم هذه الخدمة بعد، وستتبع نفس شكل قرض السيارة.')),`<button class="btn" disabled>${t('Apply now','قدّم الآن')}</button>`]; },
 policy(i){ return [t('Corporate policies','سياسات الشركة'),`<div class="gp rows"><div class="rw">${sq2('policies')}<div><b>${T(POLS[i])}</b></div><button data-a="demo:open" aria-label="${t('Open','فتح')}">${eyeIc}</button><button data-a="demo:load" aria-label="${t('Download','تنزيل')}">${duo('download')}</button></div></div>${para(t('Acknowledgement','الإقرار'),t('I have read the policy and agree to follow it, to ask when I am unsure, and to report any concern through the approved channels.','اطلعت على السياسة وأوافق على الالتزام بها، والسؤال عند عدم التأكد، والإبلاغ عن أي ملاحظة عبر القنوات المعتمدة.'))}<label class="ckb"><input type="checkbox" data-ack="${i}" ${ack[i]?'checked':''}><span>${t('I acknowledge the above and understand that not following the policy may lead to disciplinary action.','أقر بما سبق وأفهم أن عدم الالتزام بالسياسة قد يؤدي إلى إجراء تأديبي.')}</span></label>`,`<button class="btn" id="ackGo" data-a="ackSend" ${ack[i]?'':'disabled'}>${t('Submit','إرسال')}</button>`]; },
 touch(){ return [t('Let’s keep in touch','خلك قريب'),`<p class="sub" style="margin:0 0 8px">${t('Request for','موجّه إلى')}</p><div role="radiogroup">${[[t('CEO','الرئيس التنفيذي'),t('Your message goes to the CEO office','تصل رسالتك إلى مكتب الرئيس')],[t('Sector','القطاع'),t('Your message goes to your sector','تصل رسالتك إلى قطاعك')]].map((o,i)=>`<button class="gp opt" role="radio" aria-checked="${touchTo===i}" data-a="touch:${i}"><i></i><div><b>${o[0]}</b><span>${o[1]}</span></div></button>`).join('')}</div>`,`<button class="btn" data-a="touchGo">${t('Submit','إرسال')}</button>`]; },
 maak(){ return [t('Maak committee','لجنة معك'),`${para(t('Description','الوصف'),t('Raise a problem that affects many employees and suggest a solution for it.','ارفع مشكلة تؤثر على عدد كبير من الموظفين واقترح لها حلًا.'))}<p class="sub">${t('Members','الأعضاء')}</p><div class="mem">${[['OH',['Omar Haddad','عمر حداد'],['Committee chairman','رئيس اللجنة'],['Central seat','مقعد الوسطى']],['RD',['Reem Al-Dosari','ريم الدوسري'],['Vice chairman','نائب الرئيس'],['Female seat','المقعد النسائي']],['YS',['Yousef Al-Shehri','يوسف الشهري'],['Member','عضو'],['Western seat','مقعد الغربية']],['LS',['Lama Saad','لمى سعد'],['Member','عضو'],['Eastern seat','مقعد الشرقية']]].map(m=>`<div class="gp"><i class="ini2">${m[0]}</i><b>${T(m[1])}</b><span>${T(m[2])}</span><span>${T(m[3])}</span></div>`).join('')}</div>`,`<button class="btn" data-a="later:maak">${t('Apply','قدّم طلب')}</button>`]; },
 support(i){ const s = SUP[i]; return [T(s[1]),`<div class="gp rows">${s[2].map(r=>row(r[0],T(r[1]),t('New request','طلب جديد'),'later:request')).join('')}</div>`]; }
});

/* ---------- Version 25 Dec V1.1 ----------
   My jusur and My channels keep the structure of the current app in Figma, in the look of Home */
const v27 = () => S.ver==='27', v26 = () => v27()||S.ver==='26', v11 = () => v26()||S.ver==='25'; /* 27 = 26 plus the recap changes */
const lk = (n,act,extra='') => `<h2 class="st lk"><button data-a="${act}">${n}${chev}</button>${extra}</h2>`;
const sec3 = (h,b) => `<section>${h}${b}</section>`;
const q4 = l => `<div class="q4">${l.map(x=>`<button data-a="${x[2]}">${sq2(x[0])}<span>${x[1]}</span></button>`).join('')}</div>`;
const finCard11 = () => `<div class="gp pay one f11 ${S.finHide?'hid':''}"><div class="pbd" role="tabpanel" id="ppc" aria-labelledby="pt${S.finTab||0}"><div class="mo"><button data-a="mo11:-1" aria-label="${t('Previous month','الشهر السابق')}">${chev}</button><span>${ic('cal')}<b id="payM" aria-live="polite">${payName()}</b></span><button data-a="mo11:1" ${S.finM>=PN-1?'disabled':''} aria-label="${t('Next month','الشهر التالي')}">${chev}</button></div><div class="figs" id="payF" aria-live="polite">${figs()}</div></div>
 ${payTabs('')}<div class="pbd">${q4([['j-cert',t('Salary certificate','شهادة راتب'),'sheet:svc:cert'],['j-conf',t('Salary confirmation','تثبيت راتب'),'sheet:svc:conf'],['j-bankset',t('Manage bank accounts','إدارة الحسابات البنكية'),'sheet:bank11']])}</div></div>`;
const perf11 = () => { const h = S.perfHide; return `<div class="gp pf11"><div class="mo"><span>${ic('cal')}<b>2026</b></span></div><ol>${[['j-target',t('Objective setting','تحديد الأهداف'),1],['j-mid',t('Mid-year evaluation','تقييم منتصف العام'),0],['j-end',t('End-year evaluation','تقييم نهاية العام'),0]].map(x=>`<li class="${x[2]?'on':''}">${sq2(x[0])}<div><b>${x[1]}</b><span>${h?DOTS:x[2]?t('Not submitted','لم يُقدّم'):t('Not started yet','لم يبدأ بعد')}</span></div><button class="btn line" ${x[2]?'data-a="sheet:svc:obj"':'disabled'}>${t('Add','إضافة')}</button></li>`).join('')}</ol></div>`; };
const card11 = () => `<div class="gp ov11"><dl><div><dt>${t('Sector','القطاع')}</dt><dd>${t('Digital Channels','القنوات الرقمية')}</dd></div><div><dt>${t('Manager','المدير')}</dt><dd>${t('Faisal Al-Qahtani','فيصل القحطاني')}</dd></div></dl>${q4([['j-id-card',t('Employee cards','بطاقات الموظف'),'sheet:cards:0'],['j-id-card',t('Business card','بطاقة العمل'),'sheet:bcard'],['j-org',t('Organization','الهيكل التنظيمي'),'page:org'],['j-exit',t('Resignation','الاستقالة'),'sheet:svc:resign']])}${v26()?`<button class="more" data-a="page:me">${t('My profile','ملفي الشخصي')}${chev2}</button>`:''}</div>`;
const my11 = () => `<div class="hero tabh h11">${v26()?'':`<div class="head-space"></div><button class="hl" data-a="page:me">${t('My profile','ملفي الشخصي')}${chev}</button>`}<div class="me m11"><button class="ph" data-a="later:photo" aria-label="${t('Change photo','تغيير الصورة')}"><img src="img/avatar.jpg" alt=""></button><h1>${NAME()} <em>L5</em></h1><p>${t('Senior product specialist','أخصائي منتجات أول')}</p></div>
 ${card11()}</div>
 <div class="secs s11">${sec3(lk(t('Financial','المالية'),'payOpen',eyeBtn('fin',S.finHide)),`<div id="finc">${finCard11()}</div>`)}
 ${sec3(`<h2 class="st">${t('Performance','الأداء')}${eyeBtn('perf',S.perfHide)}${S.role==='mgr'||S.role==='lead'?`<button class="tp" data-a="later:tperf">${t('Team performance','أداء الفريق')}${chev}</button>`:''}</h2>`,`<div id="perfc">${perf11()}</div>`)}
 ${sec2(t('Loan and benefit','القروض والمزايا'),tiles([['j-house',t('Home loan','القرض السكني'),'sheet:home:0'],['j-car',t('Car loan','قرض السيارة'),'sheet:loan:0'],['j-loan',t('Interest free','بدون فوائد'),'sheet:svc:free'],['j-education',t('Education allowance','بدل التعليم'),'sheet:svc:edu'],['j-calls',t('Sharekaty','شركتي'),'sheet:svc:share'],['j-mobile',t('Etisalaty Flex','اتصالاتي فلكس'),'fin:2']]).replace('class="tl"','class="row-scroll tl sup"'))}
 ${sec2(t('Policies','السياسات'),`<div class="gp rows">${[3,0,2,1,4,5].map(i=>{ const no = i===3&&!S.pol3; return `<button class="rw pol ${no?'no':''}" data-a="sheet:policy:${i}"><span class="t2">${no?duo('j-alert'):ic('done')}</span><div><b>${T(POLS[i])}</b>${no?`<span>${t('Needs your acknowledgement','تحتاج إقرارك')}</span>`:''}</div>${chev}</button>`; }).join('')}</div>`)}</div>`;
const VOICE11 = [['j-ceo',['Contact CEO','تواصل مع الرئيس'],'ceo'],['j-touch',['Keep in touch','خلك قريب'],'kit'],['j-idea',['My suggestions','اقتراحاتي'],'idea'],['j-griev',['Grievance','تظلّم'],'griev'],['j-inq',['Inquiry','استفسار'],'inq'],['j-comm',['Commission objection','اعتراض على العمولة'],'comm']];
const SUP11 = [['j-it',['IT support','الدعم التقني'],[['apps',['Applications access','صلاحيات التطبيقات'],'gen'],['remote',['Remote services','الخدمات عن بُعد'],'vpn'],['shield',['Security services','خدمات الأمن'],'gen'],['enterprise',['Office automation','أتمتة المكاتب'],'gen'],['email',['Email services','خدمات البريد'],'gen']]],['j-sales',['Sales support','دعم المبيعات'],[['policies',['EBU discount','خصم قطاع الأعمال'],'ebu'],['card',['Credit limit','الحد الائتماني'],'gen'],['assessment',['COMIS','COMIS'],'gen']]],['j-admin',['Administrative services','الخدمات الإدارية'],[]],['j-facility',['Facility management','إدارة المرافق'],[['car',['Car request','طلب سيارة'],'car'],['email',['Mailing request','طلب إرسال بريد'],'gen']]]];
const maak11 = () => `<div class="gp mk">${duo('logo-maak','lg-m')}<div><button data-a="sheet:maak">${duo('j-members')}<b>${t('Members','الأعضاء')}</b>${chev}</button><button data-a="sheet:svc:maak">${duo('j-apply')}<b>${t('Apply','قدّم طلب')}</b>${chev}</button></div></div>`;
const ch11 = () => `<div class="hero tabh h11"><div class="head-space"></div><h2 class="vt">${t('Employee voice','صوت الموظف')}</h2><div class="row-scroll vo vo3">${VOICE11.map(v=>`<button data-a="sheet:svc:${v[2]}">${duo(v[0])}<span>${T(v[1])}</span></button>`).join('')}</div>${v26()?`<h2 class="st mkh">${t('Maak committee','لجنة معك')}</h2>${maak11()}`:''}</div>
 <div class="secs s11">${v26()?'':sec2(t('Maak committee','لجنة معك'),maak11())}
 ${sec2(t('Support services','خدمات الدعم'),`<div class="row-scroll tl sup">${SUP11.map((s,i)=>`<button data-a="${s[2].length?'sheet:sup11:'+i:'sheet:svc:gen:'+i+':'}">${sq2(s[0])}<span>${T(s[1])}</span></button>`).join('')}</div>`)}
 <div class="bigs">${[['j-docs',t('Document center','مركز المستندات'),'page:docs'],['j-apps',t('Applications','التطبيقات'),'page:apps']].map(b=>`<button class="gp" data-a="${b[2]}">${sq2(b[0])}<div><b>${b[1]}</b></div>${chev}</button>`).join('')}</div></div>`;
/* ===== Sprint (31 Dec): My jusur becomes our Profile (ملفي), My channels becomes our Workspace (مساحة عملي).
   Structure from our v4 map; look from the Home released today (same cards, bars, rows, sheets). Sample data only ===== */
const SPN = {}; const spS = (code, en, ar, path) => { SPN[code] = [[en, ar], path]; return code; };
const spRow = (ico, code, en, ar, sub, path, cls='') => { spS(code, en, ar, path); return `<button class="rw ${cls}" data-a="sheet:sp:${code}">${sq2(ico)}<div><b>${t(en,ar)}</b>${sub?`<span>${T(sub)}</span>`:''}</div>${chev}</button>`; };
const spMore = (n, a) => `<button class="more" data-a="${a}">${n}${chev2}</button>`;
const spBars = l => `<div class="tm24">${l.map(s=>`<div class="${s[0]}"><b>${s[1]}</b> <em>${T(s[2])}</em><span>${T(s[3])}</span></div>`).join('')}</div>`;
/* ---------- Profile (my jusur) ---------- */
const SP_SYS = [['ERP',['Active','فعّالة'],'ok'],['VPN',['Ends in 12 days','تنتهي خلال 12 يوم'],'warn'],['Masar',['Active','فعّالة'],'ok'],['OMS',['Requested','قيد الطلب'],'wait'],['Qwik Plus',['Active','فعّالة'],'ok']];
const spSys = s => { spS('sys-'+s[0], s[0], s[0], ['My access','صلاحياتي']);
 return `<div class="card c24 spc ${s[2]}" role="button" tabindex="0" data-a="sheet:sp:sys-${s[0]}"><div class="top"><span class="tag ${s[2]==='wait'?'q':''}">${s[2]==='wait'?t('Request','طلب'):t('System','نظام')}</span><span>${s[2]==='warn'?t('Renew','جدّد'):''}</span></div><h3>${s[0]}</h3><div class="prog"><i style="width:${s[2]==='ok'?100:s[2]==='warn'?85:40}%"></i></div><div class="stg"><span>${s[2]==='ok'?ic('done'):CLOCK}${T(s[1])}</span></div></div>`; };
const myP = () => `<div class="hero tabh h11 sph"><div class="head-space"></div><div class="me m11"><button class="ph" data-a="sheet:sp:photo" aria-label="${t('Change photo','تغيير الصورة')}"><img src="img/avatar.jpg" alt=""></button><h1>${NAME()} <em>L5</em></h1><p>${t('Senior product specialist · 10234','أخصائي منتجات أول · 10234')}</p></div>
 <div class="row-scroll vo vo3 spq">${[['j-id-card','card',['My card','بطاقتي'],['Digital employee card','بطاقة الموظف الرقمية']],['sc-Business card','bcard',['Business card','بطاقة العمل'],['My assets','عُهدي']],['j-org','org',['Organization','الهيكل التنظيمي'],['My data','بياناتي']],['person','data',['My data','بياناتي'],['My data','بياناتي']]].map(x=>{ spS('q-'+x[1], x[2][0], x[2][1], x[3]); return `<button data-a="sheet:sp:q-${x[1]}">${duo(x[0])}<span>${T(x[2])}</span></button>`; }).join('')}</div></div>
 <div class="secs s11 spp">
 <section><h2 class="st">${t('My money','مالي')}${eyeBtn('fin',S.finHide)}</h2><div class="gp">${spBars([['g','27',['Dec','ديسمبر'],['Next salary','الراتب القادم']],['y','02',['loans','قرض'],['Active loans','قروض نشطة']],['c','01',['letter','خطاب'],['Letter in progress','خطاب قيد التنفيذ']]])}
 <div class="spt">${[['j-cert','LR',['Salary letter','تعريف بالراتب']],['j-bankset','UBDR',['Bank account','الحساب البنكي']],['bank','PAY',['STC Bank','STC Bank']]].map(x=>{ spS(x[1], x[2][0], x[2][1], ['My money','مالي']); return `<button data-a="sheet:sp:${x[1]}">${duo(x[0])}<span>${T(x[2])}</span></button>`; }).join('')}</div>${spMore(t('Payments and payslips','المدفوعات وقسائم الراتب'),'payOpen')}</div></section>
 ${sec2(t('Loans and benefits','القروض والمزايا'),tiles([['j-house',t('Home loan','القرض السكني'),'sheet:home:0'],['j-car',t('Car loan','قرض السيارة'),'sheet:loan:0'],['j-loan',t('Interest free','بدون فوائد'),'sheet:svc:free'],['j-education',t('Education allowance','بدل التعليم'),'sheet:svc:edu'],['j-calls',t('Sharekaty','شركتي'),'sheet:svc:share']]).replace('class="tl"','class="row-scroll tl sup"'))}
 ${sec3(`<h2 class="st">${t('Performance and growth','الأداء والنمو')}${eyeBtn('perf',S.perfHide)}</h2>`,`<div id="perfc">${perf11()}</div>`)}
 <section class="evsec"><h2 class="st">${t('My journey','رحلتي')}</h2><div class="gp">${[[2026,['Promotion to L5','ترقية إلى L5'],['Career','المسار المهني'],'WE'],[2024,['Master’s degree, KSU','ماجستير، جامعة الملك سعود'],['Education','التعليم'],'EAQ'],[2023,['PMP certificate','شهادة PMP'],['Certificates','الشهادات'],'CT'],[2021,['Joined channels by stc','انضممت لقنوات'],['Career','المسار المهني'],'WE2']].map(r=>{ spS(r[3], r[1][0], r[1][1], ['My journey','رحلتي']); return `<button class="e24" data-a="sheet:sp:${r[3]}"><span class="dt"><b>${String(r[0]).slice(2)}</b><small>${r[0]}</small></span><span class="n"><b>${T(r[1])}</b><small>${T(r[2])}</small></span></button>`; }).join('')}
 <div class="spfam">${spRow('family','DI','My family','عائلتي',['3 members · medical insurance active','3 أفراد · التأمين الطبي فعّال'],['My journey','رحلتي'])}</div>${spMore(t('Add education or a certificate','أضف تعليم أو شهادة'),'sheet:sp:CT')}</div></section>
 <section><h2 class="st">${t('My access','صلاحياتي')}<button class="tp" data-a="sheet:sp:ERPA">${t('Request access','اطلب صلاحية')}${chev}</button></h2><div class="row-scroll cards spsys">${SP_SYS.map(spSys).join('')}<button class="card all" data-a="sheet:sp:ERPA"><span class="sq">${ic('menu')}</span>${t('All systems','كل الأنظمة')}<small>25 ${t('systems','نظام')}</small></button></div></section>
 ${sec2(t('My office and assets','مكتبي وعُهدي'),`<div class="gp rows">${spRow('facility','ORS','Office B4-12, HQ','مكتب B4-12، المقر الرئيسي',['Floor 4 · Building B','الدور 4 · مبنى B'],['My office','مكتبي'])}${spRow('location','PSRS','Parking P2-118','موقف P2-118',['Level 2','الدور 2'],['My office','مكتبي'])}${spRow('enterprise','MRBRS','Book a meeting room','احجز قاعة اجتماعات','',['My office','مكتبي'])}${spRow('computer','OA','Dell Latitude 5440','لابتوب Dell Latitude 5440',['Asset 88213 · since 2024','عهدة 88213 · من 2024'],['My assets','عُهدي'])}${spRow('sc-Business card','BC','Business cards','بطاقات العمل',['Order new cards','اطلب بطاقات جديدة'],['My assets','عُهدي'])}</div>`)}
 ${sec2(t('My policies','سياساتي'),`<div class="gp rows sppol"><div class="spsc"><b>5/6</b><span>${t('acknowledged. One needs you.','تم الإقرار بها. وحدة تحتاجك.')}</span><i style="--w:83%"></i></div>${[3,0,2,1,4,5].map(i=>{ const no = i===3&&!S.pol3; return `<button class="rw pol ${no?'no':''}" data-a="sheet:policy:${i}"><span class="t2">${no?duo('j-alert'):ic('done')}</span><div><b>${T(POLS[i])}</b>${no?`<span>${t('Needs your acknowledgement','تحتاج إقرارك')}</span>`:''}</div>${chev}</button>`; }).join('')}</div>`)}
 ${sec2(t('My data','بياناتي'),`<div class="gp rows">${spRow('person','PINFO','Personal information','البيانات الشخصية','',['My data','بياناتي'])}${spRow('id-card','ID','Identification','الهوية',['Expires 14 Mar 2029','تنتهي 14 مارس 2029'],['My data','بياناتي'])}${spRow('location','NA','National address','العنوان الوطني','',['My data','بياناتي'])}${spRow('emergency','EM','Emergency contact','جهة الاتصال للطوارئ','',['My data','بياناتي'])}${spRow('relatives','RI','Relatives at work','الأقارب في العمل','',['My data','بياناتي'])}${spRow('language','LN','Languages','اللغات','',['My data','بياناتي'])}${spRow('exit','RR','Resignation','الاستقالة','',['My data','بياناتي'],'spdim')}</div>`)}
 </div>`;
/* ---------- Workspace (my channels): voice and Maak for everyone, then only the spaces of your role ---------- */
const SP_SPACES = {
 team:['team',['My team','فريقي'],[['COOP',['COOP trainee','متدرب تعاوني'],'education'],['TMHR',['Tamheer trainee','متدرب تمهير'],'diploma'],['PRS',['Penalty request','طلب جزاء'],'policies']]],
 admin:['authority',['Delegation','التفويض'],[['DOA',['DOA request','طلب تفويض صلاحيات'],'authority'],['IADOA',['DOA internal audit','تدقيق التفويض'],'assessment']]],
 sales:['sales',['Sales and customer experience','المبيعات وتجربة العملاء'],[['EBU',['EBU discount approval','اعتماد خصم قطاع الأعمال'],'sales'],['AC',['Credit service','الخدمة الائتمانية'],'card'],['CX',['Customer experience','تجربة العملاء'],'chat'],['CXI',['Customer experience inquiry','استفسار تجربة العملاء'],'inquiry']]],
 hr:['team',['Human resources','الموارد البشرية'],[['OB',['Onboarding','استقبال الموظفين الجدد'],'person'],['AP',['Career growth programs','برامج النمو المهني'],'target'],['WNR',['Work nature reward','مكافأة طبيعة العمل'],'loan'],['HLSY',['Home loan 6th year','دعم السكن للسنة السادسة'],'house'],['CLR',['Clearance','إخلاء الطرف'],'documents'],['TR',['Termination','إنهاء الخدمة'],'exit'],['JDS',['Job description','الوصف الوظيفي'],'document'],['CSR',['Organizational restructure','إعادة الهيكلة'],'organization'],['CSRA',['Restructure approval','اعتماد إعادة الهيكلة'],'assessment'],['CRA',['Fleet car admin','إدارة سيارات الأسطول'],'car'],['SRR',['Sustainability report','تقرير الاستدامة'],'documents'],['BACP',['Branding and communication','الهوية والاتصال'],'idea']]],
 corp:['policies',['Corporate affairs','الشؤون المؤسسية'],[['PPP',['Processes and policies','الإجراءات والسياسات'],'policies'],['SMS',['SMS to employees','رسائل SMS للموظفين'],'calls']]],
 legal:['authority',['Legal','القانونية'],[['CTR',['Contracts','العقود'],'document'],['CON',['Consultation','الاستشارات'],'chat'],['INVS',['Investigations','التحقيقات'],'shield'],['PV',['Partners','الشركاء'],'team'],['DSV',['Delivery subscribers','مشتركو التوصيل'],'car']]]
};
const SP_ROLES = {emp:[], mgr:['team','admin','sales'], hr:['hr','corp'], legal:['legal']};
const SP_WAIT = {team:[['TMHR',['Tamheer trainee for Q1','متدرب تمهير للربع الأول'],['Waiting for you','بانتظارك']],['PRS',['Penalty: Ahmed S.','جزاء: أحمد س.'],['Waiting for you','بانتظارك']]],sales:[['EBU',['15% discount · Al Noor Co.','خصم 15% · شركة النور'],['Waiting for you','بانتظارك']]],hr:[['OB',['3 joiners on 4 Jan','3 موظفين جدد في 4 يناير'],['Waiting for you','بانتظارك']],['CLR',['Clearance: Sara A.','إخلاء طرف: سارة ع.'],['In progress','قيد المعالجة']]],legal:[['CTR',['Contract review · Vendor 22','مراجعة عقد · المورد 22'],['Waiting for you','بانتظارك']]]};
const spSpace = k => { const s = SP_SPACES[k], w = SP_WAIT[k] || [];
 return `<section><h2 class="st">${T(s[1])}${k==='team'?`<span class="spav">${['a','b','c','d'].map((x,i)=>`<i style="--i:${i}">${['A','S','F','N'][i]}</i>`).join('')}<em>+8</em></span>`:''}</h2>
 ${w.length?`<div class="row-scroll cards">${w.map(x=>{ spS('w-'+x[0], x[1][0], x[1][1], s[1]); return `<div class="card c24" role="button" tabindex="0" data-a="sheet:sp:w-${x[0]}"><div class="top"><span class="tag">${t('Task','مهمة')}</span><span>${t('Today','اليوم')}</span></div><h3>${T(x[1])}</h3><div class="prog"><i style="width:45%"></i></div><div class="stg"><span>${CLOCK}${T(x[2])}</span></div></div>`; }).join('')}</div>`:''}
 <div class="gp rows">${s[2].map(x=>spRow(x[2], x[0], x[1][0], x[1][1], '', s[1])).join('')}</div></section>`; };
const chW = () => { const roles = SP_ROLES[S.wsr||'mgr'], pend = roles.reduce((n,k)=>n+(SP_WAIT[k]||[]).length,0);
 return `<div class="hero tabh h11"><div class="head-space"></div><h2 class="vt">${t('Employee voice','صوت الموظف')}</h2><div class="row-scroll vo vo3">${VOICE11.map(v=>`<button data-a="sheet:svc:${v[2]}">${duo(v[0])}<span>${T(v[1])}</span></button>`).join('')}</div><h2 class="st mkh">${t('Maak committee','لجنة معك')}</h2>${maak11()}</div>
 <div class="secs s11 spw">${roles.length?`<section><h2 class="st">${t('My workspace','مساحة عملي')}</h2><div class="gp">${spBars([['c',String(pend).padStart(2,'0'),['items','عناصر'],['Waiting for you','بانتظارك']],['y','05',['items','عناصر'],['In progress','قيد المعالجة']],['g','12',['items','عناصر'],['Done this month','منجزة هالشهر']]])}${spMore(t('All my work','كل شغلي'),'page:list')}</div></section>${roles.map(spSpace).join('')}`
 :`<section><div class="gp spno">${sq2('briefcase')}<div><b>${t('Your workspace is empty','مساحة عملك فاضية')}</b><span>${t('Spaces appear here when your role has them: my team, sales, HR, legal.','تظهر المساحات هنا حسب دورك: فريقي، المبيعات، الموارد البشرية، القانونية.')}</span></div></div></section>`}
 <div class="bigs">${[['j-docs',t('Document center','مركز المستندات'),'page:docs'],['j-apps',t('Applications','التطبيقات'),'page:apps']].map(b=>`<button class="gp" data-a="${b[2]}">${sq2(b[0])}<div><b>${b[1]}</b></div>${chev}</button>`).join('')}</div></div>`; };
/* ===== Sprint v2 (31 Dec): our old Profile and Workspace (proto, 17 Dec), redesigned in the spirit of the released Home ===== */
let spCard = 0, spDesk = 0;
const QRI = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2zM6.500 6.500h1v1h-1zM16.500 6.500h1v1h-1zM6.500 16.500h1v1h-1z"/></svg>';
/* v5 (31 Dec, user): an Alfursan-style wallet. 1 overview (static HR data, no action), 2 employee card, 3 access card, 4 business card or a request for one */

/* v6 (31 Dec, user): every section has its own component; nothing on this page repeats another section's look */
let spYr = 2026;
const spBar = () => `<i class="fbar" aria-hidden="true"><u></u></i>`;
/* v9 (31 Dec, user): no header repeat; the overview card holds everything; cards centred; bars run to the edge with the coral square under their end */
window.spDots = el => { const c = [...el.children], r = el.getBoundingClientRect(), mid = r.left + r.width/2; let k = 0, best = 1e9; c.forEach((x,i)=>{ const q = x.getBoundingClientRect(), d = Math.abs(q.left + q.width/2 - mid); if(d<best){best=d;k=i;} }); document.querySelectorAll('#fwd i').forEach((d,i)=>d.classList.toggle('on',i===k)); };
const spWallet = () => `<div class="fws" id="fws" onscroll="spDots(this)">
 <button class="fw fw-ov" data-a="page:spme" aria-label="${t('My profile','ملفي الشخصي')}"><div class="fo-t"><img src="img/avatar.jpg" alt=""><div><b>${NAME()}</b><span>${t('Senior product specialist','أخصائي منتجات أول')}</span></div></div>
  <span class="fo-lv" aria-label="${t('Level 5','المستوى 5')}"><svg viewBox="0 0 52 52" aria-hidden="true">${[0,1,2,3,4].map(c=>Array.from({length:c+1},(_,r)=>`<rect x="${c*11}" y="${44-r*11}" width="8" height="8" class="${c===4&&r===4?'k':''}" style="--r:${r};--c:${c}"/>`).join('')).join('')}</svg><em>L5</em></span>
  <dl class="fo-d2"><div><dt>${t('Sector','القطاع')}</dt><dd>${t('Digital Channels','القنوات الرقمية')}</dd></div><div class="fo-dv"><dt>${t('Division','الإدارة')}</dt><dd>${t('Product','المنتجات')}</dd></div><div class="fo-m"><dt>${t('Manager','المدير')}</dt><dd>${t('Faisal bin Abdulrahman Al-Qahtani','فيصل بن عبدالرحمن القحطاني')}</dd></div></dl>
  <div class="fw-f fo-f"><span class="fw-go">${t('My profile','ملفي الشخصي')}${chev2}</span></div></button>
 <button class="fw fw-id" data-a="sheet:cards:0" aria-label="${t('Employee card','بطاقة الموظف')}">${duo('logo-channels','fw-l')}<span class="fw-k">${t('Employee card','بطاقة الموظف')}</span><div class="fw-p"><img src="img/avatar.jpg" alt=""><div><b>${NAME()}</b><span>${t('Employee number','الرقم الوظيفي')} · 10234</span></div></div>${spBar()}<div class="fw-f"><span>${t('Saudi','سعودي')}</span><span class="fw-go">${t('View card','عرض البطاقة')}${chev2}</span></div></button>
 <button class="fw fw-ac" data-a="sheet:cards:1" aria-label="${t('Access card','بطاقة الدخول')}">${duo('logo-channels','fw-l')}<span class="fw-k">${t('Access card','بطاقة الدخول')}</span><div class="fw-q">${duo('qr')}<div><b>${t('Hold it to the reader','قرّبها من القارئ')}</b><span>${t('Employee number','الرقم الوظيفي')} · 10234</span></div></div>${spBar()}<div class="fw-f"><span>${t('Valid until 31 Dec 2027','صالحة حتى 31 ديسمبر 2027')}</span><span class="fw-go">${t('View card','عرض البطاقة')}${chev2}</span></div></button>
 ${S.hasBC?'':`<button class="fw fw-bc0" data-a="sheet:spBC" aria-label="${t('Create a new business card','إنشاء بطاقة عمل جديدة')}"><span class="fw-k">${t('Business card','بطاقة العمل')}</span><span class="bc0-p"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg></span><b class="bc0-t">${t('Create a new business card','أنشئ بطاقة عمل جديدة')}</b><span class="bc0-s">${t('You don’t have one yet. We’ll print and deliver it to you.','ما عندك بطاقة للحين، نطبعها ونوصلها لك.')}</span></button>`}
 </div><div class="fwd" id="fwd" aria-hidden="true">${[0,1,2,3].map(i=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`;
/* Financial: a summary with three tabs. The services live inside the Financial page */
const SPF = [['Payments','المدفوعات'],['Installments','الأقساط'],['Etisalaty Flex','اتصالاتي فلكس']];
const spHid = v => S.finHide ? '•••••' : v;
const spFin3 = (big, l) => `<div class="sfn"><small>${T(big[0])}</small><b class="${big[2]||''}">${spHid(big[1])} <em>${t('SAR','ر.س')}</em></b></div><div class="sf3">${l.map(x=>`<div class="${x[2]}"><i></i><span>${T(x[0])}</span><b>${spHid(x[1])}</b></div>`).join('')}</div>`;
const spFinBody = () => { const k = S.spFt||0;
 if(k===0) return spFin3([['Net · December 2026','الصافي · ديسمبر 2026'],'38,100','g'],[[['Net','الصافي'],'38,100','g'],[['Earnings','الدخل'],'42,900','p'],[['Deductions','الخصومات'],'4,800','c']]);
 if(k===1) return spFin3([['Remaining','المتبقي'],'84,000'],[[['Total','الإجمالي'],'214,000','p'],[['Paid','المدفوع'],'130,000','g'],[['Remaining','المتبقي'],'84,000','c']]);
 return spFin3([['Remaining this month','المتبقي هالشهر'],'400'],[[['Compensation','التعويض'],'1,000','p'],[['Invoices','الفواتير'],'600','g'],[['Remaining','المتبقي'],'400','c']]); };
const spFin = () => `<section><h2 class="st">${t('Financial','المالية')}<button class="eye" data-a="spEye" aria-pressed="${!S.finHide}" aria-label="${S.finHide?t('Show','إظهار'):t('Hide','إخفاء')}">${(eyeBtn('fin',S.finHide).match(/<svg[\s\S]*<\/svg>/)||[''])[0]}</button></h2>
 <div class="gp sfin" id="spfin" style="--i:${S.spFt||0}"><div class="sft" role="tablist">${SPF.map((x,i)=>`<button role="tab" aria-selected="${(S.spFt||0)===i}" data-a="spFt:${i}">${T(x)}</button>`).join('')}<i class="sft-i"></i></div><div class="sfc">${spFinBody()}</div>${spMore(t('Financial services and details','الخدمات المالية والتفاصيل'),'payOpen')}</div></section>`;
const SP_LART = {"home": "<path class=\"n ln\" d=\"M18 104H142\"/><path class=\"fw ln\" d=\"M52 58H108V104H52Z\"/><path class=\"n ln\" d=\"M42 62 80 30 118 62\"/><path class=\"fw ln\" d=\"M96 36H104V50H96Z\"/><path class=\"fk\" d=\"M73 80H87V104H73Z\"/><path class=\"n ln\" d=\"M58 68H68V78H58ZM92 68H102V78H92Z\"/><g class=\"m3sl\"><path class=\"fp\" d=\"M104 18H146V26H104Z\"/><path class=\"fk mv\" d=\"M104 18H112V26H104Z\"/></g>", "car": "<path class=\"n ln ds\" d=\"M14 102H146\"/><path class=\"fw ln\" d=\"M26 86V72L42 58H104L122 72H136V86Z\"/><path class=\"n ln\" d=\"M48 62H76V72H40ZM82 62H100L112 72H82Z\"/><circle class=\"fw ln\" cx=\"52\" cy=\"88\" r=\"9\"/><circle class=\"fw ln\" cx=\"112\" cy=\"88\" r=\"9\"/><circle class=\"n ln\" cx=\"52\" cy=\"88\" r=\"3\"/><circle class=\"n ln\" cx=\"112\" cy=\"88\" r=\"3\"/><path class=\"fk\" d=\"M129 75H135V80H129Z\"/><g class=\"m3sl\"><path class=\"fp\" d=\"M40 26H112V34H40Z\"/><path class=\"fk mv\" d=\"M40 26H50V34H40Z\"/></g>", "free": "<path class=\"n lk\" d=\"M44 46 35 41M44 60H33M116 46 125 41M116 60H127\"/><path class=\"fp\" d=\"M62 42 80 26 98 42V100H62Z\"/><circle class=\"fw lw\" cx=\"80\" cy=\"40\" r=\"4\"/><circle class=\"n lw\" cx=\"72\" cy=\"62\" r=\"5\"/><circle class=\"n lw\" cx=\"88\" cy=\"84\" r=\"5\"/><path class=\"n lw\" d=\"M91 55 69 91\"/><g class=\"m3sl\"><path class=\"fp\" d=\"M48 106H112V113H48Z\"/><path class=\"fk mv\" d=\"M48 106H57V113H48Z\"/></g>", "edu": "<path class=\"fw ln\" d=\"M44 74H116V86H44Z\"/><path class=\"fp\" d=\"M50 86H112V98H50Z\"/><path class=\"fw ln\" d=\"M40 98H120V110H40Z\"/><path class=\"fk\" d=\"M100 98H106V110H100Z\"/><path class=\"n ln\" d=\"M58 46V60C68 66 92 66 102 60V46\"/><path class=\"fp\" d=\"M80 20 122 37 80 54 38 37Z\"/><path class=\"n lk\" d=\"M122 37V54\"/><path class=\"fk mv2\" d=\"M119 54H125V62H119Z\"/>", "share": "<path class=\"fw ln\" d=\"M28 52H52V92H28Z\"/><path class=\"fp\" d=\"M68 36H92V86H68Z\"/><path class=\"fw ln\" d=\"M108 52H132V92H108Z\"/><path class=\"n ln ds\" d=\"M52 72H68M92 72H108\"/><path class=\"fk mv2\" d=\"M72 44H88V50H72Z\"/><path class=\"n lw\" d=\"M76 80H84\"/><path class=\"n ln\" d=\"M37 86H43M117 86H123\"/><g class=\"m3sl\"><path class=\"fp\" d=\"M40 102H120V109H40Z\"/><path class=\"fk mv\" d=\"M40 102H50V109H40Z\"/></g>", "flex": "<path class=\"n lk\" d=\"M38 22C42 18 48 18 52 22M34 17C40 11 50 11 56 17\"/><path class=\"fw ln\" d=\"M44 28H84V104H44Z\"/><path class=\"n ln\" d=\"M58 34H70M60 98H68\"/><path class=\"fp\" d=\"M74 42H120V100L114 96 108 100 102 96 96 100 90 96 84 100 78 96 74 99Z\"/><path class=\"n lw\" d=\"M82 54H112M82 62H104M82 84H100\"/><path class=\"fk mv2\" d=\"M82 70H104V77H82Z\"/>"};
const SP_POL = [3,0,2,1,4,5];
const spBCx = 0;
Object.assign(SP_LART, {"nursery": "<path class=\"n ln\" d=\"M18 104H142\"/><path class=\"fw ln\" d=\"M44 54H112C112 78 96 90 78 90 60 90 44 78 44 54Z\"/><path class=\"fp\" d=\"M44 54A34 34 0 0 1 78 22V54Z\"/><path class=\"n ln\" d=\"M44 54A34 34 0 0 1 78 22V54M112 54H124L128 44\"/><circle class=\"fw ln\" cx=\"58\" cy=\"98\" r=\"7\"/><circle class=\"fw ln\" cx=\"100\" cy=\"98\" r=\"7\"/><path class=\"n ln\" d=\"M66 90 62 92M92 90 96 92\"/><path class=\"fk mv2\" d=\"M74 30H82V38H74Z\"/>", "sne": "<path class=\"fw ln\" d=\"M30 40C46 34 64 34 80 44V102C64 92 46 92 30 98Z\"/><path class=\"fp\" d=\"M80 44C96 34 114 34 130 40V98C114 92 96 92 80 102Z\"/><path class=\"n lw\" d=\"M92 56C102 52 112 52 120 54M92 66C102 62 112 62 120 64M92 76C102 72 112 72 116 73\"/><path class=\"n ln\" d=\"M40 56C50 52 60 52 70 56M40 66C50 62 60 62 70 66\"/><path class=\"fk mv2\" d=\"M52 84C48 80 42 78 42 74 42 71 45 69 48 70 50 71 52 73 52 73 52 73 54 71 56 70 59 69 62 71 62 74 62 78 56 80 52 84Z\"/><g class=\"m3sl\"><path class=\"fp\" d=\"M40 110H120V116H40Z\"/><path class=\"fk mv\" d=\"M40 110H50V116H40Z\"/></g>", "marriage": "<path class=\"fw ln\" d=\"M42 58H118V104H42Z\"/><path class=\"fp\" d=\"M36 44H124V58H36Z\"/><path class=\"fk\" d=\"M74 44H86V104H74Z\"/><path class=\"n lk\" d=\"M80 44C70 28 54 30 58 40 60 46 72 44 80 44 88 44 100 46 102 40 106 30 90 28 80 44Z\"/><circle class=\"n ln mv2\" cx=\"56\" cy=\"82\" r=\"8\"/><circle class=\"n ln\" cx=\"104\" cy=\"82\" r=\"8\"/>", "driving": "<path class=\"fw ln\" d=\"M28 34H132V96H28Z\"/><path class=\"fp\" d=\"M28 34H132V46H28Z\"/><path class=\"fp\" d=\"M38 56H66V86H38Z\"/><circle class=\"n lw\" cx=\"52\" cy=\"66\" r=\"5\"/><path class=\"n lw\" d=\"M44 82C46 76 58 76 60 82\"/><path class=\"n ln\" d=\"M76 60H120M76 70H112M76 80H100\"/><path class=\"fk mv2\" d=\"M106 84H124V90H106Z\"/><g class=\"m3sl\"><path class=\"fp\" d=\"M40 106H120V113H40Z\"/><path class=\"fk mv\" d=\"M40 106H50V113H40Z\"/></g>", "eduloan": "<path class=\"fw ln\" d=\"M30 78H96V90H30Z\"/><path class=\"fp\" d=\"M36 90H102V102H36Z\"/><path class=\"fw ln\" d=\"M26 66H92V78H26Z\"/><path class=\"fk\" d=\"M80 66H86V78H80Z\"/><path class=\"n ln\" d=\"M44 50V40L62 32 80 40V50M62 32V26\"/><circle class=\"fw ln\" cx=\"122\" cy=\"80\" r=\"16\"/><circle class=\"n ln\" cx=\"122\" cy=\"80\" r=\"10\"/><path class=\"fk mv2\" d=\"M119 74H125V86H119Z\"/>", "advhousing": "<path class=\"n ln\" d=\"M14 104H120\"/><path class=\"fw ln\" d=\"M30 60H86V104H30Z\"/><path class=\"n ln\" d=\"M22 64 58 34 94 64\"/><path class=\"fp\" d=\"M50 80H66V104H50Z\"/><path class=\"n ln\" d=\"M36 70H44V78H36Z\"/><circle class=\"fw lk\" cx=\"116\" cy=\"56\" r=\"10\"/><path class=\"n lk\" d=\"M116 66V96M116 80H124M116 88H122\"/><g class=\"m3sl\"><path class=\"fp\" d=\"M92 22H140V29H92Z\"/><path class=\"fk mv\" d=\"M92 22H101V29H92Z\"/></g>"});
const SP_ELIG = [['free','sheet:svc:free',['Interest-free loan','قرض بدون فوائد']],['car','sheet:loan:0',['Car loan','قرض السيارة']],['edu','sheet:svc:edu',['Education allowance','بدل التعليم']],['share','sheet:svc:share',['Sharekaty','شركتي']],['home','sheet:home:0',['Home loan support','دعم القرض السكني']],['nursery','sheet:sp:NUAR',['Nursery allowance','بدل الحضانة']],['sne','sheet:sp:SNE',['Special needs education','تعليم ذوي الاحتياجات الخاصة']],['marriage','sheet:sp:MG',['Marriage gift','هدية الزواج']],['driving','sheet:sp:DL',['Driving license','رخصة القيادة']],['eduloan','sheet:sp:EL',['Educational assistance loan','قرض المساعدة التعليمية']],['advhousing','sheet:sp:AH',['Advance housing','سلفة السكن']]];
SP_ELIG.forEach(x=>{ if(x[1].startsWith('sheet:sp:')) spS(x[1].slice(9), x[2][0], x[2][1], ['Loans and benefits','القروض والمزايا']); });
const spLn = x => `<button data-a="${x[1]}"><span class="spart-i"><svg class="ia" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${SP_LART[x[0]]}</svg></span><b>${T(x[2])}</b>${chev}</button>`;
const SP_ASSETS2 = [['Laptop','لابتوب','Dell Latitude 7440','33019',['Since Mar 2024','من مارس 2024'],'dev'],['Phone','جوال','iPhone 15','41188',['Since Jan 2025','من يناير 2025'],'dev'],['Car','سيارة',['Toyota Camry 2023','تويوتا كامري 2023'],'C-2210',['Until Mar 2027','حتى مارس 2027'],'car']];
const spNm = v => typeof v==='string'?v:T(v);
const spAll = (n, a) => `<button class="card all" data-a="${a}"><span class="sq">${ic('menu')}</span>${t('See all','عرض الكل')}<small>${n}</small></button>`;
const SP_RES = {2025:[['Leading','رائد'],['You exceeded 4 of 5 goals and led the jusur design project.','تجاوزت 4 من 5 أهداف وقدت تصميم مشروع جسور.'],'open'],2024:[['Exceeds','يفوق التوقعات'],['You met every goal and launched two journeys.','حققت كل الأهداف وأطلقت رحلتين.'],'closed']};
const spPerf = () => { const h = S.perfHide, r = SP_RES[spYr];
 const body = spYr===2026 ? `<ol>${[['j-target',t('Objective setting','تحديد الأهداف'),1],['j-mid',t('Mid-year evaluation','تقييم منتصف العام'),0],['j-end',t('End-year evaluation','تقييم نهاية العام'),0]].map(x=>`<li class="${x[2]?'on':''}">${sq2(x[0])}<div><b>${x[1]}</b><span>${h?DOTS:x[2]?t('Not submitted','لم يُقدّم'):t('Not started yet','لم يبدأ بعد')}</span></div><button class="btn line" ${x[2]?'data-a="sheet:svc:obj"':'disabled'}>${t('Add','إضافة')}</button></li>`).join('')}</ol>`
  : `<div class="sprt"><small>${t('Final rating','التقييم النهائي')}</small><b>${h?DOTS:T(r[0])}</b><p>${h?DOTS:T(r[1])}</p>${r[2]==='open'?`<button class="btn line" data-a="sheet:svc:griev">${t('Raise a grievance','قدّم تظلّم')}</button>`:`<span class="spr-c">${ic('done')}${t('Grievance window closed','انتهت فترة التظلم')}</span>`}</div>`;
 return `<div class="gp pf11 spf2"><div class="mo"><button data-a="spYr:1" ${spYr>=2026?'disabled':''} aria-label="${t('Next year','السنة التالية')}">${chev}</button><span>${ic('cal')}<b>${spYr}</b></span><button data-a="spYr:-1" ${spYr<=2024?'disabled':''} aria-label="${t('Previous year','السنة السابقة')}">${chev}</button></div>${body}</div>`; };
const myP2 = () => { const left = S.pol3?0:1, done = SP_POL.length-left, pc = done/SP_POL.length;
 return `<div class="hero tabh h11 sph5"><div class="head-space"></div></div>
 <div class="secs s11 spx spx2"><div class="spedge">${spWallet()}</div>
 <section><button class="sppr gp ${left?'pend':'done'}" data-a="sheet:spPols"><span class="sppr-r" style="--p:${pc*100}"><b>${done}<small>/${SP_POL.length}</small></b></span><div><b>${t('My policies','سياساتي')}</b><span>${t(`${done} acknowledged`,`${done} تم الإقرار بها`)}${left?` · <em>${t(`${left} waiting for you`,`${left} بانتظارك`)}</em>`:''}</span></div>${chev}</button></section>
 ${spFin()}
 <section><h2 class="st">${t('Loans and benefits','القروض والمزايا')}</h2><div class="row-scroll spsq">${(SP_ELIG.length>8?SP_ELIG.slice(0,7):SP_ELIG).map(x=>`<button class="gp" data-a="${x[1]}"><span class="spart-i"><svg class="ia" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${SP_LART[x[0]]}</svg></span><b>${T(x[2])}</b></button>`).join('')}${SP_ELIG.length>8?`<button class="card all" data-a="sheet:spLoans"><span class="sq">${ic('menu')}</span>${t('See all','عرض الكل')}<small>${SP_ELIG.length}</small></button>`:''}</div></section>
 <section><h2 class="st">${t('Performance','الأداء')}${eyeBtn('perf',S.perfHide)}</h2><div id="perfc">${spPerf()}</div></section>
 <section class="spjs"><h2 class="st">${t('My journey','مساري')}</h2><div class="gp spjl"><ol>${[[2019,['Joined','انضممت']],[2021,['Promotion','ترقية']],[2023,['Google UX','Google UX']],[2024,['Grade 12','الدرجة 12']],[2026,['Now','الحين']]].map((j,k,a)=>`<li class="${k===a.length-1?'jn':''}"><span>${T(j[1])}</span><i></i><b>${j[0]}</b></li>`).join('')}</ol><button class="more" data-a="sheet:sp:CT">${t('Update my journey','حدّث مساري')}${chev2}</button></div>${(spS('CT','Education and certificates','التعليم والشهادات',['My journey','مساري']),'')}</section>
 <section><h2 class="st">${t('My assets','عُهدي')}</h2><div class="row-scroll cards spcol">${SP_ASSETS2.map(x=>`<div class="card c24 spa" role="button" tabindex="0" data-a="sheet:spAssets"><div class="top"><span class="tag q">${t(x[0],x[1])}</span><span>${T(x[4])}</span></div><h3>${spNm(x[2])}</h3><div class="stg"><span>${t('Asset number','رقم الأصل')}</span><bdi>${x[3]}</bdi></div></div>`).join('')}${spAll(t(`${SP_ASSETS2.length} assets`,`${SP_ASSETS2.length} عهد`),'sheet:spAssets')}</div></section>
 <section><button class="spres" data-a="sheet:svc:resign">${t('Resignation','الاستقالة')}</button></section>
 </div>`; };
/* ---------- Workspace ---------- */
const DESKS = {
 mgr:[['j-sales',['Sales support','دعم المبيعات'],2],[['policies',['15% discount · Al Noor Co.','خصم 15% · شركة النور'],['EBU discount','خصم قطاع الأعمال'],['Today','اليوم'],'sheet:svc:ebu:1:0'],['card',['Credit limit · Retail partner','الحد الائتماني · شريك تجزئة'],['Credit limit','الحد الائتماني'],['Tue','الثلاثاء'],'sheet:svc:gen:1:1']],[['sheet:svc:ebu:1:0',['EBU discount','خصم قطاع الأعمال']],['sheet:svc:gen:1:1',['Credit limit','الحد الائتماني']],['sheet:svc:gen:1:2',['COMIS','COMIS']]]]
};
const deskSec = () => { const d = S.wsr==='emp' ? null : DESKS.mgr; if(!d) return '';
 return `<section><h2 class="st">${t('Your role’s tasks','مهام وظيفتك')}</h2><div class="gp spd">
 <button class="spd-h" data-a="page:list">${sq2(d[0][0])}<div><b>${T(d[0][1])}</b><span>${d[0][2]} ${t('waiting for you','بانتظارك')}</span></div></button>
 ${d[1].map(r=>`<button class="e24 spd-r" data-a="${r[4]}"><span class="dt ico">${duo(r[0])}</span><span class="n"><b>${T(r[1])}</b><small>${T(r[2])}</small></span><span class="spd-w">${T(r[3])}</span></button>`).join('')}
 <div class="spd-c">${d[2].map(x=>`<button data-a="${x[0]}">+ ${T(x[1])}</button>`).join('')}</div>${spMore(t('More','المزيد'),'page:list')}</div></section>`; };
const chW2 = () => `<div class="hero tabh h11 spw2h"><div class="head-space"></div>
 <div class="spo"><small>${t('My office today','مكتبي اليوم')}</small><b>${t('Floor 7 · B-24-7','الدور 7 · B-24-7')}</b><span>${t('Tower B · HQ, Riyadh','البرج B · المقر الرئيسي، الرياض')}</span>
 <div class="spo-a">${[['car','sheet:svc:car:3:0',['Car request','طلب سيارة']],['email','sheet:svc:gen:3:1',['Mailing request','طلب إرسال بريد']],['computer','sheet:svc:gen:0:3',['Office automation','أتمتة المكاتب']],['j-facility','sheet:sup11:3',['Facility services','خدمات المرافق']]].map(x=>`<button data-a="${x[1]}">${duo(x[0])}<span>${T(x[2])}</span></button>`).join('')}</div>
 <i class="spo-sq"></i></div></div>
 <div class="secs s11 spw2">
 <section><h2 class="st">${t('My tools','أدواتي')}</h2><div class="spto">${[['j-apps','page:apps',['Company apps','تطبيقات الشركة'],['8 apps','8 تطبيقات']],['j-docs','page:docs',['Company documents','مستندات الشركة'],['Policies, forms, templates','سياسات، نماذج، قوالب']]].map(x=>`<button class="gp" data-a="${x[1]}">${sq2(x[0])}<b>${T(x[2])}</b><span>${T(x[3])}</span></button>`).join('')}</div></section>
 ${sec2(t('Support services','خدمات الدعم'),`<div class="row-scroll tl sup">${SUP11.map((x,i)=>`<button data-a="${x[2].length?'sheet:sup11:'+i:'sheet:svc:gen:'+i+':'}">${sq2(x[0])}<span>${T(x[1])}</span></button>`).join('')}</div>`)}
 <section><h2 class="st">${t('My systems','أنظمتي')}</h2><div class="gp rows spsy">${[['remote','svc:vpn:0:1','VPN',['Ends in 5 days','تنتهي بعد ٥ أيام'],'c',['Renew','جدّدها']],['apps','svc:gen:0:0','ERP',['Active','فعّال'],'g'],['apps','svc:gen:0:0','OMS',['Requested · with IT','قيد الطلب · لدى التقنية'],'y'],['email','svc:gen:0:4',['Email services','خدمات البريد'],['3 external domains allowed','٣ نطاقات خارجية مسموحة'],'g']].map(x=>{ return `<button class="rw" data-a="sheet:${x[1]}">${sq2(x[0])}<div><b>${typeof x[2]==='string'?x[2]:T(x[2])}</b><span class="${x[4]}">${T(x[3])}</span></div>${x[5]?`<em class="spr">${T(x[5])}</em>`:chev}</button>`; }).join('')}${spMore(t('More','المزيد'),'sheet:sup11:0')}</div></section>
 ${deskSec()}
 <section><h2 class="st">${t('From leadership','من القيادة')}</h2><div class="row-scroll vo vo3 spv">${VOICE11.map(v=>`<button data-a="sheet:svc:${v[2]}">${duo(v[0])}<span>${T(v[1])}</span></button>`).join('')}</div>${maak11()}</section>
 </div>`;

/* 31 Dec: our own profile page, grouped; and the financial services inside the Financial page */
const SP_PG = [[['About me','عني'],[0,2,3]],[['My work','عملي'],[1,10]],[['My family','عائلتي'],[4,5]],[['Learning','التعلّم'],[7,8]],[['In an emergency','وقت الطوارئ'],[11]]];
const spSum = p => p[3].slice(0,2).map(k=>T(k[1])).join(' · ');
PAGES.spme = () => `<div class="page lb spme">${head(t('My profile','ملفي الشخصي'))}<div class="spme-h"><button class="ph" data-a="later:photo" aria-label="${t('Change photo','تغيير الصورة')}"><img src="img/avatar.jpg" alt=""><i>${duo('edit')}</i></button><div><h2>${NAME()}</h2><p>${t('Senior product specialist','أخصائي منتجات أول')}</p><span><bdi>10234</bdi> · ${t('Joined 2019','انضم 2019')}</span></div></div>${SP_PG.map(g=>`<section><h3 class="spme-t">${T(g[0])}</h3><div class="gp spme-l">${g[1].map(i=>{const p=PROF[i]; return p?`<button data-a="sheet:spPI:${i}">${sq2(p[0])}<div><b>${T(p[1])}</b><span>${spSum(p)}</span></div>${chev}</button>`:'';}).join('')}</div></section>`).join('')}<button class="spres" data-a="sheet:svc:resign">${t('Resignation','الاستقالة')}</button></div>`;
const SP_FS = [['j-cert','cert'],['j-conf','conf'],['j-bankset','iban'],['j-t-mobile','pay']];
const _spFinPg = PAGES.fin;
PAGES.fin = () => _spFinPg().replace(/<\/div>$/, `<section class="spfs"><h2 class="st">${t('Financial services','الخدمات المالية')}</h2><div class="spfs-g">${SP_FS.map(x=>`<button class="gp" data-a="sheet:svc:${x[1]}">${sq2(x[0])}<b>${T(SVC[x[1]][0])}</b></button>`).join('')}</div></section></div>`);
/* Request forms from the current app. Fields: s select, t text, d date, a long text, f file, c checkbox, r one choice, m several choices, n note, p paragraph */
const CMT = ['a',['Comment (optional)','تعليق (اختياري)']], ATT = ['f',['Attachment','المرفقات']], JUST = ['a',['Business justification','مبرر العمل']], MSG = ['a',['Message','الرسالة']], YN = [['Yes','نعم'],['No','لا']];
const SVC = {
 cert:[['Salary certificate','شهادة راتب'],[['s',['Certificate language','لغة الشهادة'],[['Arabic','العربية'],['English','الإنجليزية']]],CMT,['c',['Include salary details','تضمين تفاصيل الراتب']],['c',['Add Chamber of Commerce stamp (fee 35 SAR)','إضافة ختم الغرفة التجارية (الرسوم 35 ريال)']],['c',['I agree to deduct the fee from my next payroll','أوافق على خصم الرسوم من راتبي القادم']]]],
 conf:[['Salary confirmation','تثبيت راتب'],[['s',['Bank','البنك'],[['Sample Bank','بنك تجريبي'],['Another Bank','بنك آخر']]],CMT]],
 iban:[['IBAN update','تحديث الآيبان'],[['s',['Bank','البنك'],[['Sample Bank','بنك تجريبي'],['Another Bank','بنك آخر']]],['t',['IBAN','رقم الآيبان'],'SA00 0000 0000 0000 0000 0000'],ATT,['c',['I acknowledge that all data entered above is correct','أقر بأن جميع البيانات أعلاه صحيحة']]]],
 pay:[['stc pay account registration','تسجيل حساب stc pay'],[['n',['Because of the payroll run, you cannot register or update your stc pay account from the 9th to the 15th of each month.','بسبب إجراءات الرواتب، لا يمكن تسجيل حساب stc pay أو تحديثه من يوم 9 إلى يوم 15 من كل شهر.']],['t',['Account number','رقم الحساب'],'05X XXX XXXX'],CMT,['c',['I acknowledge that all data entered above is correct','أقر بأن جميع البيانات أعلاه صحيحة']]]],
 obj:[['Objective setting','تحديد الأهداف'],[['t',['Objective name','اسم الهدف'],''],['s',['Period','الفترة'],[['Full year','السنة كاملة'],['First half','النصف الأول'],['Second half','النصف الثاني'],['First quarter','الربع الأول']]],['s',['Target weight','وزن الهدف'],['5%','10%','15%','20%','25%','30%'].map(x=>[x,x])],['t',['KPI','مؤشر الأداء'],'']]],
 share:[['Sharekaty','شركتي'],[['p',['Registered numbers','الأرقام المسجلة'],['Up to 3 mobile numbers and 2 landline or Baity numbers.','حتى 3 أرقام جوال ورقمي هاتف ثابت أو بيتي.']],['t',['Mobile 1','جوال 1'],'05X XXX XXXX'],['t',['Mobile 2','جوال 2'],''],['t',['Landline or Baity','هاتف ثابت أو بيتي'],'']]],
 edu:[['Education allowance','بدل التعليم'],[['s',['Dependent','المعال'],[['Salman, 4 years','سلمان، 4 سنوات']]],ATT,CMT]],
 free:[['Interest-free loan','قرض بدون فوائد'],[['t',['Amount (SAR)','المبلغ (ريال)'],''],['s',['Number of installments','عدد الأقساط'],['6','12','24'].map(x=>[x,x])],CMT]],
 resign:[['Resignation','الاستقالة'],[['d',['Last working day','آخر يوم عمل']],['a',['Reason','السبب']],ATT]],
 ceo:[['Contact CEO','تواصل مع الرئيس'],[['p',['Description','الوصف'],['This service lets employees write directly to the CEO.','تتيح هذه الخدمة للموظف الكتابة مباشرة إلى الرئيس التنفيذي.']],MSG,ATT]],
 kit:[['Let’s keep in touch','خلك قريب'],[['r',['What does this request concern?','ما موضوع الطلب؟'],[['Personal matter','أمر شخصي'],['Business matter','أمر عمل']]],['r',['Did you share your case with your sector?','هل شاركت حالتك مع قطاعك؟'],YN],['r',['Did you share your case with the employee care team?','هل شاركت حالتك مع فريق رعاية الموظف؟'],YN],['r',['Did you share your case with the GM or VP?','هل شاركت حالتك مع المدير العام أو نائب الرئيس؟'],YN],['m',['How would you like us to reach you?','كيف تفضّل أن نتواصل معك؟'],[['In-person meeting','اجتماع حضوري'],['Chat in the request','محادثة في الطلب'],['Phone','اتصال']]],['a',['Details','التفاصيل']]]],
 idea:[['My suggestions','اقتراحاتي'],[MSG,ATT]], griev:[['Grievance','تظلّم'],[MSG,ATT]], inq:[['Inquiry','استفسار'],[MSG,ATT]], comm:[['Commission objection','اعتراض على العمولة'],[['s',['Month','الشهر'],[['November 2026','نوفمبر 2026'],['October 2026','أكتوبر 2026']]],MSG,ATT]],
 maak:[['Maak committee request','طلب لجنة معك'],[['a',['The problem','المشكلة']],['a',['Your suggested solution','الحل المقترح']],ATT]],
 gen:[['Request','طلب'],[JUST,CMT,ATT]],
 vpn:[['Remote services','الخدمات عن بُعد'],[['r',['Service','الخدمة'],[['VPN','VPN'],['PAM','PAM']]],['r',['Request for','الطلب لـ'],[['Myself','لي'],['Someone else','شخص آخر']]],['s',['VPN type','نوع VPN'],[['Standard','عادي'],['Extended','موسّع']]],['t',['Email','البريد'],''],JUST,CMT,ATT]],
 ebu:[['EBU discount approval','اعتماد خصم قطاع الأعمال'],[['r',['Type','النوع'],[['Discount approval','اعتماد خصم'],['Quantity approval','اعتماد كمية']]],['s',['Sector','القطاع'],[['Government','حكومي'],['Private','خاص']]],['s',['Region','المنطقة'],[['Central','الوسطى'],['Western','الغربية'],['Eastern','الشرقية']]],ATT,['c',['I confirm that all data is correct','أؤكد أن جميع البيانات صحيحة']]]],
 car:[['Car request','طلب سيارة'],[['t',['Mobile number','رقم الجوال'],'05X XXX XXXX'],['s',['Region','المنطقة'],[['Central','الوسطى'],['Western','الغربية'],['Eastern','الشرقية']]],['s',['Type of transportation','نوع النقل'],[['Inside the city','داخل المدينة'],['Airport','المطار']]],['d',['Date','التاريخ']],JUST,CMT]]};
/* Home loan: eligibility, then the four steps of the current app */
const HL = [['Property details','بيانات العقار'],['Loan details','بيانات القرض'],['Support','الدعم'],['Review','المراجعة']];
const HF = [[['s',['Property type','نوع العقار'],[['Apartment','شقة'],['Villa','فيلا'],['Land','أرض']]],['t',['Total loan (SAR)','إجمالي القرض (ريال)'],'1,350,000'],ATT,CMT],[['t',['Loan amount per year (SAR)','مبلغ القرض السنوي (ريال)'],'100,000'],['t',['Number of installments','عدد الأقساط'],'200'],['t',['Benefit percentage','نسبة الفائدة'],'2.5%'],['t',['Finance institute','جهة التمويل'],t2('Sample Bank','بنك تجريبي')],['d',['Finance start date','تاريخ بدء التمويل']]],[['t',['Annual support (SAR)','الدعم السنوي (ريال)'],'60,000'],['t',['Support months','أشهر الدعم'],'180'],['t',['Monthly support (SAR)','الدعم الشهري (ريال)'],'5,000'],['t',['Support percentage','نسبة الدعم'],'12%']]];
function t2(a,b){ return [a,b]; }
let svcV = {};
const svcF = (k,l) => l.map((f,i)=>{ const id = `${k}-${i}`, v = svcV[id], n = T(f[1]);
 if(f[0]==='n') return `<p class="nel nb">${duo('emergency')}<span>${n}</span></p>`;
 if(f[0]==='p') return para(n,T(f[2]));
 if(f[0]==='c') return `<label class="ckb"><input type="checkbox" data-sv="${id}" ${v?'checked':''}><span>${n}</span></label>`;
 if(f[0]==='r'||f[0]==='m') return `<fieldset class="fld ch"><legend>${n}</legend><div>${f[2].map((o,j)=>`<label><input type="${f[0]==='r'?'radio':'checkbox'}" name="${id}" data-sv="${id}:${j}" ${v===j||svcV[id+':'+j]?'checked':''}><span>${T(o)}</span></label>`).join('')}</div></fieldset>`;
 if(f[0]==='f') return `<button type="button" class="att11" data-a="svcFile:${id}">${duo('document')}<div><b>${v||n}</b><span>${v?t('Tap to remove','اضغط للحذف'):t('PNG or JPEG, up to 200 MB','PNG أو JPEG، بحد أقصى 200 ميجابايت')}</span></div>${v?ic('done'):''}</button>`;
 const val = v??(f[0]==='s'||f[2]==null?'':Array.isArray(f[2])?T(f[2]):f[2]);
 return `<label class="fld"><span>${n}</span>${f[0]==='s'?`<select data-sv="${id}">${f[2].map((o,j)=>`<option value="${j}" ${+v===j?'selected':''}>${T(o)}</option>`).join('')}</select>`:f[0]==='a'?`<textarea data-sv="${id}">${esc(v||'')}</textarea>`:`<input type="${f[0]==='d'?'date':'text'}" data-sv="${id}" value="${esc(val)}">`}</label>`; }).join('');
const svcVal = (id,f) => { const v = svcV[id]; return f[0]==='s'?T(f[2][+v||0]):esc(v||(Array.isArray(f[2])?T(f[2]):f[2])||'–'); };
Object.assign(SHEETS,{
 svc(k,i,j){ const g = SUP11[i], n = k==='gen'&&g ? T((g[2][j]||g)[1]) : T(SVC[k][0]); return [n,`<div class="svc">${svcF(k,SVC[k][1])}</div>`,`<button class="btn line" data-a="close">${t('Cancel','إلغاء')}</button><button class="btn" data-a="svcGo:${k}:${i??''}:${j??''}">${t('Submit','إرسال')}</button>`]; },
 bank11(){ return [t('Manage bank accounts','إدارة الحسابات البنكية'),`<div class="gp rows">${row('j-t-bank',t('IBAN update','تحديث الآيبان'),'','sheet:svc:iban')}${row('j-t-mobile',t('stc pay account','حساب stc pay'),'','sheet:svc:pay')}</div>`]; },
 sup11(i){ const s = SUP11[i]; return [T(s[1]),`<div class="gp rows">${s[2].map((r,j)=>row(r[0],T(r[1]),'','sheet:svc:'+r[2]+':'+i+':'+j)).join('')}</div>`]; },
 home(n){ n = +n; if(!n) return [t('Home loan support','دعم القرض السكني'),`${para(t('Description','الوصف'),t('Support for employees who buy a home through a finance institute, based on the home loan policy.','دعم للموظف الذي يشتري منزلًا عبر جهة تمويل، حسب سياسة القرض السكني.'))}<div class="gp pts"><h3>${t('Points calculator','حاسبة النقاط')}</h3><p>${t('You need 60 points or more.','تحتاج 60 نقطة أو أكثر.')}</p>${[[t('Age','العمر'),'35','10'],[t('Level','المستوى'),'L5','20'],[t('Experience','الخبرة'),t('7 years','7 سنوات'),'10'],[t('Qualification','المؤهل'),t('Bachelor','بكالوريوس'),'15'],[t('Appraisal','التقييم'),'100%','10']].map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b><em>${r[2]}</em></div>`).join('')}<div class="tot"><span>${t('Total points','مجموع النقاط')}</span><b></b><em>65</em></div></div><p class="yes">${ic('done')}${t('You are eligible','أنت مؤهل')}</p>`,`<button class="btn" data-a="sheet:home:1">${t('Apply now','قدّم الآن')}</button>`];
  const st = `<ol class="stp">${HL.map((x,i)=>`<li class="${i+1===n?'on':i+1<n?'ok':''}" ${i+1===n?'aria-current="step"':''}><i>${i+1<n?ic('done'):i+1}</i><span>${T(x)}</span></li>`).join('')}</ol>`;
  return [t('Home loan support','دعم القرض السكني'),st+`<div class="svc">${n<4?svcF('hl'+n,HF[n-1]):HF.map((l,a)=>`<div class="gp rev"><h3>${T(HL[a])}</h3>${l.filter(f=>f[0]!=='a'&&f[0]!=='f').map(f=>`<div><span>${T(f[1])}</span><b>${svcVal(`hl${a+1}-${l.indexOf(f)}`,f)}</b></div>`).join('')}</div>`).join('')}</div>`,`<button class="btn line" data-a="sheet:home:${n-1}">${t('Back','رجوع')}</button><button class="btn" data-a="${n<4?'sheet:home:'+(n+1):'svcGo:home::'}">${n<4?t('Next','التالي'):t('Submit','إرسال')}</button>`]; }
});
/* The bar shrinks to the open tab while scrolling down, and opens again on the way up, at the top, or with a tap */
let navMini = false, navY = 0, navT = 0;
function navSet(m){ m = m&&v11(); if(navMini===m&&$('#nav').classList.contains('mini')===m) return; navMini = m; const n = $('#nav'); n.classList.toggle('mini',m); n.querySelectorAll('.pillnav button').forEach(b=>b.tabIndex = m&&!b.matches('.cur')?-1:0); const c = n.querySelector('.cur'); if(c) c.setAttribute('aria-expanded',!m); }
function navScroll(e){ const y = Math.max(0,e.scrollTop), d = y-navY; navY = y; if(!v11()) return navSet(false); if(y<24){ navT = 0; return navSet(false); } if(e.scrollHeight-e.clientHeight-y<2&&d<=0) return; navT = Math.sign(d)===Math.sign(navT)?navT+d:d; if(navT>14) navSet(true); else if(navT<-26) navSet(false); }
function navState(){ const n = $('#nav'), ai = v11()&&layer==='ai'; n.classList.toggle('v11',v11()); n.classList.toggle('ai',ai); n.classList.toggle('off',!!layer&&!ai);
 n.querySelectorAll('.pillnav button').forEach(b=>{ const c = !ai&&b.dataset.a==='nav:'+S.nav; c?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'); b.classList.toggle('cur',b.dataset.a==='nav:'+(ai?'home':S.nav)); }); $('#screen').classList.toggle('s-v11',v11()); const a = n.querySelector('.aib'); if(a) ai?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'); }
/* ---------- drawing ---------- */
const MORPH = 76;
function chrome(){
 /* The header floats over the page: clear on the hero, purple glass while scrolling, light glass past the hero */
 const top = $('#view').scrollTop, home = S.nav==='home'||isTab(), past = !home || top > (isTab() ? (v11()?$('.hero').offsetHeight-(v26()?(S.nav==='my'?155:110):S.nav==='my'?170:70):S.nav==='my'?335:155) : INSTALLED&&appSat ? $('.hero').offsetHeight-appSat : S.ver!=='23' ? (S.role==='lead'?v26()?232:265:v26()?344:350) : S.role==='lead'?250:318), mid = home && top > 4 && !past;
 const dark = layer ? layer!=='story'&&layer!=='past'&&layer!=='high' : past;
 const stw = $('.stories'); if(stw) stw.parentNode.style.setProperty('--m', calmNow() ? +(top>=MORPH/2) : Math.min(1,Math.max(0,top/MORPH)).toFixed(3));
 const me = $('.me'); if(me) me.style.setProperty('--o', Math.min(1,Math.max(0,(150-top)/70)).toFixed(2)); const vt = $('.vt'); if(vt) vt.style.opacity = Math.min(1,Math.max(0,(36-top)/26)).toFixed(2);
 { const v = $('#view'); v.classList.toggle('low', top > (v.scrollHeight-v.clientHeight)/2); } /* what the bounce shows: header purple at the top, page colour at the bottom */
 $('#head').className = 'head'+(past?' light':mid?' tint':'');
 $('#scrim').className = 'scrim'+(past?' light':mid?' tint':'')+(home?'':' short');
 $('#status').innerHTML = `<span>${statusTime()}</span><svg viewBox="0 0 52 13" aria-hidden="true"><path d="M0 9h3v3H0zM5 7h3v5H5zM10 4h3v8h-3zM15 1h3v11h-3z"/><rect x="26" y="1" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".5"/><rect x="28" y="3" width="17" height="7" rx="2"/><path d="M49.500 4.500v4a2.200 2.200 0 000-4z"/></svg>`;
 $('#status').classList.toggle('dark', !!dark);
 $('#screen').classList.toggle('lightbar', (layer==='story'&&!sv?.prof||!!$('.past')) && !sheet);
 navState();
 $('#screen').classList.toggle('dk', !!S.dark); $('#screen').classList.toggle('nite', theme()==='black'); $('#screen').classList.toggle('rd', S.rad==='round'||S.ver!=='23'); $('#screen').classList.toggle('v24', S.ver!=='23'); $('#screen').classList.toggle('v26', v26()); $('#screen').classList.toggle('v27', v27()); $('#screen').classList.toggle('tabx', v26()&&isTab()); $('#screen').classList.toggle('nohd', false);
}
function draw(keep=true){
 const v = $('#view'), top = v.scrollTop, cx = $('#cards')?.scrollLeft, ex = $('#evs')?.scrollLeft;
 v.className = 'view'+(S.nav==='home'?'':' in');
 v.innerHTML = S.nav==='home'?home():isTab()?(v11()?(S.nav==='my'?myP2():chW2()):S.nav==='my'?myPage():chPage()):soon(S.nav);
 v.scrollTop = keep?top:0; if(keep&&cx&&$('#cards')) $('#cards').scrollLeft = cx;
 const c = $('#cards'); if(c) c.onscroll = syncTab; const ev = $('#evs'); if(ev){ if(keep&&ex) ev.scrollLeft = ex; ev.onscroll = syncEv; syncEv(); }
 $('#head').innerHTML = S.nav==='home' ? headHtml() : isTab() ? headHtml().replace(/<span>[^<]*<\/span>/,`<span>${S.nav==='my'?t('My jusur','جسوري'):t('My channels','قنواتي')}</span>`) : '';
 if($('.pay')) payOn = -1, payPos(S.finTab||0,false), barsInit();
 drawNav(); chrome();
}
/* The row holds tasks, then requests. The card in view decides the active tab and dot. */
let lockTab = 0;
function syncTab(){
 const c = $('#cards'); if(!c) return;
 const end = Math.abs(c.scrollLeft)+c.clientWidth >= c.scrollWidth-4, i = end ? c.children.length-1 : Math.round(Math.abs(c.scrollLeft)/300);
 S.card = i; document.querySelectorAll('#dots i').forEach((d,j)=>d.className = j===i?'on':'');
 if(performance.now() < lockTab) return;
 const el = c.children[Math.min(i,c.children.length-2)]; if(el) setTab(el.dataset.k);
}
function setTab(k){ S.tab = k; document.querySelectorAll('#view .tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.a==='tab:'+k)); }
function toCard(i,k,smooth=true){ const c = $('#cards'); if(!c) return; lockTab = performance.now()+(smooth?700:100); setTab(k); c.scrollTo({left:i*300*(S.lang==='ar'?-1:1),behavior:smooth?glide():'instant'}); }
function toKind(k,smooth){ const c = $('#cards'); if(!c) return; const i = [...c.children].findIndex(e=>e.dataset.k===k); if(i>=0) toCard(i,k,smooth); }
function drawNav(){
 const n = $('#nav'), items = [['home','navHome',t('Home','الرئيسية')],['my','navMe',t('My jusur','جسوري')],['ch','navTeam',t('My channels','قنواتي')]];
 if(n.dataset.l !== S.lang){ n.dataset.l = S.lang; n.innerHTML = `<button class="fab" data-a="menu" aria-label="${t('Quick actions','إجراءات سريعة')}">${ic('menu')}</button><nav class="pillnav lg" aria-label="${t('Main','التنقل')}">${items.map(i=>`<button data-a="nav:${i[0]}" aria-label="${i[2]}">${ic(i[1])}<span>${i[2]}</span></button>`).join('')}</nav><button class="aib lg" data-a="page:ai" aria-label="${t('Musaed AI assistant','مساعد الذكي')}"><img src="img/ai.jpg" alt=""><img class="cut" src="img/ai-cut.png" alt=""></button>`; }
 n.querySelectorAll('.pillnav button').forEach((b,i)=>items[i][0]===S.nav?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
}
function drawSheet(anim=true){
 if(!sheet) return $('#sheet').innerHTML = '', chrome();
 const [n,b,a] = SHEETS[sheet[0]](...sheet.slice(1)), top = $('.sheet-body')?.scrollTop;
 $('#sheet').innerHTML = `<div class="shade" data-a="close"></div><div class="sheet s-${sheet[0]}" role="dialog" aria-modal="true" aria-label="${n.replace(/<[^>]*>/g,'')}" tabindex="-1" ${anim?'':'style="animation:none"'}><header>${n}${x()}</header><div class="sheet-body">${b}</div>${a?`<div class="act">${a}</div>`:'<div style="height:6px"></div>'}</div>`;
 if(!anim&&top) $('.sheet-body').scrollTop = top; if(!anim) $('#sheet .shade').style.animation='none'; else $('.sheet').focus({preventScroll:true}); cardFit(); chrome();
}
function drawDialog(){ const [k,...v] = [].concat(dialog||[]), ask = k==='approve'||k==='reject'; $('#dialog').innerHTML = k?`<div class="shade" ${ask?'data-a="closeDialog"':''}></div><div class="dlg ${ask?'ask2':''}" role="alertdialog" aria-modal="true" ${ask?'aria-labelledby="dlgT"':''} tabindex="-1">${DIALOGS[k](...v)}</div>`:''; $('.dlg')?.focus({preventScroll:true}); }
function openPage(p){ closeSheet(); layer = p; $('#layer').innerHTML = PAGES[p](); chrome(); if(p==='ai'&&v11()){ navMini = false; navSet(true); $('#nav .cur').removeAttribute('aria-expanded'); } if(p==='fin') payPos(S.finTab||0,false); if(p==='me'){ accOpen = 0; profInit(); } if(p==='search') $('#q').focus({preventScroll:true}); }
function redrawLayer(){ if(PAGES[layer]){ const top = $('#layer .page').scrollTop; $('#layer').innerHTML = PAGES[layer](); $('#layer .page').style.animation='none'; $('#layer .page').scrollTop = top; if(layer==='me') profInit(); if(layer==='fin') payPos(S.finTab||0,false); } }
function closeLayer(){ const was = layer; layer = null; sv = null; g = null; $('#layer').innerHTML = ''; if(was==='story') draw(); if(was==='list'&&S.nav==='home') toKind(S.tab,false); chrome(); }
function closeSheet(){ if(!sheet) return; sheet = null; drawSheet(); }
let tt; function toast(m){ const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(()=>e.classList.remove('on'),2600); }

/* Personas that can be opened. The others show dimmed and locked; add 'mgr', 'hr' or 'lead' to open one again */
const OPEN_ROLES = ['emp'];
let tryOpen = false;
function panel(){
 const now = k => k==='att' ? (S.att==='work'&&S.min>=480?'ready2':S.att) : S[k];
 const pills = (key,opts) => `<div class="pills">${opts.map(o=>`<button aria-pressed="${now(key)===o[0]}" data-p="${key}:${o[0]}">${T(o[1])}</button>`).join('')}</div>`;
 const flip = (k,on,n) => `<button class="flip" role="switch" aria-checked="${!!on}" data-p="flip:${k}"><i></i>${n}</button>`;
 $('#panel').innerHTML = `${LOGO}<h1>${t('Homepage','الصفحة الرئيسية')}</h1><p class="lead">${t('Demo controls','التحكم بالنموذج')}</p>${OFFICIAL?'':`<p class="trial"><b>${t('Trial link','رابط تجريبي')}</b>${t('Designs here are not approved yet.','التصاميم هنا لم تُعتمد بعد.')}</p>`}
 <h2>${OFFICIAL?t('Pages','الصفحات'):t('New pages','صفحات جديدة')}</h2><div class="pills">${[['home',t('Home','الرئيسية')],['my',t('My jusur','جسوري')],['ch',t('My channels','قنواتي')]].map(n=>`<button aria-pressed="${S.nav===n[0]}" data-p="tab:${n[0]}">${n[1]}</button>`).join('')}</div>
 <h2>${t('Sprint · Workspace role','السبرنت · دور مساحة العمل')}</h2>${pills('wsr',[['mgr',['Sales employee','موظف مبيعات']],['emp',['Employee','موظف']]])}<h2>${t('Version','النسخة')}</h2>${pills('ver',OFFICIAL?[['27',['Version 27 Dec','نسخة 27 ديسمبر']],['26',['Version 26 Dec','نسخة 26 ديسمبر']],['25',['Version 25 Dec','نسخة 25 ديسمبر']],['24',['Version 24 Dec','نسخة 24 ديسمبر']],['23',['Version 23 Dec','نسخة 23 ديسمبر']]]:[['27',['Version 27 Dec','نسخة 27 ديسمبر']],['26',['Version 26 Dec','نسخة 26 ديسمبر']],['25',['Version 25 Dec V1.1','نسخة 25 ديسمبر V1.1']],['24',['Version 25 Dec V1.0','نسخة 25 ديسمبر V1.0']]])}
 <h2>${t('Theme','المظهر')}</h2><div class="pills">${[['light',t('Light','فاتح')],['purple',t('Dark · Purple','داكن · بنفسجي')],['black',t('Dark · Black','داكن · أسود')]].map(x=>`<button aria-pressed="${theme()===x[0]}" data-p="theme:${x[0]}">${x[1]}</button>`).join('')}</div>
 ${v27()?`<h2>${t('Time of day','وقت اليوم')}</h2>${pills('tod',[['auto',['Riyadh time now','وقت الرياض الآن']],['am',['Morning','الصباح']],['pm',['Noon','الظهر']],['eve',['Sunset','الغروب']]])}`:''}
 ${v27()?`<h2>${t('Journey: life moment','القصة: لحظة الحياة')}</h2>${pills('rlife',[['newborn',['Newborn','مولود جديد']],['marriage',['Marriage','زواج']],['education',['Graduation','تخرج']],['hajj',['Hajj','حج']]])}<h2>${t('Journey: anniversary illustration','القصة: رسمة سنوات الخدمة')}</h2>${pills('rgen',[['m',['Male','موظف']],['f',['Female','موظفة']]])}`:''}
 ${v26()&&!OFFICIAL?`<h2>${t('Welcome screen','شاشة الترحيب')}</h2>${pills('wel',[['6',['Option 6 · Drawn letters','خيار 6 · رسم الحروف']],['4',['Option 4 · Symbol to jusur','خيار 4 · من رمز قنوات']],['5',['Option 5 · Symbol to letters','خيار 5 · من الرمز إلى الحروف']],['1',['Option 1 · Bridge','خيار 1 · الجسر']],['2',['Option 2 · Formal','خيار 2 · رسمي']],['3',['Option 3 · channels to jusur','خيار 3 · من قنوات إلى جسور']]])}`:''}
 <h2>${t('Persona','الدور')}</h2><div class="roles">${[['emp',['Daily Employee','الموظف'],['Attendance, tasks & requests','الحضور والمهام والطلبات']],['mgr',['Team Manager','مدير الفريق'],['Approvals & team status','الاعتمادات وحالة الفريق']],['hr',['HR & Comms Admin','الموارد البشرية والتواصل'],['Announcements & stories','الإعلانات والقصص']],['lead',['Executive / Leadership','القيادة التنفيذية'],['Trips, leave & team','الرحلات والإجازات والفريق']]].map(r=>`<button aria-pressed="${S.role===r[0]}" ${OPEN_ROLES.includes(r[0])?`data-p="role:${r[0]}"`:'disabled'}>${OPEN_ROLES.includes(r[0])?'':'<svg class="lk" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="6.500" rx="1"/><path d="M5.250 7V5a2.750 2.750 0 0 1 5.500 0v2"/></svg>'}<b>${T(r[1])}</b><span>${T(r[2])}</span></button>`).join('')}</div>
 <h2>${t('Attendance','الحضور')}</h2>${pills('att',[['ready',['Not checked in','لم يسجّل الدخول']],['work',['Working','على رأس العمل']],['ready2',['Ready to check out','جاهز للخروج']],['done',['Checked out','سجّل الخروج']],['failed',['Failed','تعذّر التسجيل']],['sync',['Pending sync','بانتظار المزامنة']]])}
 ${S.ver!=='23'?'':`<h2>${t('Time management view','عرض إدارة الوقت')}</h2>${pills('tmv',[['fold',['Option 1 · Fold-out','الخيار 1 · قابل للفتح']],['tiles',['Option 2 · Tiles','الخيار 2 · مربعات']],['row',['Option 3 · Row link','الخيار 3 · رابط أسفل']]])}
 <h2>${t('Corner radius','زوايا العناصر')}</h2>${pills('rad',[['sharp',['Option 1 · Sharp','الخيار 1 · حادة']],['round',['Option 2 · Rounded','الخيار 2 · مدوّرة']]])}`}
 <h2>${t('Worklist','قائمة العمل')}</h2>${pills('wl',[['both',['Tasks & requests','مهام وطلبات']],['tasks',['Tasks only','مهام فقط']],['reqs',['Requests only','طلبات فقط']],['empty',['Empty','فارغة']],['err',['Error','تعذّر التحميل']]])}
 ${S.ver!=='23'?'':`<h2>${t('Upcoming events view','عرض الفعاليات القادمة')}</h2>${pills('evv',[['cards',['Option 1 · Cards','الخيار 1 · بطاقات']],['list',['Option 2 · List','الخيار 2 · قائمة']]])}`}
 <h2>${t('Notifications','الإشعارات')}</h2>${pills('notif',[['none',['Empty','لا يوجد']],['few',['A few','قليلة']],['many',['Many','كثيرة']]])}
 <h2>${t('States','الحالات')}</h2><div class="pills">${flip('load',S.wl==='load',t('Loading','جاري التحميل'))}${flip('noev',S.noev,t('No events','بدون فعاليات'))}${flip('fail',S.failNext,t('Next check-in fails','فشل التسجيل القادم'))}${flip('rtl',S.lang==='ar',S.lang==='ar'?'العربية (RTL)':'<bdi lang="ar">العربية</bdi> (RTL)')}${flip('calm',S.calm,t('Reduced motion','تقليل الحركة'))}</div>
 <div class="btns"><button class="dark" data-p="go:launch"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16.500 9.800a6.500 6.500 0 1 1-1.900-4.400L16.500 7.300M16.500 3.300v4h-4"/></svg>${t('Replay launch','إعادة الافتتاحية')}</button><button data-p="go:benefits">${t('Benefits story','قصة المزايا')}</button><button data-p="go:custom">${t('Customise home','تخصيص الرئيسية')}</button><button data-p="reset:1">${t('Reset demo','إعادة الضبط')}</button></div>
 <details ${tryOpen?'open':''}><summary>${t('Things to try','أشياء تجرّبها')}</summary><ul>${[['hold',['Hold the coral square to check in','اضغط مطولًا على المربع المرجاني لتسجيل الدخول']],['swipe',S.ver!=='23'?['Swipe the worklist','اسحب قائمة العمل']:['Swipe the worklist and watch the tab change','اسحب قائمة العمل ولاحظ تبدّل التبويب']],['cal',['Open the calendar','افتح التقويم']],['time',['See time management','شاهد إدارة الوقت']],['menu',['Send a request from quick actions','أرسل طلبًا من الإجراءات السريعة']]].map(j=>`<li><button data-p="go:${j[0]}">${T(j[1])}</button></li>`).join('')}</ul></details>
 <p class="note">${t('Sample data. Location and backend calls are simulated. Arabic text, other personas and the Failed and Pending sync states still need design review.','بيانات تجريبية، والموقع والاتصال بالأنظمة محاكاة. النصوص العربية والأدوار الأخرى وحالتا تعذّر التسجيل وانتظار المزامنة تحتاج مراجعة تصميم.')}</p>`;
 $('#panel details').ontoggle = e => { tryOpen = e.target.open; };
 $('#panel').dir = $('#screen').dir = S.lang==='ar'?'rtl':'ltr'; document.documentElement.lang = S.lang; $('#panelBtn').textContent = t('Controls','التحكم');
 document.body.classList.toggle('calm', !!S.calm);
}
function setAtt(a){ if(a==='ready2'){ S.att='work'; S.min=486; } else { S.att=a; S.min = {ready:0,work:224,done:501,failed:0,sync:224}[a]; } stampIn(); }
function all(keep){ panel(); draw(keep); if(layer==='story') drawStory(false); else redrawLayer(); if(layer==='menu') openMenu(); if(sheet) drawSheet(false); if(dialog) drawDialog(); rcLang(); }
function openMenu(){ closeSheet(); layer='menu'; $('#layer').innerHTML = `<div class="menu"><ul>${['leave','room','adjust','letter'].map((k,i)=>`<li><button data-a="sheet:form:${k}" style="animation-delay:${(3-i)*40}ms"><b>${T(FORMS[k].n)}</b><i>${tile(FORMS[k].i)}</i></button></li>`).join('')}</ul><button class="fab" data-a="closeLayer" aria-label="${t('Close','إغلاق')}">${ic('close')}</button></div>`; chrome(); }

/* ---------- actions ---------- */
function decide(id, st){
 const c = W().tasks.find(c=>c.id===id), role = S.role; c.st = st; c.dim = true; if(c.ask) c.wait = c.fresh = true; if(c===W().tasks[0]) D.notes[0].un = false;
 closeSheet(); draw(); redrawLayer();
 toast(st==='rej'?t(`${T(c.n)} rejected`,`تم رفض: ${T(c.n)}`):c.ask?t(`${T(c.n)} approved`,`تم اعتماد: ${T(c.n)}`):t(`${T(c.n)} done`,`تم إنجاز: ${T(c.n)}`));
 /* An approved or rejected request stays in place, faded and not clickable, while it is processed. Other tasks finish: they show for a moment, then leave the row */
 if(c.wait) return setTimeout(()=>{ c.fresh = false; },700);
 setTimeout(()=>{ c.gone = true; if(S.role===role && S.nav==='home'){ draw(); syncTab(); } }, 1800);
}
function finishHold(){
 if(S.att==='ready'||S.att==='failed'){ if(S.failNext){ S.failNext=false; setAtt('failed'); panel(); return draw(); } if(!S.located){ dialog='loc'; draw(); return drawDialog(); } checkIn(); }
 else if(S.min<480){ dialog='early'; draw(); drawDialog(); } else checkOut();
}
function checkIn(){ S.att='work'; S.min=0; stampIn(); panel(); draw(); $('#bar').classList.add('pop'); toast(t('Checked in at ','تم تسجيل الدخول ')+hmd(inAt())); }
function checkOut(){ S.att='done'; panel(); draw(); $('#bar').classList.add('pop'); toast(t('Checked out. See you tomorrow!','تم تسجيل الخروج. نراك غدًا!')); }
function reply(q){
 const l = q.toLowerCase(), r = (en,ar)=>{ D.chat.push(['me',q],['ai',t(en,ar)]); };
 if(/leave|إجاز/.test(l)) r('You have 13 leave days left out of 25. Three are booked for 3–5 January.','لديك 13 يوم إجازة من أصل 25، منها 3 أيام محجوزة 3–5 يناير.');
 else if(/check me|سجّل|سجل/.test(l)) r('For your security, check-in needs your finger. Hold the coral square on Home.','لأمانك يحتاج تسجيل الدخول إلى إصبعك. اضغط مطولًا على المربع في الرئيسية.');
 else if(/certif|letter|شهادة|خطاب/.test(l)){ addReq(['Salary Certificate','شهادة راتب']); r('Done. I submitted a salary certificate request for you. Find it under Requests.','تم. أرسلت طلب شهادة راتب، وتجده في الطلبات.'); draw(); }
 else if(/room|قاعة/.test(l)) r('Room 4B is free today at 13:00 and 15:00. Use Quick actions to book it.','قاعة 4B متاحة اليوم 13:00 و15:00. احجزها من الإجراءات السريعة.');
 else r('This demo only answers questions about leave, check-in, letters and rooms.','هذا النموذج يجيب فقط عن الإجازات وتسجيل الدخول والخطابات والقاعات.');
 redrawLayer(); const p = $('#layer .page'); p.scrollTop = p.scrollHeight;
}
function addReq(n){ const id = 'AM - '+D.seq++; W().reqs.unshift({id,n,d:['8 Dec 2026','8 ديسمبر 2026'],by:['Faisal Al-Qahtani','فيصل القحطاني']}); if(S.wl!=='both'&&S.wl!=='reqs') S.wl='both'; S.tab='reqs'; return id; }
const NOT = {bank:['Bank accounts','الحسابات البنكية'],photo:['Changing the photo','تغيير الصورة'],resign:['Resignation','الاستقالة'],ideas:['My suggestions','اقتراحاتي'],inquiry:['Inquiry','الاستفسار'],maak:['The Maak request form','نموذج طلب معك'],contact:['Team contact','التواصل مع الفريق'],tperf:['Team performance','أداء الفريق'],edit:['Editing the profile','تعديل الملف'],request:['This request form','نموذج هذا الطلب']};
const DEMO = {open:['Opening the file (demo)','فتح الملف (تجريبي)'],load:['Downloading the file (demo)','تنزيل الملف (تجريبي)'],copy:['Copied (demo)','تم النسخ (تجريبي)'],share:['Sharing the contact (demo)','مشاركة جهة الاتصال (تجريبي)'],wallet:['Adding to Wallet (demo)','الإضافة إلى المحفظة (تجريبي)']};
const A = {
 spFt(i){ S.spFt = +i; const b = document.getElementById('spfin'); if(!b) return draw(false); b.style.setProperty('--i', i); b.querySelectorAll('.sft button').forEach((x,k)=>x.setAttribute('aria-selected', k===+i)); b.querySelector('.sfc').innerHTML = spFinBody(); },
 spEye(){ S.finHide = !S.finHide; const b = document.getElementById('spfin'); if(b) b.querySelector('.sfc').innerHTML = spFinBody(); const e = hit; if(e) e.setAttribute('aria-pressed', !S.finHide); },
 spYr(d){ spYr = Math.max(2024, Math.min(2026, spYr + (+d))); const c = document.getElementById('perfc'); if(c) c.innerHTML = spPerf(); },
 spgo(code){ const x = SPN[code], id = addReq(x?x[0]:['Request','طلب']); svcV = {}; closeSheet(); toast(t(`Request ${id} submitted`,`تم إرسال الطلب ${id}`)); },
 later(k){ toast(t(`${NOT[k][0]}: not designed yet`,`${NOT[k][1]}: لم يُصمم بعد`)); }, demo(k){ toast(T(DEMO[k])); },
 cardTo(i){ cardTo(+i); }, mo11(d){ S.finM = Math.min(PN-1,Math.max(0,S.finM+ +d)); $('#payM').textContent = payName(); $('#payF').innerHTML = figs(); document.querySelectorAll('.mo button').forEach((b,i)=>b.disabled = i?S.finM>=PN-1:S.finM<=0); }, svcFile(id){ svcV[id] = svcV[id]?'':'photo-1.jpg'; drawSheet(false); }, svcGo(k,i,j){ const g = SUP11[i], id = addReq(k==='home'?['Home loan support','دعم القرض السكني']:k==='gen'&&g?(g[2][j]||g)[1]:SVC[k][0]); svcV = {}; closeSheet(); toast(t(`Request ${id} submitted`,`تم إرسال الطلب ${id}`)); }, payYear(d){ barsTo(Math.round(barX)+12*d); }, paySel(){ barsTo(S.finM-3); }, payMonth(i){ S.finM = +i; document.querySelectorAll('.pbars button').forEach((b,j)=>b.setAttribute('aria-pressed',j===S.finM)); $('#payM').textContent = payName(); $('#payF').innerHTML = figs(); },
 eye(k){ const f = k==='fin'; if(f) S.finHide = !S.finHide; else S.perfHide = !S.perfHide; const b = hit; if(f){ $('#finc').innerHTML = v11()?finCard11():finCard(); payPos(S.finTab||0,false); barsInit(); } else $('#perfc').innerHTML = (S.nav==='my'&&typeof spPerf==='function')?spPerf():v11()?perf11():perf(); b.outerHTML = eyeBtn(k,f?S.finHide:S.perfHide); $(`[data-a="eye:${k}"]`).focus({preventScroll:true}); },
 payTab(i){ payGo(+i); }, payOpen(){ openPage('fin'); }, fin(i){ S.finTab = +i; openPage('fin'); }, acc(i){ profGo(+i); }, mate(i){ mate = +i; openPage('mate'); },
 docF(i){ docF = +i; stripSet($('[data-tabs=docs]'),docF,!calmNow()); $('#dr').innerHTML = docRows($('#dq').value.trim().toLowerCase()); },
 bookmark(i){ bm[i] = !bm[i]; hit.classList.toggle('on',bm[i]); hit.setAttribute('aria-pressed',!!bm[i]); toast(bm[i]?t('Saved','تم الحفظ'):t('Removed from saved','أُزيل من المحفوظات')); },
 touch(i){ touchTo = +i; drawSheet(false); }, touchGo(){ closeSheet(); toast(t('Message request sent (demo)','تم إرسال الطلب (تجريبي)')); }, askCard(){ const id = addReq(['Business card request','طلب بطاقة عمل']); closeSheet(); toast(t(`Request ${id} submitted`,`تم إرسال الطلب ${id}`)); },
 ackSend(){ if(sheet?.[0]==='policy'&&+sheet[1]===3){ S.pol3 = true; if(v11()&&S.nav==='my') setTimeout(()=>draw(),0); } closeSheet(); toast(t('Policy acknowledged (demo)','تم الإقرار بالسياسة (تجريبي)')); },
 close: closeSheet, closeLayer, closeDialog(){ dialog=null; drawDialog(); if(askFrom?.isConnected) askFrom.focus({preventScroll:true}); askFrom=null; },
 calYear(){ Object.assign(S,{calView:'year',calM:EV24.at(-5).m,day:EV24.at(-5).d}); openPage('cal'); }, highlights(){ chTab=1; chI=0; openPage('high'); }, nav(n){ if(v11()){ if(navMini&&n===S.nav&&layer!=='ai') return navSet(false); if(layer) closeLayer(); navSet(false); navY = navT = 0; } chTab=chI=0; S.nav=n; draw(false); panel(); }, menu: openMenu, page: openPage, ask(i){ reply(T(QS[i])); },
 sheet(...a){ chips={}; if(layer==='menu') closeLayer(); if(a[0]==='notes') filt='all'; if(a[0]==='custom') draft={team:S.team,studio:S.studio,events:S.events}; const same = sheet&&sheet[0]===a[0]; sheet=a; drawSheet(!same); },
 story(i,k=0){ openStory(+i,+k,hit); }, recap(){ openRecap(); }, step(d){ stepStory(+d); }, svClose(){ closeStory(); }, cta(){ storyCta(); },
 like(){ const m = S.react[sv.i]; m==null ? pick(0) : (delete S.react[sv.i], drawBar()); }, react(j){ pick(+j); },
 reach(k){ toast(k==='call'?t('Calling Danial Khan (demo)','جارٍ الاتصال بدانيال خان (تجريبي)'):t('Opening a chat with Danial Khan (demo)','فتح محادثة مع دانيال خان (تجريبي)')); },
 tmFold(){ S.tmo=!S.tmo; S.tmHint=false; const e=$('.tm2'); e.classList.remove('hint'); e.classList.toggle('open',S.tmo); e.querySelector('.tm2-i').setAttribute('aria-expanded',S.tmo); e.querySelector('.tm2-c').inert=S.tmo; e.querySelector('.tm2-o').inert=!S.tmo; },
 save(){ const k = sv.i+'-'+sv.k; S.saved[k] = !S.saved[k]; drawBar(); toast(S.saved[k]?t('Saved','تم الحفظ'):t('Removed from saved','أُزيلت من المحفوظات')); },
 code(i){ if(S.codes[i]){ try{ navigator.clipboard.writeText(OFFERS[i].c).catch(()=>{}); }catch(e){} return toast(t('Code copied','تم نسخ الرمز')); } S.codes[i]=1; drawSheet(false); $('.sheet-body').scrollTop = 999; },
 prof(){ sv.prof = true; chTab = 0; chI = v26()?sv.i:0; $('#layer').insertAdjacentHTML('beforeend',channels(true)); chrome(); }, profClose(){ sv.prof = false; const p = $('#layer .chp'); leave(p,'translateY(100%)'); chrome(); },
 chTab(i){ chTab = +i; reChan(); }, follow(){ if(v26()&&chI) (S.mutes ||= {})[chI] = !chMuted(); else S.muted = !S.muted; reChan(); toast(chMuted()?t('Channel alerts off','أُوقفت تنبيهات القناة'):t('Channel alerts on','فُعّلت تنبيهات القناة')); },
 past(i){ openPast(+i,hit); }, pastClose(){ closePast(); },
 tab(k){ if(layer==='list'){ S.tab=k; redrawLayer(); draw(); toKind(k,false); } else toKind(k); },
 item(k,id){ if(!layer){ const i = [...$('#cards').children].findIndex(c=>c.dataset.a===`item:${k}:${id}`); if(i>=0) toCard(i,k); } sheet=['item',k,id]; drawSheet(); }, approve(id){ if(!W().tasks.find(c=>c.id===id).ask) return decide(id,'done'); askFrom=hit; dialog=['approve',id]; drawDialog(); }, reject(id){ askFrom=hit; dialog=['reject',id]; drawDialog(); }, approveGo(id){ dialog=null; drawDialog(); decide(id,'done'); }, rejectGo(id){ dialog=null; drawDialog(); decide(id,'rej'); },
 cal(){ Object.assign(S,{calView:'day',calM:TODAY.m,day:TODAY.d}); openPage('cal'); }, calView(v){ S.calView=v; reCal(); }, day(m,d){ S.calM=+m; S.day=+d; reCal(); },
 calMonth(m){ S.calView='month'; toMonth(+m); reCal(); }, calToday(){ Object.assign(S,{calM:TODAY.m,day:TODAY.d}); reCal(); },
 calMove(d){ d=+d; if(S.calView==='day'){ const x = new Date(2026,S.calM,S.day+7*d), m = (x.getFullYear()-2026)*12+x.getMonth(); if(m<0||m>23) return; S.calM=m; S.day=x.getDate(); } else toMonth(Math.max(0,Math.min(23,S.calM+(S.calView==='year'?12:1)*d))); reCal(d); },
 event(i){ sheet=['event',+i]; drawSheet(); },
 viewCal(i){ const e=EVENTS[i]; closeSheet(); if(layer&&layer!=='cal') closeLayer(); Object.assign(S,{nav:'home',calView:'day',calM:e.m,day:e.d}); if(layer==='cal') return reCal(); draw(); openPage('cal'); },
 filt(f){ filt=f; drawSheet(false); }, readAll(){ D.notes.forEach(n=>n.un=false); if(S.notif==='many'){ S.notif='few'; panel(); } drawSheet(false); draw(); },
 note(i){ const n=D.notes[i]; n.un=false; draw(); if(n.k==='news'){ closeSheet(); openStory(0); } else if(n.k==='task'){ const c=W().tasks[0]; if(c.st) A.close(); else { sheet=['item','tasks',c.id]; drawSheet(); } } else A.myreqs(); },
 myreqs(){ closeSheet(); S.tab='reqs'; if(S.wl!=='reqs') S.wl='both'; panel(); draw(); openPage('list'); S.tab='reqs'; redrawLayer(); },
 lang(l){ S.lang=l; all(true); }, cuFlip(k){ draft[k]=!draft[k]; drawSheet(false); }, cuReset(){ draft={team:true,studio:true,events:true}; drawSheet(false); },
 cuSave(){ Object.assign(S,draft); closeSheet(); draw(); toast(t('Home updated','تم تحديث الرئيسية')); },
 pref(k){ S[k]=!S[k]; panel(); drawSheet(false); $(`[data-a="pref:${k}"]`).focus({preventScroll:true}); if(k==='located'&&!S.located) toast(t('Location must be on to check in and out.','يجب تفعيل الموقع لتسجيل الدخول والخروج.')); },
 theme(k){ S.dark = k!=='light'; if(S.dark) S.shade = k; panel(); chrome(); if(sheet) drawSheet(false); $('#sheet [aria-checked=true][data-a^="theme"]')?.focus({preventScroll:true}); }, dark(){ A.theme(S.dark?'light':S.shade); },
 logout(){ clearTimeout(outT); if(sheet[1]==='out'){ closeSheet(); return toast(t('Signed out (demo)','تم تسجيل الخروج (تجريبي)')); } sheet=['profile','out']; drawSheet(false); outT=setTimeout(()=>{ if(sheet&&sheet[0]==='profile'){ sheet=['profile']; drawSheet(false); } },4000); },
 chip(i,j){ chips[i]=+j; document.querySelectorAll(`[data-a^="chip:${i}:"]`).forEach((b,k)=>b.setAttribute('aria-pressed',k==j)); },
 submit(k){ const n = k==='letter'||k==='leave'?FORMS[k].f[0][2][chips[0]||0]:FORMS[k].n, id = addReq(n); closeSheet(); if(layer) closeLayer(); S.nav='home'; panel(); draw(); toKind('reqs',false); $('#cards').scrollIntoView({block:'center',behavior:glide()}); toast(t(`Request ${id} submitted`,`تم إرسال الطلب ${id}`)); },
 publish(k){ const v=$('#ct').value.trim(); D.cont.unshift({img:'academy',n:v,d:[COMMS[k].n[0]+' · now',COMMS[k].n[1]+' · الآن'],p:['Live','منشور'],c:'h'}); closeSheet(); draw(); toast(t('Published','تم النشر')); },
 retryWl(){ S.wl='load'; panel(); draw(); setTimeout(()=>{ if(S.wl==='load'){ S.wl='both'; panel(); draw(); } },1300); },
 retryAtt(){ S.located=true; checkIn(); }, loc(ok){ dialog=null; drawDialog(); if(+ok){ S.located=true; checkIn(); } else toast(t('Check-in needs your location. Nothing was recorded.','يحتاج تسجيل الدخول إلى موقعك. لم يُسجَّل شيء.')); },
 out(){ dialog=null; drawDialog(); checkOut(); }
};
/* Land on a day that has something: today, then the first event, then the 1st */
const toMonth = m => { S.calM = m; S.day = m===TODAY.m ? TODAY.d : evOn(m)[0]?.d||1; };
function reCal(d=0){ redrawLayer(); if(d) $('#layer .cal').style.setProperty('--from',(d>0)===(S.lang==='en')?'24px':'-24px'); $('#layer .cal').classList.add('swap'); }
const P = {
 wsr:v=>{ S.wsr=v; S.nav='ch'; panel(); draw(false); },
 ver:v=>{ if(OFFICIAL&&+v<25){ location.href = `v24/index.html?v=${v}&lang=${S.lang}`; return; } S.ver=v; loadEvents(); Object.assign(S,{nav:'home',card:0,tab:'tasks',calView:'day',calM:TODAY.m,day:TODAY.d}); clear(); all(false); },
 tod:v=>{ S.tod=v; stampIn(); S.nav='home'; clear(); all(false); }, rlife:v=>{ S.rlife=v; D.recap={}; S.nav='home'; clear(); all(false); }, rgen:v=>{ S.rgen=v; D.recap={}; S.nav='home'; clear(); all(false); },
 wel:v=>{ S.wel=v; clear(); S.nav='home'; panel(); appSave(); launch(); }, lang:v=>A.lang(v), role:v=>{ S.role=v; S.tab='tasks'; S.card=0; S.nav='home'; clear(); all(false); }, att:v=>{ setAtt(v); S.nav='home'; if(S.role==='lead') S.role='emp'; clear(); all(false); },
 wl:v=>{ S.wl=v; S.card=0; S.tab='tasks'; S.nav='home'; clear(); all(); toCard(0,kinds()[0]||'tasks',false); $('.secs .st')?.closest('section').scrollIntoView({block:'center',behavior:glide()}); }, evv:v=>{ S.evv=v; S.nav='home'; S.events=true; S.noev=false; clear(); all(); $('.evsec')?.scrollIntoView({block:'center',behavior:glide()}); }, rad:v=>{ S.rad=v; panel(); chrome(); }, tmv:v=>{ S.tmv=v; S.tmo=false; S.tmHint=true; S.nav='home'; if(S.role==='lead') S.role='emp'; clear(); all(); $('#view').scrollTop=0; }, notif:v=>{ S.notif=v; if(v!=='none') D.notes.forEach(n=>n.un=true); all(); },
 theme:v=>A.theme(v),
 flip:k=>{
  if(k==='rtl') return A.lang(S.lang==='ar'?'en':'ar');
  if(k==='load') return P.wl(S.wl==='load'?'both':'load');
  if(k==='noev'){ S.noev=!S.noev; S.nav='home'; clear(); all(); if(S.noev) $('.none')?.closest('section').scrollIntoView({block:'center',behavior:glide()}); return; }
  if(k==='fail'){ S.failNext=!S.failNext; if(S.failNext&&S.att!=='ready') return P.att('ready'); }
  if(k==='calm') S.calm=!S.calm;
  if(k==='dark') return A.dark();
  panel();
 },
 go:v=>{ clear(); S.nav='home'; if(v==='launch') return launch(); if(v==='benefits') return openStory(1); if(v==='custom'){ draw(); return A.sheet('custom'); }
  if(v==='hold'){ P.att('ready'); return toast(t('Press and hold the coral square','اضغط مطولًا على المربع المرجاني')); }
  if(v==='swipe'){ if(S.wl!=='both'){ S.wl='both'; panel(); } draw(); $('.secs .st')?.closest('section').scrollIntoView({block:'center',behavior:glide()}); setTimeout(()=>toKind('reqs'),600); return; }
  if(v==='story') openStory(0); else if(v==='time') openPage('time'); else if(v==='menu'){ draw(); openMenu(); } else { S.events=true; if(S.noev){ S.noev=false; panel(); } draw(); A.cal(); } },
 tab:v=>{ clear(); if(S.ver==='23') P.ver('27'); S.nav=v; panel(); draw(false); },
 reset:()=>{ const l=S.lang, v=S.ver; clear(); boot({S:{ver:v}}); S.lang=l; all(false); toast(t('Demo reset','تمت إعادة الضبط')); }
};
const glide = () => S.calm || matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth';
/* Opening moment: the logo on purple, then the home sections rise in turn */
let lt = 0, wf = 0, wrun = 0;
/* Version 26: the bridge welcome in welcome.js. A tap skips to Home */
function welcome(){
 draw(false); const e = $('#launch'), sc = $('#screen'), W = sc.clientWidth, H = sc.clientHeight, k = Math.min(3,(devicePixelRatio||1)*Math.max(1,scale)), WL = {2:WELCOME2,3:WELCOME3,4:WELCOME4,5:WELCOME5,6:WELCOME6}[S.wel]||WELCOME, {T:Q} = WL; clearTimeout(lt); cancelAnimationFrame(wf); sc.classList.remove('enter','land');
 e.className = 'launch on wc'; e.innerHTML = `<canvas width="${Math.round(W*k)}" height="${Math.round(H*k)}"></canvas>`; const c = e.firstChild.getContext('2d'); c.scale(k,k);
 const o = {rtl:S.lang==='ar',hi:t('Welcome back, Faisal','مرحبًا بعودتك، فيصل'),to:null}; let t0 = 0, home = false; const run = ++wrun;
 const enter = () => { home = true; const b = $('#bar .hi'), r = b&&(S.att==='ready'||S.att==='failed')&&b.getBoundingClientRect(), a = sc.getBoundingClientRect(); if(r) o.to = {x:(r.left-a.left)/scale,y:(r.top-a.top)/scale,s:r.width/scale,r:8}; sc.classList.add('enter'); if(r) sc.classList.add('land'); };
 const end = () => { cancelAnimationFrame(wf); e.onpointerdown = null; e.className = 'launch'; e.textContent = ''; sc.classList.remove('land'); lt = setTimeout(()=>sc.classList.remove('enter'),700); };
 const tick = n => { t0 ||= n; const x = (n-t0)/1000; if(x>=Q.go&&!home) enter(); if(x>=Q.end) return end(); WL.draw(c,W,H,x,o); wf = requestAnimationFrame(tick); };
 e.onpointerdown = () => { if(!home&&t0) t0 = performance.now()-Q.go*1000; };
 WL.draw(c,W,H,0,o); Promise.resolve(document.fonts?.load('400 24px "STC Forward"')).catch(()=>{}).then(()=>{ if(run===wrun&&e.classList.contains('wc')) wf = requestAnimationFrame(tick); });
}
function launch(){
 if(v26()&&!calmNow()) return welcome();
 draw(false); const e = $('#launch'); clearTimeout(lt); e.innerHTML = LOGO+(calmNow()?`<p class="wel"><span>${t('Welcome back','مرحبًا بعودتك')}</span></p>`:'<p class="wel"><span class="w1" lang="ar" dir="rtl">مرحبًا بعودتك</span><span class="w2" lang="en" dir="ltr">Welcome back</span></p>'); e.className = 'launch'; $('#screen').classList.remove('enter'); void e.offsetWidth; e.classList.add('on');
 lt = setTimeout(()=>{ e.classList.add('out'); $('#screen').classList.add('enter'); lt = setTimeout(()=>{ e.className='launch'; $('#screen').classList.remove('enter'); },1100); }, calmNow()?900:2350);
}
function clear(){ rcEnd(); clearTimeout(burstT); burstT=0; $('#burst').textContent=''; dialog=null; drawDialog(); if(sheet) closeSheet(); if(layer) closeLayer(); }

/* ---------- events ---------- */
let dragged = false, hit = null, askFrom = null;
document.addEventListener('click', e => {
 if(dragged){ dragged=false; e.preventDefault(); return; }
 const b = e.target.closest('[data-a],[data-p]'); if(!b) return;
 hit = b; const [k,...a] = (b.dataset.a||b.dataset.p).split(':'); (b.dataset.a?A:P)[k](...a); if(b.dataset.p) $('#panel').classList.remove('open');
});
document.addEventListener('keydown', e => {
 if(e.key==='Escape'){ if(dialog) A.closeDialog(); else if(sheet) closeSheet(); else if($('.past')) closePast(); else if(sv&&sv.prof) A.profClose(); else if(sv) closeStory(); else if(layer) closeLayer(); else $('#panel').classList.remove('open'); }
 if(layer==='story'&&!sheet&&!sv.prof&&!$('.past')&&/^Arrow(Left|Right)$/.test(e.key)) stepStory((e.key==='ArrowRight')===(S.lang==='en')?1:-1);
 if((e.key==='Enter'||e.key===' ')&&e.target.matches('.card[role=button]')){ e.preventDefault(); e.target.click(); }
 if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-hold]')){ e.preventDefault(); if(!e.repeat) startHold(e.target); }
});
document.addEventListener('pointerdown',stripDown); document.addEventListener('pointermove',stripMove); for(const n of ['pointerup','pointercancel']) document.addEventListener(n,stripUp);
document.addEventListener('pointerdown',cardDown); document.addEventListener('pointermove',cardMove); for(const n of ['pointerup','pointercancel']) document.addEventListener(n,cardUp);
document.addEventListener('pointerdown',payDown); document.addEventListener('pointermove',payMove); document.addEventListener('pointerup',payUp); document.addEventListener('pointercancel',payUp);
document.addEventListener('keydown', e => { if(!e.target.closest?.('.ptabs')) return; const k = {ArrowRight:1,ArrowLeft:-1}[e.key]; if(k&&!e.target.closest('.pay')){ e.preventDefault(); const l = [...e.target.closest('.ptabs').querySelectorAll('button')], to = l[l.indexOf(e.target.closest('button'))+k*(S.lang==='ar'?-1:1)]; if(to){ const a = to.dataset.a; to.click(); document.querySelector(`.ptabs [data-a="${a}"]`)?.focus({preventScroll:true}); } return; }
 if(k){ e.preventDefault(); payGo((S.finTab||0)+k*(S.lang==='ar'?-1:1),true); } });
document.addEventListener('input', e => { const q = e.target.value?.trim().toLowerCase(); if(e.target.id==='dq') $('#dr').innerHTML = docRows(q); else if(e.target.id==='aq') $('#ar').innerHTML = appRows(q); else if(e.target.dataset.ack!=null){ ack[e.target.dataset.ack] = e.target.checked; $('#ackGo').disabled = !e.target.checked; } });
document.addEventListener('keyup', e => { if(e.target.matches?.('[data-hold]')) stopHold(); });
let ht = 0, hb = null, burstT = 0;
const calmNow = () => S.calm || matchMedia('(prefers-reduced-motion:reduce)').matches;
function startHold(b){
 if(burstT) return; stopHold(); hb=b; b.classList.add('hold');
 ht=setTimeout(()=>{ hb=null; ht=0; navigator.vibrate?.(30);
  /* A completed hold, in or out, scatters squares (coral in, green out), then the next step opens */
  const willFail = (S.att==='ready'||S.att==='failed') && S.failNext;
  if(willFail || calmNow()) return finishHold();
  b.classList.add('full'); scatter(b, S.att==='work'||S.att==='sync'); burstT = setTimeout(()=>{ burstT=0; finishHold(); },720);
 },1150);
}
/* Fine lines and small squares leave the end of the bar, fan out, and fall */
function scatter(bar, out){
 const tones = out ? ['#00c48c','#00c48c','#00c48c','#3fdcae','#a3efd6'] : ['#ff375e','#ff375e','#ff375e','#ff6b87','#ffa3b4'];
 const scr = $('#screen').getBoundingClientRect(), r = bar.getBoundingClientRect(), rtl = S.lang==='ar', dir = rtl?1:-1;
 const x0 = ((rtl?r.left:r.right)-scr.left)/scale, y0 = (r.top-scr.top)/scale, h = r.height/scale, box = $('#burst'), rnd = (a,b) => a+Math.random()*(b-a);
 for(let i=0;i<54;i++){
  const e = document.createElement('i'), line = i%2, w = line ? 2 : [2,3,4,5][(i>>1)%4], l = line ? [7,10,13,16][(i>>1)%4] : w, back = i%4 ? rnd(10,250) : rnd(-14,30), up = rnd(30,170), fall = rnd(90,300), spin = rnd(-1,1)*220;
  e.style.cssText = `left:${x0+dir*rnd(0,14)-w/2}px;top:${y0+rnd(0,h)-l/2}px;width:${w}px;height:${l}px;background:${tones[i%5]}`;
  box.append(e);
  e.animate([
   {transform:'translate(0,0) rotate(0) scale(.4)',opacity:1,easing:'cubic-bezier(.1,.7,.4,1)'},
   {transform:`translate(${dir*back*.7}px,${-up}px) rotate(${spin*.5}deg) scale(1)`,opacity:1,offset:.38,easing:'cubic-bezier(.5,0,.9,.6)'},
   {transform:`translate(${dir*back}px,${fall-up}px) rotate(${spin}deg) scale(.7)`,opacity:0}
  ],{duration:rnd(900,1500),delay:rnd(0,90),fill:'both'}).onfinish = () => e.remove();
 }
}
function stopHold(){ clearTimeout(ht); if(hb){ hb.classList.remove('hold'); hb=null; } }
let dr = null, pull = null;
document.addEventListener('pointerdown', e => {
 dragged=false; const b = e.target.closest('[data-hold]'); if(b&&e.button===0) startHold(b);
 storyDown(e); const hd = e.target.closest('.sheet header'); if(hd&&!e.target.closest('button')) pull={y:e.clientY,e:hd.parentNode,d:0};
 const r = e.target.closest('.row-scroll'); if(r&&e.pointerType==='mouse') dr={r,x:e.clientX,l:r.scrollLeft};
});
document.addEventListener('pointermove', e => { storyMove(e); if(pull){ pull.d=Math.max(0,(e.clientY-pull.y)/scale); pull.e.style.transform=`translateY(${pull.d}px)`; } if(!dr) return; const d=(e.clientX-dr.x)/scale; if(Math.abs(d)>5){ dragged=true; dr.r.classList.add('drag'); dr.r.scrollLeft=dr.l-d; } });
for(const n of ['pointerup','pointercancel']) document.addEventListener(n, e => { stopHold(); storyUp(e); if(pull){ const u=pull; pull=null; if(u.d>80) closeSheet(); else u.e.style.transform=''; } if(dr){ dr.r.classList.remove('drag'); dr=null; setTimeout(()=>dragged=false,0); } });
document.addEventListener('contextmenu', e => { if(e.target.closest('[data-hold],.svw')) e.preventDefault(); });
document.addEventListener('dragstart', e => e.preventDefault());
document.addEventListener('input', e => {
 if(e.target.id==='q') $('#results').innerHTML = results(e.target.value);
 if(e.target.id==='cq') $('#cGo').disabled = !e.target.value.trim();
 if(e.target.id==='why') $('#rejGo').disabled = !e.target.value.trim();
 if(e.target.id==='ct') $('#pubGo').disabled = !e.target.value.trim();
});
document.addEventListener('submit', e => { e.preventDefault();
 if(e.target.id==='ask'){ const v=$('#askq').value.trim(); if(v) reply(v); }
 if(e.target.id==='cform'){ const v=$('#cq').value.trim(); if(v){ D.comments[sheet[1]].push(['FH',['Faisal Al-Harbi','فيصل الحربي'],v,['now','الآن']]); drawSheet(false); $('.sheet-body').scrollTop=9999; $('#cq').focus({preventScroll:true}); if(sv) drawBar(); } }
});
$('#panelBtn').onclick = () => $('#panel').classList.toggle('open');

let scale = 1;
/* Opened from the Home Screen (or with ?app): no drawn status bar, the opening plays, and language and theme stay as they were left.
   Hold the profile photo to open the demo controls */
const INSTALLED = navigator.standalone===true || matchMedia('(display-mode: standalone)').matches || new URLSearchParams(location.search).has('app');
const KEEP = ['lang','dark','shade','rad'], appRead = () => { try{ const o = JSON.parse(localStorage.getItem('jusurApp'))||{}; delete o.role; delete o.wel; return o; }catch(e){ return {}; } }, appSave = () => { try{ localStorage.setItem('jusurApp',JSON.stringify(Object.fromEntries(KEEP.map(k=>[k,S[k]])))); }catch(e){} };
if(INSTALLED){
 document.documentElement.classList.add('app');
 let ht = 0, hx = 0, hy = 0; const off = () => clearTimeout(ht);
 document.addEventListener('pointerdown', e => { off(); dragged = false; if(!e.target.closest('.greet')) return; hx = e.clientX; hy = e.clientY; ht = setTimeout(()=>{ dragged = true; navigator.vibrate?.(10); panel(); $('#panel').classList.add('open'); setTimeout(()=>{ dragged = false; },900); },650); });
 document.addEventListener('pointermove', e => { if(Math.hypot(e.clientX-hx,e.clientY-hy)>10) off(); }); ['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,off));
 document.addEventListener('contextmenu', e => e.preventDefault());
 document.addEventListener('visibilitychange', () => { if(document.hidden) appSave(); else { setTimeout(fit,50); if(v27()) greetNow(); } }); addEventListener('pagehide',appSave); document.addEventListener('click',()=>setTimeout(appSave,0));
 document.addEventListener('focusout', () => setTimeout(()=>scrollTo(0,0),60)); [100,400,1200].forEach(n=>setTimeout(()=>fit(),n));
}
/* iOS can report a height that leaves out the status bar at the first moment */
function appInset(){ const p = document.createElement('i'); p.style.cssText = 'position:fixed;visibility:hidden;height:env(safe-area-inset-top)'; document.body.append(p); const n = p.offsetHeight; p.remove(); return n; }
function appHeight(){ const p = document.createElement('i'); p.style.cssText = 'position:absolute;visibility:hidden;height:100vh'; document.body.append(p); const vh = p.offsetHeight; p.remove(); const gap = screen.height-innerHeight; return Math.max(innerHeight, innerWidth<innerHeight&&gap>0&&gap<=appInset()+2?screen.height:0, vh); }
let appSat = 0;
function fit(){
 const mob = innerWidth<=900, d = $('#device'), w = $('#wrap');
 if(mob){ scale = Math.min(innerWidth/430, 1.3); const full = INSTALLED?appHeight():innerHeight, h = full/scale; if(INSTALLED) document.documentElement.style.setProperty('--full',full+'px'); d.style.setProperty('--vh',h+'px'); w.style.cssText = `width:${430*scale}px;height:${full}px;margin:0 auto`; if(INSTALLED){ const n = appInset()/scale; appSat = n; d.style.setProperty('--sat',n+'px'); d.style.setProperty('--nx',Math.max(0,n-52)+'px'); } }
 else { scale = Math.min(1,(innerHeight-40)/956,(innerWidth-520)/454); w.style.cssText = `width:${454*scale}px;height:${956*scale}px`; }
 d.style.transform = `scale(${scale})`;
}
addEventListener('resize', fit);
$('#view').addEventListener('scroll', () => { chrome(); if(!layer) navScroll($('#view')); }, {passive:true});
$('#nav').addEventListener('focusin', e => { if(navMini&&layer!=='ai'&&e.target.matches(':focus-visible')) navSet(false); });
document.addEventListener('input', e => { const k = e.target.dataset?.sv; if(!k) return; if(e.target.type==='radio') svcV[k.split(':')[0]] = +k.split(':')[1]; else svcV[k] = e.target.type==='checkbox'?e.target.checked:e.target.value; });
/* Stories turn from tall cards into circles over the first 76 px of scrolling. If the finger stops halfway, finish the nearer shape */
let touching = false, settleT = 0;
const finishMorph = () => { const v = $('#view'), s = v.scrollTop; if(S.nav!=='home' || touching || layer || calmNow() || s<=1 || s>=MORPH-1) return; v.scrollTo({top:s<MORPH/2?0:MORPH,behavior:'smooth'}); };
$('#view').addEventListener('touchstart',()=>{ touching = true; clearTimeout(settleT); },{passive:true});
['touchend','touchcancel'].forEach(e=>$('#view').addEventListener(e,()=>{ touching = false; settleT = setTimeout(finishMorph,180); },{passive:true}));
$('#view').addEventListener('scroll',()=>{ clearTimeout(settleT); settleT = setTimeout(finishMorph,180); },{passive:true});
let timeKey = ''; setInterval(() => { if(!v27()||S.tod!=='auto') return; const k = riyadh()+dayPart(); if(k===timeKey) return; const first = !timeKey, part = dayPart()!==timeKey.replace(/\d+/,''); timeKey = k; const e = $('#status span'); if(e) e.textContent = statusTime(); if(part&&!first) greetNow(); }, 2000);
setInterval(() => { if(S.att==='work'||S.att==='sync'){ S.min++; const e=$('.time'); if(e) e.textContent=hm(S.min); chrome(); } }, 60000);

function boot(d){ const aw = EVENTS.indexOf(AWARD); if(aw>=0) EVENTS.splice(aw,1); chTab = chI = 0; S = {...structuredClone(DEFAULT), ...(d.S||{})}; D = d.D||freshData(); loadEvents(); }
/* A link between the versions carries the version and the language */
const QS_ = new URLSearchParams(location.search), FROM = {...(['my','ch'].includes(QS_.get('page'))?{nav:QS_.get('page')}:{}), ...(['mgr','hr','legal','emp'].includes(QS_.get('role'))?{wsr:QS_.get('role')}:{}), ...(QS_.get('lang')==='ar'?{lang:'ar'}:{}), ...(/^2[56]$/.test(QS_.get('ver')||'')?{ver:QS_.get('ver')}:{}), ...(/^[1-6]$/.test(QS_.get('welcome')||'')?{wel:QS_.get('welcome')}:{})};
const start = d => { boot(d||{S:INSTALLED?{...appRead(),...FROM}:FROM}); fit(); all(false); if(INSTALLED||v26()) launch(); };
start();
}

/* Sample content, copied as is from the app prototype, Version 27 Dec (jusur-home-prototype, app.js). */
const MONTHS = [['January','يناير'],['February','فبراير'],['March','مارس'],['April','أبريل'],['May','مايو'],['June','يونيو'],['July','يوليو'],['August','أغسطس'],['September','سبتمبر'],['October','أكتوبر'],['November','نوفمبر'],['December','ديسمبر']];
const DAYS = [['Sunday','الأحد'],['Monday','الاثنين'],['Tuesday','الثلاثاء'],['Wednesday','الأربعاء'],['Thursday','الخميس'],['Friday','الجمعة'],['Saturday','السبت']];
const EV_BASE = [
 {m:11,d:8,h:11,n:['Q1 planning kick-off','انطلاق تخطيط الربع الأول'],w:['Meeting room 4B','قاعة الاجتماعات 4B']},
 {m:11,d:8,h:15,n:['Wellness break: desk yoga','استراحة صحية: يوغا المكتب'],w:['HQ gym, level 2','نادي المقر، الدور 2']},
 {m:11,d:10,h:10,n:['Town hall with the CEO','لقاء مفتوح مع الرئيس التنفيذي'],w:['Auditorium','المسرح']},
 {m:13,d:8,hol:1,n:['Ramadan begins','بداية رمضان'],w:['Nationwide','جميع المناطق']},
 {m:13,d:22,hol:1,n:['Founding Day','يوم التأسيس'],w:['Nationwide','جميع المناطق']}];
/* Version 24 Dec lists the year's holidays (n = days off, sample dates from the design) beside the same work events */
const EV24 = [...EV_BASE.slice(0,3),
 ...[[13,22,1,'Foundation Day','يوم التأسيس'],[14,9,5,'Fitr Eid','عيد الفطر'],[16,17,5,'Hajj Eid','عيد الأضحى'],[19,28,1,'Long Weekend','إجازة نهاية أسبوع مطولة'],[20,23,1,'National Day','اليوم الوطني']].map(h=>({m:h[0],d:h[1],n:[h[3],h[4]],hol:1,off:h[2],w:['Nationwide','جميع المناطق']}))];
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
const QS = [['How much leave do I have?','كم رصيد إجازاتي؟'],['Check me in','سجّل دخولي'],['I need a salary certificate','أحتاج شهادة راتب'],['Find a free room','ابحث عن قاعة متاحة']];
const VIEWS = [2418,1906,3052,1287,964];
const freshData = () => ({
 work:{tasks:[
   {id:'AM - 11555215',i:'cal',ask:true,n:['Annual Leave Cover','تغطية إجازة سنوية'],who:['Lama Saad','لمى سعد'],d:['22–24 Dec','22–24 ديسمبر'],when:['Today','اليوم']},
   {id:'AM - 11555208',i:'policy',n:['Cybersecurity Policy','سياسة الأمن السيبراني'],d:['Read and confirm by 17 Dec','اقرأ وأكّد قبل 17 ديسمبر'],when:['9 days left','متبقٍ 9 أيام']}],
  reqs:[
   {id:'AM - 11555198',i:'cert',n:['Salary Certificate','شهادة راتب'],d:['7 Dec 2026','7 ديسمبر 2026'],by:['HR Services','خدمات الموارد البشرية']},
   {id:'AM - 11555184',i:'trip',n:['Business Trip · Jeddah','رحلة عمل · جدة'],d:['6 Dec 2026','6 ديسمبر 2026'],by:['Faisal Al-Qahtani','فيصل القحطاني']},
   {id:'AM - 11555176',i:'pc',n:['Laptop Replacement','استبدال الحاسب المحمول'],d:['3 Dec 2026','3 ديسمبر 2026'],by:['IT Support','الدعم التقني']},
   {id:'AM - 11555141',n:['Business Card','بطاقة عمل'],d:['24 Nov 2026','24 نوفمبر 2026'],st:'done',gone:true},
   {id:'AM - 11555120',n:['Overtime · 4 Hours','عمل إضافي · 4 ساعات'],d:['19 Nov 2026','19 نوفمبر 2026'],st:'rej',gone:true}]},
 seq:11555231,
 notes:[
  {k:'task',n:['Approve annual leave','اعتماد إجازة سنوية'],d:['Lama Saad · 22–24 Dec','لمى سعد · 22–24 ديسمبر'],p:['Waiting for you','بانتظارك'],c:'w',i:'cal'},
  {k:'req',n:['Request approved','تم اعتماد الطلب'],d:['Business card request','طلب بطاقة عمل'],p:['Approved','معتمد'],c:'h',i:'done'},
  {k:'req',n:['Request rejected','تم رفض الطلب'],d:['Overtime · 4 hours','عمل إضافي · 4 ساعات'],p:['Rejected','مرفوض'],c:'r',i:'close'},
  {k:'news',n:['New edition of Jusur News','عدد جديد من أخبار جسور'],d:['Five things that moved us this week','خمسة أحداث حرّكتنا هذا الأسبوع'],p:['News','أخبار'],c:'',i:'bell'}].map(n => ({...n, un:true})),
 chat:[], chats:[{n:['What is the support for business trips?','ما الدعم المقدم لرحلات العمل؟'],m:[['me',['What is the support for business trips?','ما الدعم المقدم لرحلات العمل؟']],['ai',['The real assistant answers this from the HR policy. The policy text is not in this demo.','يجيب مساعد الفعلي عن هذا من سياسة الموارد البشرية. نص السياسة غير موجود في هذا النموذج.']]]},{n:['Hello.','مرحبًا.'],m:[['me',['Hello.','مرحبًا.']],['ai',['Hello Faisal. How can I help you today?','أهلًا فيصل. كيف أساعدك اليوم؟']]]},{n:['HR policies','سياسات الموارد البشرية'],m:[['me',['HR policies','سياسات الموارد البشرية']],['ai',['I can help with leave, remote work, attendance and business trips. Which one do you need?','أساعدك في سياسات الإجازات والعمل عن بُعد والحضور ورحلات العمل. أيها تحتاج؟']]]}], seen:{}, slides:{}, react:{}, saved:{},
comments:[[['FQ',['Faisal Al-Qahtani','فيصل القحطاني'],['The summit recap was great. Proud of the team!','ملخص القمة رائع. فخور بالفريق!'],['32m','32 د']],['LS',['Lama Saad','لمى سعد'],['Agreed, the network demo was 🔥','أتفق، عرض الشبكة كان 🔥'],['20m','20 د']],['OH',['Omar Haddad','عمر حداد'],['Will the full session be on Channels?','هل ستُنشر الجلسة كاملة في القنوات؟'],['1h','1 س']]],[],[],[['SM',['Sara Al-Mutairi','سارة المطيري'],['Well deserved, Reem and team!','تستاهلون يا ريم والفريق!'],['12m','12 د']]],[]]
});
const sunsetAt = (d=new Date(),lat=24.71,lon=46.68) => { const n = Math.floor((d-Date.UTC(d.getUTCFullYear(),0,0))/864e5), r = Math.PI/180, b = 2*Math.PI*(n-81)/364, eq = 9.87*Math.sin(2*b)-7.53*Math.cos(b)-1.5*Math.sin(b), dec = 23.45*Math.sin(b)*r, h = Math.acos((Math.sin(-.833*r)-Math.sin(lat*r)*Math.sin(dec))/(Math.cos(lat*r)*Math.cos(dec)))/r; return Math.round(720-4*lon-eq+4*h)+180; }; /* minutes after midnight, Riyadh */

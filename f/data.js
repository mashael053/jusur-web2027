/* Jusur desktop: content, taken from the mobile prototype */
window.D = {
  user: { name: 'Faisal Al-Harbi', first: 'Faisal', role: 'Senior product specialist · Digital Channels', img: 'me' },
  today: { greg: 'Tuesday 8 December', hijri: '28 Jumada II 1448 AH', day: 8 },

  personas: [
    { id: 'employee', n: 'Daily employee', d: 'Requests, attendance and events' },
    { id: 'manager', n: 'Team manager', d: 'Approvals and team today' },
    { id: 'hr', n: 'HR & Comms admin', d: 'Comms studio and stories' },
    { id: 'exec', n: 'Leadership', d: 'Trips, leave and team at a glance' }
  ],

  stories: [
    { id: 'news', kind: 'News', author: 'Corporate Comms', ini: 'CC', role: 'Weekly edition · No. 48', likes: 128, cta: 'Read the edition',
      slides: [{ img: 'city', big: 'Five things that moved us this week', sub: 'Weekly news edition · 3 min' }] },
    { id: 'offer', kind: 'Offers', author: 'Employee Benefits', ini: 'EB', role: '2 offers for you', likes: 210, cta: 'Get the offer',
      slides: [{ img: 'hajjp', big: '25% off Hajj 1448 packages', sub: 'Licensed partner operators · registration closes 31 Jan' },
               { img: 'car', big: 'Car financing support up to SAR 2,000/mo', sub: 'For grade 12+ with 2 years of service' }] },
    { id: 'comms', kind: 'Corporate communications', author: 'Corporate Communications', ini: 'CC', role: 'Official update', likes: 164, cta: 'Read the update',
      slides: [{ img: 'stage', video: true, big: 'Behind the scenes: our brand film', sub: 'On set with the Corporate Communications crew' },
               { img: 'meet', big: 'Town hall: our 2027 priorities', sub: 'Recap and Q&A · 4 min read' }] },
    { id: 'px', kind: 'People experience', author: 'People Experience', ini: 'PX', role: 'Celebrating our people', likes: 77, cta: 'Add to calendar',
      slides: [{ img: 'award', big: 'Reem’s team kept 4M customers online', sub: 'Network Excellence Award 2026' },
               { img: 'team', big: 'Say congrats!', sub: 'Leave a note for the team' },
               { img: 'well', big: 'Ten-minute reset at 2 PM daily', sub: 'Floor 12 wellness room' }] },
    { id: 'sector', kind: 'Sector', author: 'Sector Insights', ini: 'SI', role: 'Industry brief', likes: 88, cta: 'Read the brief',
      slides: [{ img: 'vr', big: 'What’s next for the digital sector', sub: 'Sector brief · 3 min read' },
               { img: 'desert', big: 'Connecting every corner of the Kingdom', sub: 'Infrastructure update' }] }
  ],

  comments: {
    news: [
      { who: 'Faisal Al-Qahtani', ini: 'FQ', t: 'The summit recap was great. Proud of the team!', ago: '2h' },
      { who: 'Lama Saad', ini: 'LS', t: 'The network demo was excellent.', ago: '1h' },
      { who: 'Omar Haddad', ini: 'OH', t: 'Will the full session be on Channels?', ago: '45m' }
    ],
    px: [{ who: 'Sara Al-Mutairi', ini: 'SM', t: 'Congratulations Reem and team!', ago: '3h' }]
  },

  channel: {
    n: 'Jusur News', ini: 'JN', type: 'Official channel', bio: 'Your weekly digest of what’s moving Jusur.',
    pinned: [
      ['city', 'Today', 'Five things that moved us this week'], ['vr', '10 Dec', 'VR labs open on Floor 9'],
      ['sim', '5 Dec', 'eSIM now live for all staff'], ['edu', '29 Nov', 'Academy intake for Q1 is open'],
      ['desert', '22 Nov', 'Solar sites hit 100% uptime'], ['stage', '13 Nov', 'Recap: Leap 2026 week'],
      ['city', '1 Nov', 'New Riyadh HQ wing opens']
    ],
    highlights: [
      ['ceocard', '4 Dec', 'A note from our CEO'], ['team', '28 Nov', 'Meet the brand film crew'],
      ['award', '19 Nov', 'Jusur wins Best Workplace 2026'], ['meet', '27 Oct', 'Q3 town hall highlights']
    ]
  },

  attendance: { shift: '08:00', start: 8, end: 16, week: '16:48', weekOf: '40h', remote: 5, remoteOf: 5, leave: 13, leaveOf: 25 },

  requests: [
    { id: 'r1', ref: 'AM-11470289', ty: 'letter', t: 'Salary certificate', s: 'To Al Rajhi Bank', d: 'Yesterday', st: 'progress', lab: 'Ongoing', meta: 'HR Operations review',
      fields: [['Letter', 'Salary certificate'], ['Addressed to', 'Al Rajhi Bank'], ['Language', 'Arabic'], ['Copies', '1 · stamped'], ['Submitted', '7 Dec 2026 · 09:12'], ['Handled by', 'HR Operations']],
      att: [['National ID copy.pdf', '212 KB']],
      chat: [['You', 'FA', 'Could the letter include my joining date?', '7 Dec · 09:15'], ['HR Operations', 'HO', 'Yes, we’ll add it. Do you need the salary broken down?', '7 Dec · 13:40'], ['You', 'FA', 'Just the total, please.', '7 Dec · 13:52'], ['HR Operations', 'HO', 'Noted. We’re preparing your certificate.', 'Today · 08:25'], ['HR Operations', 'HO', 'It should be ready tomorrow. We’ll notify you when it’s issued.', 'Today · 08:30']],
      hist: [['Submitted by you', '7 Dec · 09:12'], ['Sent to HR Operations', '7 Dec · 09:13'], ['Picked up by Noura Al-Qahtani', 'Today · 08:25']],
      tl: [['Submitted', 'done', '7 Dec'], ['HR Operations review', 'now', 'In progress'], ['Letter issued', '', 'Next']] },
    { id: 'r2', ref: 'LV-30215', ty: 'leave', t: 'Annual leave · 2 days', s: '23–24 Nov', d: '20 Nov', st: 'done', lab: 'Completed', meta: 'Manager approved',
      fields: [['Leave type', 'Annual'], ['Dates', '23–24 Nov 2026 · 2 days'], ['Delegate', 'Omar Haddad'], ['Balance after', '18.5 days'], ['Approved by', 'Faisal Al-Qahtani']],
      chat: [['Faisal Al-Qahtani', 'FQ', 'Approved. Enjoy the break!', '20 Nov · 15:40']],
      hist: [['Submitted by you', '20 Nov · 10:02'], ['Approved by Faisal Al-Qahtani', '20 Nov · 15:40'], ['Recorded in the HR system', '20 Nov · 15:41']],
      tl: [['Submitted', 'done', '20 Nov'], ['Manager approved', 'done', '20 Nov'], ['Completed', 'done', '20 Nov']] },
    { id: 'r3', ref: 'OT-88412', ty: 'overtime', t: 'Overtime · 4 hours', s: '28 Nov · overtime budget closed', d: '2 Dec', st: 'rej', lab: 'Rejected', meta: 'Rejected by manager',
      fields: [['Date', '28 Nov 2026'], ['Hours', '4'], ['Reason', 'Release support'], ['Rejected by', 'Faisal Al-Qahtani'], ['Comment', 'The overtime budget for November is closed.']],
      att: [['Timesheet 28 Nov.xlsx', '38 KB']],
      hist: [['Submitted by you', '29 Nov · 08:15'], ['Rejected by Faisal Al-Qahtani', '2 Dec · 16:30']],
      tl: [['Submitted', 'done', '29 Nov'], ['Rejected by manager', 'rej', '2 Dec']] },
    { id: 'r4', ref: 'RW-55120', ty: 'remote', t: 'Remote work · 1 Dec', s: 'No response within 48 hours', d: '30 Nov', st: 'auto', lab: 'Auto rejected', meta: 'No action in 48 h',
      fields: [['Day', 'Tue 1 Dec 2026'], ['Reason', 'Focus work'], ['Sent to', 'Faisal Al-Qahtani'], ['Outcome', 'Auto rejected after 48 hours']],
      hist: [['Submitted by you', '28 Nov · 17:20'], ['No action in 48 hours', '30 Nov · 17:20'], ['Auto rejected', '30 Nov · 17:20']],
      tl: [['Submitted', 'done', '28 Nov'], ['No action in 48 h', 'rej', '30 Nov'], ['Auto rejected', 'rej', '30 Nov']] }
  ],

  /* to-dos every employee can have: shown as pending tasks next to approvals */
  todos: [
    { id: 'd1', ref: 'TSK-2298', ty: 'policy', todo: 'I have read it', ok: 'Policy acknowledged', hint: 'Due 17 Dec', t: 'Read the cybersecurity policy',
      desc: 'Version 4.2 of the Cybersecurity Usage Policy is out. It takes two minutes to read. New in this version: personal AI tools must not receive customer data.',
      fields: [['Policy', 'Cybersecurity Usage Policy'], ['Version', '4.2'], ['Due', '17 Dec 2026'], ['From', 'Information Security']],
      hist: [['Sent to you', 'Today · 08:00']], tl: [['Published', 'done', '8 Dec'], ['Your acknowledgement', 'now', 'Waiting for you'], ['Completed', '', 'Next']] },
    { id: 'd2', ref: 'TSK-2280', ty: 'cert', todo: 'Mark as done', ok: 'Certificates marked as done', hint: 'Due 28 Dec', t: 'Add your 2026 certificates',
      desc: 'Add any certificates you earned in 2026 to keep your career timeline complete.',
      fields: [['Profile section', 'Certificates'], ['Year', '2026'], ['Due', '28 Dec 2026'], ['From', 'People Experience']],
      hist: [['Sent to you', '1 Dec · 09:00']], tl: [['Requested', 'done', '1 Dec'], ['Add certificates', 'now', 'Waiting for you'], ['Completed', '', 'Next']] }
  ],

  tasks: [
    { id: 't1', ref: 'TSK-2291', hint: 'Lama Saad · 22–24 Dec', t: 'Annual leave · 3 days', s: '22–24 Dec · balance 14 d', who: 'Lama Saad', ini: 'LS', note: 'Family trip · tasks handed to Omar', ago: '2 days ago',
      fields: [['Employee', 'Lama Saad · UX Designer'], ['Leave type', 'Annual'], ['Dates', '22–24 Dec 2026 · 3 days'], ['Balance', '14 days'], ['Delegate', 'Omar Haddad'], ['Note', 'Family trip · tasks handed to Omar']],
      chat: [['Lama Saad', 'LS', 'Omar has my handover notes.', '6 Dec · 11:02']] },
    { id: 't5', ref: 'TSK-2287', ty: 'trip', hint: 'Omar Haddad · 18–20 Jan', t: 'Business trip · Dubai',
      desc: 'Omar will run follow-up sessions with three partners we met at GITEX: a joint 5G enterprise pilot with Emirates Digital, the API marketplace integration with PayGate, and the managed SOC proposal with CyberShield. Each partner has confirmed a half-day workshop. The trip also covers a site visit to the PayGate sandbox lab. Flights and hotel are within the travel policy for his grade, and Lama Saad will cover his on-call shifts while he is away.', s: '18–20 Jan · GITEX follow-up', who: 'Omar Haddad', ini: 'OH', ago: '6 days ago',
      fields: [['Employee', 'Omar Haddad · Backend engineer'], ['Destination', 'Dubai, UAE'], ['Dates', '18–20 Jan 2027 · 3 days'], ['Purpose', 'GITEX follow-up meetings with 3 partners'], ['Flights', 'RUH → DXB → RUH · economy'], ['Hotel', '2 nights · Downtown Dubai'], ['Estimated cost', 'SAR 7,450'], ['Per diem', 'SAR 1,200'], ['Budget line', 'Digital Channels · Travel 2027'], ['Delegate', 'Lama Saad']],
      att: [['Meeting agenda.pdf', '320 KB'], ['Cost estimate.xlsx', '58 KB'], ['Partner invitation – Emirates Digital.pdf', '140 KB'], ['Partner invitation – PayGate.pdf', '122 KB'], ['Hotel quotation.pdf', '88 KB'], ['Flight options.png', '412 KB'], ['Travel policy acknowledgement.docx', '36 KB']],
      chat: [['Omar Haddad', 'OH', 'Submitting this now so the travel desk can hold the fares.', '2 Dec · 09:41'], ['Finance', 'FN', 'Budget line confirmed. The per diem follows the GCC rate.', '2 Dec · 11:05'], ['Omar Haddad', 'OH', 'The partners confirmed the 19th for the workshop.', '2 Dec · 10:14'], ['Lama Saad', 'LS', 'I can cover the on-call shifts on 18 and 20 Jan.', '3 Dec · 09:02'], ['Omar Haddad', 'OH', 'Thanks Lama. I’ve added the handover notes to the team folder.', '3 Dec · 09:30'], ['Travel desk', 'TD', 'Fares are held until 9 Dec. Approve before then to keep the price.', '4 Dec · 14:20']],
      hist: [['Submitted by Omar Haddad', '2 Dec · 09:40'], ['Budget checked by Finance', '2 Dec · 11:05'], ['Delegate confirmed by Lama Saad', '3 Dec · 09:02'], ['Fares held by travel desk', '4 Dec · 14:20'], ['Sent to you for approval', '4 Dec · 14:21']],
      tl: [['Submitted', 'done', '2 Dec'], ['Finance check', 'done', '2 Dec'], ['Manager approval', 'now', 'Waiting for you'], ['Travel desk booking', '', 'Next']] },
    { id: 't2', ref: 'TSK-2293', hint: 'Omar Haddad · Thu 10 Dec', t: 'Remote work · Thursday', s: '4 of 8 days used', who: 'Omar Haddad', ini: 'OH', ago: 'Yesterday',
      fields: [['Employee', 'Omar Haddad · Backend engineer'], ['Day', 'Thu 10 Dec 2026'], ['Reason', 'Focus work'], ['Used this month', '4 of 8 days']] },
    { id: 't3', ref: 'TSK-2289', hint: 'Sara Al-Mutairi · 5–6 Dec', t: 'Overtime · 6 hours', s: 'Release weekend, 5–6 Dec', who: 'Sara Al-Mutairi', ini: 'SM', ago: '3 days ago',
      fields: [['Employee', 'Sara Al-Mutairi · HR Business Partner'], ['Dates', '5–6 Dec 2026'], ['Hours', '6'], ['Reason', 'Release weekend support'], ['Rate', '1.5 × hourly'], ['Budget left', '22 hours this month']],
      att: [['Timesheet 5–6 Dec.xlsx', '46 KB']] },
    { id: 't4', ref: 'TSK-2295', hint: 'Yousef Al-Shehri · Mon 7 Dec', t: 'Attendance adjustment', s: 'Mon 7 Dec · missed check-out', who: 'Yousef Al-Shehri', ini: 'YS', ago: 'Today',
      fields: [['Employee', 'Yousef Al-Shehri'], ['Day', 'Mon 7 Dec 2026'], ['Missing', 'Check-out'], ['Actual time', '16:20'], ['Reason', 'Device issue']] }
  ],

  quick: {
    leave: ['Book leave', 'sun', '18.5 days available', 'leave'],
    room: ['Book a room', 'door', '3 rooms free now', 'room'],
    adjust: ['Adjust attendance', 'sliders', '1 day needs a fix', 'adjust'],
    letter: ['Request a letter', 'file', 'Ready in minutes', 'letter'],
    remote: ['Remote', 'laptop', '4 of 8 days used', 'remote'],
    payslip: ['Payslip', 'wallet', 'December ready', 'payslip'],
    trip: ['Business trip', 'plane', 'Plan and book', 'trip']
  },
  quickOrder: { default: ['leave', 'room', 'adjust', 'letter'], exec: ['leave', 'room', 'adjust', 'letter'] },

  forms: {
    leave: { t: 'Book time off', to: 'Faisal Al-Qahtani', fields: [
      { k: 'type', type: 'seg', l: 'Type', opts: ['Annual', 'Half day', 'Overtime leave'], def: 'Annual' },
      { k: 'dates', type: 'days', l: 'Dates' },
      { k: 'note', type: 'area', l: 'Note for your manager', opt: true, ph: 'Anything your manager should know' }] },
    remote: { t: 'Work remotely', to: 'Faisal Al-Qahtani', fields: [
      { k: 'dates', type: 'days', l: 'Day(s)', future: true },
      { k: 'why', type: 'seg', l: 'Reason', opts: ['Focus work', 'Family', 'Other'] }] },
    adjust: { t: 'Adjust attendance', to: 'Faisal Al-Qahtani', fields: [
      { k: 'dates', type: 'days', l: 'Day', past: true, single: true },
      { k: 'punch', type: 'seg', l: 'What’s missing', opts: ['Check-in', 'Check-out', 'Both'], def: 'Both' },
      { k: 'time', type: 'times', l: 'Actual times' },
      { k: 'reason', type: 'chips', l: 'Reason', opts: ['I was working', 'Remote', 'Business trip', 'Device issue'] },
      { k: 'file', type: 'file', l: 'Attachment', opt: true }] },
    letter: { t: 'Request a letter', to: 'HR Operations', fields: [
      { k: 'kind', type: 'chips', l: 'Letter', opts: ['Salary certificate', 'Employment letter', 'Experience letter'], def: 'Salary certificate' },
      { k: 'to', type: 'text', l: 'Addressed to', ph: 'e.g. Al Rajhi Bank' },
      { k: 'lang', type: 'seg', l: 'Language', opts: ['English', 'Arabic'], def: 'Arabic' }] },
    room: { t: 'Book a meeting room', instant: true, fields: [
      { k: 'room', type: 'rooms', l: 'Room' },
      { k: 'slot', type: 'chips', l: 'Start', opts: ['10:00', '11:30', '13:30', '15:00'] },
      { k: 'len', type: 'seg', l: 'Length', opts: ['30 min', '1 hour', '90 min'], def: '1 hour' }] },
    trip: { t: 'Business trip', to: 'Sector GM', fields: [
      { k: 'city', type: 'text', l: 'Destination', ph: 'City' },
      { k: 'dates', type: 'days', l: 'Dates', future: true },
      { k: 'purpose', type: 'area', l: 'Purpose', ph: 'What is the trip for?' }] }
  },
  rooms: [['Al Ula · 6 seats', 'Floor 12 · free until 11:00'], ['Tuwaiq · 12 seats', 'Floor 9 · free now'], ['Najd · 4 seats', 'Floor 12 · free at 13:30']],

  events: [
    { id: 'e1', day: 8, t: 'Q1 planning kick-off', hijri: '28 Jumada II 1448 AH', wd: 'Tue', loc: 'Meeting room 4B', time: '11:00', full: 'Tuesday, 8 December 2026' },
    { id: 'e2', day: 8, t: 'Wellness break: desk yoga', hijri: '28 Jumada II 1448 AH', wd: 'Tue', loc: 'HQ gym, level 2', time: '15:00', full: 'Tuesday, 8 December 2026' },
    { id: 'e3', day: 10, t: 'Town hall with the CEO', hijri: '1 Rajab 1448 AH', wd: 'Thu', loc: 'Auditorium', time: '10:00', full: 'Thursday, 10 December 2026' },
    { id: 'e4', day: 11, t: 'Sunrise 5K run', hijri: '2 Rajab 1448 AH', wd: 'Fri', loc: 'Wadi Hanifa', time: '06:00', full: 'Friday, 11 December 2026' },
    { id: 'e5', day: 15, t: 'New eSIM plans, staff preview', hijri: '6 Rajab 1448 AH', wd: 'Tue', loc: 'Experience Hub', time: '13:00', full: 'Tuesday, 15 December 2026' },
    { id: 'e6', day: 18, t: 'Family gaming & VR day', hijri: '9 Rajab 1448 AH', wd: 'Fri', loc: 'HQ courtyard', time: '16:00', full: 'Friday, 18 December 2026' },
    { id: 'e7', day: 22, t: 'Cyber safety in 30 minutes', hijri: '13 Rajab 1448 AH', wd: 'Tue', loc: 'Online', time: '11:00', full: 'Tuesday, 22 December 2026' },
    { id: 'e8', day: 31, t: 'Year-end celebration', hijri: '22 Rajab 1448 AH', wd: 'Thu', loc: 'HQ rooftop', time: '19:00', full: 'Thursday, 31 December 2026' }
  ],
  holidays: [
    { id: 'h1', date: '8 Feb', mon: 1, day: 8, t: 'Ramadan begins', hijri: '1 Ramadan 1448 AH', full: 'Monday, 8 February 2027' },
    { id: 'h2', date: '22 Feb', mon: 1, day: 22, t: 'Founding Day', hijri: '15 Ramadan 1448 AH', full: 'Monday, 22 February 2027' },
    { id: 'h3', date: '9 Mar', mon: 2, day: 9, t: 'Eid al-Fitr holiday', hijri: '1 Shawwal 1448 AH', full: 'Tuesday, 9 March 2027' },
    { id: 'h4', date: '15 May', mon: 4, day: 15, t: 'Eid al-Adha holiday', hijri: '9 Dhuʻl-Hijjah 1448 AH', full: 'Saturday, 15 May 2027' },
    { id: 'h5', date: '23 Sep', mon: 8, day: 23, t: 'Saudi National Day', hijri: '22 Rabiʻ II 1449 AH', full: 'Thursday, 23 September 2027' }
  ],
  eventAbout: 'Join colleagues from across Jusur for this company event. Expect a short programme, time for questions and a chance to meet other teams.',
  holidayAbout: 'An observance marked across Jusur with content and activities during the day.',

  notifs: [
    { g: 'This week', items: [{ ty: 'info', t: 'Jusur requests', b: 'Ask and submit your job requests anytime, all in one place.', tm: 'Thu', un: 1, cat: 'all' }] },
    { g: 'Last week', items: [
      { ty: 'rej', t: 'Request rejected', b: 'Business card request · UPCL-44695', tm: 'Tue', un: 1, cat: 'req' },
      { ty: 'appr', t: 'Approve annual leave', b: 'Lama Saad · 3 days, 22–24 Dec · TSK-2291', tm: 'Tue', un: 1, cat: 'task' },
      { ty: 'ok', t: 'Request approved', b: 'Business card request · UPCL-44695', tm: 'Tue', un: 1, cat: 'req' },
      { ty: 'recv', t: 'Request received', b: 'Business card request · UPCL-44695', tm: 'Tue', un: 1, cat: 'req' }] },
    { g: 'Earlier', clear: 1, items: [
      { ty: 'appr', t: 'Review business trip', b: 'Omar Haddad · Dubai, 18–20 Jan · TSK-2287', tm: '2 Dec', cat: 'task' },
      { ty: 'recv', t: 'Request submitted', b: 'Salary certificate · AM-11470289', tm: '29 Nov', cat: 'req' },
      { ty: 'ok', t: 'Request approved', b: 'Salary certificate · AM-11470289', tm: '29 Nov', cat: 'req' }] }
  ],

  recent: ['Remote work request', 'Lama Saad', 'Annual leave balance', 'Town hall with the CEO'],
  people: [
    { id: 'fq', n: 'Faisal Al-Qahtani', ini: 'FQ', r: 'Your manager · Product', tag: 'Manager', mobile: '+966 55 041 2280', email: 'fqahtani@jusur.com.sa', sector: 'Digital Channels', office: 'Jusur Headquarters · Riyadh' },
    { id: 'me', n: 'Faisal Al-Harbi', img: 'me', r: 'Senior product specialist', tag: 'You', sub: 1 },
    { id: 'ls', n: 'Lama Saad', ini: 'LS', r: 'UX Designer', sub: 1 },
    { id: 'oh', n: 'Omar Haddad', ini: 'OH', r: 'Backend engineer', sub: 1 },
    { id: 'rd', n: 'Reem Al-Dosari', ini: 'RD', r: 'Network ops lead', sub: 1 },
    { id: 'sm', n: 'Sara Al-Mutairi', ini: 'SM', r: 'HR Business Partner', sub: 1 }
  ],
  orgChain: [
    ['FA', 'Faisal Alatig', 'Chief Executive Officer', 'CEO', 'org-ceo'],
    ['AA', 'Asim Albakri', 'VP, Information Technology', '', 'org-vpit'],
    ['NO', 'Nasser Al-Otaibi', 'General Manager, Product']
  ],
  orgChainHr: [
    ['FA', 'Faisal Alatig', 'Chief Executive Officer', 'CEO', 'org-ceo'],
    ['SA', 'Sultan Almutairi', 'VP, Human Resources', '', 'org-vphr'],
    ['HS', 'Hind Al-Shehri', 'General Manager, HR & Communications']
  ],

  saved: {
    news: [['city', 'Five things that moved us this week'], ['stage', 'Behind the scenes: our brand film'], ['desert', 'Connecting every corner of the Kingdom'], ['vr', 'What’s next for the digital sector'], ['meet', 'Town hall: our 2027 priorities', 1]],
    offers: [['hajj', 'Hajj 1448 packages', 'Offer · 25% off'], ['house', 'Home loan 6th-year support', 'You’re eligible'], ['edu', 'Educational allowance', 'Recommended'], ['gift', 'Personal loan', 'Interest-free']],
    services: [['sun', 'Book leave', 'Annual, sick and emergency leave', 'leave'], ['file', 'Request a letter', 'Salary and employment letters', 'letter'], ['laptop', 'Working remotely', 'Up to 5 days a month', 'remote'], ['sliders', 'Attendance adjustment', 'Fix a missed check-in or out', 'adjust']],
    docs: [['Payslip · November 2026', 'PDF · 182 KB'], ['Employment letter', 'PDF · 96 KB'], ['Remote work policy 2026', 'PDF · 1.2 MB'], ['Medical insurance card', 'PDF · 340 KB']]
  },

  team: {
    total: 14,
    stats: [['10', 'In office', 'office'], ['2', 'Remote', 'remote'], ['1', 'On leave', 'leave'], ['1', 'Business trip', 'trip']],
    office: [['LS', 'Lina Al-Saud', 'Product designer', '07:52'], ['DK', 'Danial Khan', 'Senior engineer', '07:58'], ['LA', 'Lama Saad', 'HR business partner', '08:01'],
      ['AQ', 'Abdullah Al-Qahtani', 'Data analyst', '08:03'], ['RM', 'Reem Al-Mutairi', 'Project manager', '08:05'], ['SA', 'Sara Al-Otaibi', 'UX researcher', '08:10'],
      ['FH', 'Fahad Al-Harbi', 'QA engineer', '08:12'], ['NJ', 'Nawaf Al-Johani', 'Engineer', '08:14'], ['HD', 'Hessa Al-Dosari', 'Content designer', '08:15'], ['OZ', 'Omar Al-Zahrani', 'Engineer', '08:21']],
    remote: [['NQ', 'Noura Al-Qahtani', 'Product analyst', 'Remote today'], ['OH', 'Omar Haddad', 'Backend engineer', 'Remote today']],
    trip: [['KS', 'Khalid Al-Shehri', 'Solutions architect', 'Business trip']],
    onTrip: { ini: 'KS', n: 'Khalid Al-Shehri', r: 'Solutions architect', back: 'Business trip · Dubai · back 19 Dec', short: 'Dubai · back 19 Dec' },
    tripDelegate: { ini: 'NJ', n: 'Nawaf Al-Johani', r: 'Engineer', rows: [['Covering for', 'Khalid Al-Shehri'], ['Period', '16 – 18 Dec · 3 days'], ['Handles', 'Solution reviews and client follow-ups'], ['Department', 'Digital Channels · Architecture'], ['Email', 'nawaf.aljohani@channels.sa'], ['Phone', '+966 55 318 4402']] },
    leave: { ini: 'MA', n: 'Majed Al-Harbi', r: 'Network engineer', back: 'Annual leave · back 18 Dec' },
    delegate: { ini: 'DK', n: 'Danial Khan', r: 'Senior engineer', rows: [['Covering for', 'Majed Al-Harbi'], ['Period', '15 – 18 Dec · 4 days'], ['Handles', 'Network tickets, on-call and approvals'], ['Department', 'Digital Channels · Infrastructure'], ['Email', 'danial.khan@channels.sa'], ['Phone', '+966 55 214 7780']] }
  },

  trips: [
    { id: 'bt1', p: 'Regional partner visits', ref: 'BT-20418', st: [2027, 0, 18], legs: [['Dubai', 'DXB', 3], ['Bahrain', 'BAH', 2], ['Shanghai', 'PVG', 3]] },
    { id: 'bt2', p: 'Western region review', ref: 'BT-20431', st: [2027, 1, 3], legs: [['Jeddah', 'JED', 2]] }
  ],
  tripStops: [['Abu Dhabi', 'AUH'], ['Doha', 'DOH'], ['Bahrain', 'BAH'], ['Muscat', 'MCT'], ['Kuwait City', 'KWI'], ['Cairo', 'CAI'], ['Shanghai', 'PVG'], ['Dubai', 'DXB'], ['Jeddah', 'JED']],
  leaveBal: { left: 13, of: 25, taken: 12, booked: '3 booked · 22–24 Dec', annual: '18.5', ot: '3' },

  content: [
    { st: 'live', t: 'Five things that moved us this week', m: 'Story · Published 2 days ago', img: 'city', stats: [['86%', 'Seen'], ['41%', 'Engaged'], ['312', 'Replies']] },
    { st: 'scheduled', t: 'Ramadan working hours', m: 'Story · Goes live Sun 13 Dec · 09:00', img: 'well' },
    { st: 'live', t: 'Family gaming & VR day', m: 'Event · Fri 18 Dec · 16:00', img: 'vr' },
    { st: 'draft', t: 'Which wellness session should we run next?', m: 'Poll · Edited yesterday' }
  ],
  storyTypes: ['Announcement', 'Awards', 'Community', 'Offer'],
  badges: ['Team player', 'Customer hero', 'Innovator', 'Above & beyond'],

  leaders: [
    { img: 'ceo', q: 'Our next chapter is built by all of us.', n: 'Faisal Alatig', r: 'Chief Executive Officer' },
    { img: 'ceocard', q: 'A note from our CEO on the year ahead.', n: 'Faisal Alatig', r: 'Chief Executive Officer' }
  ],

  modules: {
    employee: [['moments', 'Channels moments', 1], ['attendance', 'Attendance', 1], ['worklist', 'Worklist', 1], ['calendar', 'Upcoming events', 0]],
    manager: [['moments', 'Channels moments', 1], ['attendance', 'Attendance', 1], ['worklist', 'Worklist', 1], ['team', 'Team today', 0], ['calendar', 'Upcoming events', 0]],
    hr: [['moments', 'Channels moments', 1], ['attendance', 'Attendance', 1], ['worklist', 'Worklist', 1], ['studio', 'Comms studio', 0], ['calendar', 'Upcoming events', 0]],
    exec: [['moments', 'Channels moments', 1], ['time', 'Time management', 1], ['worklist', 'Worklist', 1], ['team', 'Team today', 0], ['calendar', 'Upcoming events', 0]]
  },
  personaLabel: { employee: 'Daily employee', manager: 'Team manager', hr: 'HR & Comms admin', exec: 'Leadership' },

  services: [
    ['ATTENDANCE', ['Attendance overview', 'Daily attendance', 'Monthly attendance', 'Attendance shortage & absence summary']],
    ['LEAVES', ['My leaves', 'Scheduled leaves', 'Team leaves']],
    ['TEAM', ['Team attendance']],
    ['REQUESTS', ['Attendance adjustment', 'Work from home / remote work', 'Overtime', 'Business trips']]
  ],
  week: [['Sun', 8.4], ['Mon', 8.4], ['Tue', 0], ['Wed', 0], ['Thu', 0]]
};

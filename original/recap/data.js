/* Your 2026 Story: SAMPLE employees and the display rules.
   Every person and value below is fictional prototype data. Field names follow the
   source systems named in "Your 2026 Story V11" so a real feed can replace them 1:1. */
(() => {
const J = window.J26 = window.J26 || {};

/* HR decisions the client document leaves open. Change here, or live in the review page. */
J.policy = {
  asOf: '2026-12-31',        // service years are counted to this date
  health: 'general',         // no sick + no accompany leave: 'general' wellbeing message | 'skip'
  life: 'show',              // no verified life moment: 'show' the wish for 2027 | 'skip'
  performance: true          // false = thank-you version for everyone
};

J.employees = [
  { id: 'faisal', label: 'Established, many achievements', name: { en: 'Faisal', ar: 'فيصل' }, gender: 'm',
    join: '2021-03-14', goals: 6, midyear: { done: true, result: 'ontrack' }, delegation: 14, tasks: 412, requests: 37,
    services: [['checkin', 214], ['trip', 14], ['leave', 9], ['salary', 5], ['letter', 3]], certs: 3, leave: 7,
    sick: false, accompany: true, life: ['newborn'], benefits: ['HL', 'EA', 'CRL'],
    attendance: [241, 257], promotion: 29, performance: 'exceeds' }
];

const EXCLUDED = ['checkin', 'attadj'];          // never count as a "most used service"
const LIFE = ['newborn', 'marriage', 'education']; // only milestones with a source system. Hajj and school start have none yet.
const num = v => (typeof v === 'number' && isFinite(v) ? v : 0);

J.years = (e, p = J.policy) => {
  const a = new Date(e.join + 'T00:00:00'), b = new Date(p.asOf + 'T00:00:00');
  let y = b.getFullYear() - a.getFullYear();
  if (b.getMonth() < a.getMonth() || (b.getMonth() === a.getMonth() && b.getDate() < a.getDate())) y--;
  return y;
};

/* Turns one employee record into the exact list of stories to play.
   Returns { seq: [{ch, v, data, why}], held: [{ch, why}] }. */
J.sequence = (e, p = J.policy) => {
  const seq = [], held = [];
  const add = (ch, v, data, why) => seq.push({ ch, v, data: data || {}, why });
  const hold = (ch, why) => held.push({ ch, why });

  add('opening', 'yes', {}, 'Always shown');

  const y = J.years(e, p);
  y >= 1 ? add('years', 'yes', { n: y, from: +e.join.slice(0, 4) }, y + ' full years of service')
         : add('years', 'no', { join: e.join }, 'Less than one full year: new joiner version');

  num(e.goals) > 0 ? add('goals', 'yes', { n: e.goals }, 'Goals set in 2026 (PA)') : add('goals', 'no', {}, 'No goals recorded in PA');

  e.midyear && e.midyear.done ? add('midyear', 'yes', { result: e.midyear.result || null },
      e.midyear.result ? 'Review completed (PAR), verified result' : 'Review completed (PAR), no verified result so none is shown')
    : add('midyear', 'no', {}, 'No completed mid-year review');

  num(e.delegation) >= 7 ? add('delegation', 'yes', { n: e.delegation }, 'Delegated for a week or more') : add('delegation', 'no', {}, 'No delegation of a week or more');

  if (num(e.tasks) > 0) {
    const start = Math.max(new Date(e.join), new Date('2026-01-01')), wk = (new Date(p.asOf) - start) / 6048e5;
    add('tasks', 'yes', { n: e.tasks, week: Math.round(e.tasks / Math.max(1, wk)) }, 'One or more tasks closed');
  } else add('tasks', 'no', {}, 'No tasks closed');

  num(e.requests) > 0 ? add('requests', 'yes', { n: e.requests }, 'One or more requests raised') : add('requests', 'no', {}, 'No requests raised');

  const sv = (e.services || []).filter(s => !EXCLUDED.includes(s[0]) && s[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3);
  if (sv.length) add('services', 'yes', { list: sv }, `Top ${sv.length}, check-in and attendance adjustment excluded`);
  else if (num(e.requests) > 0) add('services', 'no', {}, 'Requests raised, but no eligible service');
  else hold('services', 'Skipped: no requests this year');

  num(e.certs) > 0 ? add('training', 'yes', { n: e.certs }, 'One or more certificates') : add('training', 'no', {}, 'No certificates');

  if (typeof e.leave !== 'number') hold('leave', 'Held: no balance received');
  else if (e.leave >= 1 && e.leave <= 10) add('leave', 'yes', { n: e.leave }, 'Balance of 1 to 10 days');
  else if (e.leave === 0) add('leave', 'used', {}, 'Full balance used');
  else hold('leave', `Held: balance of ${e.leave} days is outside the defined 1 to 10 range. HR to confirm the wording`);

  if (e.sick) add('sick', 'yes', {}, 'Sick leave in 2026. No count is ever shown');
  if (e.accompany) add('accompany', 'yes', {}, 'Accompany leave in 2026. No count is ever shown');
  if (!e.sick && !e.accompany) p.health === 'general' ? add('sick', 'no', {}, 'Neither leave type: one shared wellbeing story')
    : hold('sick', 'Skipped by HR setting');

  const lf = (e.life || []).filter(k => LIFE.includes(k));
  if (lf.length) add('life', 'yes', { list: lf }, 'Verified in EAQ, DI, MRGL or MG');
  else p.life === 'show' ? add('life', 'no', {}, 'No verified life moment') : hold('life', 'Skipped by HR setting');

  const bn = (e.benefits || []).filter(k => J.copy.benefit[k]);
  if (bn.length) {
    const pages = bn.length <= 3 ? 1 : Math.ceil(bn.length / 4), per = Math.ceil(bn.length / pages);
    for (let i = 0; i < pages; i++) add('benefits', 'yes', { list: bn.slice(i * per, i * per + per), n: bn.length, page: i, pages },
      bn.length + (bn.length > 1 ? ' benefits used' : ' benefit used') + (pages > 1 ? `, part ${i + 1} of ${pages}` : ''));
  } else add('benefits', 'no', {}, 'None of the 11 benefits used');

  e.attendance && e.attendance[1] > 0 ? add('attendance', 'yes', { n: e.attendance[0], of: e.attendance[1] }, 'Always shown')
    : hold('attendance', 'Held: no attendance summary received');

  num(e.promotion) > 0 ? add('promotion', 'yes', { grade: e.promotion }, 'Promoted in 2026 (HR Excel)') : add('promotion', 'no', {}, 'Not promoted in 2026');

  e.performance && p.performance && J.copy.rating[e.performance] ? add('performance', 'yes', { r: e.performance }, 'Approved PAE result')
    : add('performance', 'no', {}, e.performance ? 'Result hidden by HR setting' : 'No PAE result');

  add('closing', 'yes', {}, 'Always shown');
  return { seq, held };
};
})();

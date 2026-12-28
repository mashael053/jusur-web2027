/* Admin persona (27 Dec 2026). Loaded after data.js, before app.js.
   Quick actions in the hero are kept for Admin only, and hold the admin services
   that already exist in the Comms studio (Announcement, Recognition, Poll, Event). */
D.personas.push({ id: 'admin', n: 'Admin', d: 'Admin services, stories and events' });
D.personaLabel.admin = 'Admin';
D.modules.admin = [['moments', 'Channels moments', 1], ['attendance', 'Attendance', 1], ['worklist', 'Worklist', 1], ['studio', 'Comms studio', 0], ['calendar', 'Upcoming events', 0]];
D.adminQuick = [
  ['story', 'sparkle', 'Announcement', 'Story for all employees'],
  ['recog', 'heart', 'Recognition', 'Thank a person or team'],
  ['poll', 'poll', 'Poll', 'Ask a quick question'],
  ['event', 'cal', 'Event', 'Add to the calendar']
];

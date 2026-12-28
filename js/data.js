// The sample content first uploaded to the online store. The app no longer reads this file;
// the checks in tests/ do. Made-up sample data. The "current time" in this story is 9:30 AM.
const TEAM = ['Marcus Lee', 'Priya Nair', 'Devon Brooks', 'Nina Patel', 'Sam Okafor', 'Leo Martins', 'Mei Chen'];

// due = hours from now. goal / customer / people decide importance.
// sources[].ago = hours since the message was written.
const ITEMS = [
  { id: 'JIRA-142', project: 'Checkout v3', short: 'Release bug', title: 'Release bug in checkout webhook', owner: 'Marcus Lee', due: 2.5, dueText: 'Today, 12:00 PM', goal: true, customer: true, people: 4,
    happened: 'Test checks found a payment retry error at 8:42 AM. A fix is ready and needs your sign-off.',
    sources: [
      { tool: 'Slack', where: '#eng-release', who: 'Marcus Lee', ago: 0.7, time: '8:48 AM', text: 'Fix (PR #418) passed on the test system. Need a quick manager sign-off before the 12 PM release window.' },
      { tool: 'Jira', where: 'JIRA-142', who: 'Marcus Lee', ago: 0.8, time: '8:42 AM', text: 'Status: In review. Payment retry events return an error.' }] },
  { id: 'MAIL-31', project: 'Enterprise onboarding', short: 'Client email, no reply', title: 'Northstar is waiting for a reply', owner: 'Nina Patel', due: 72, dueText: 'No fixed date', waiting: 30, goal: false, customer: true, people: 1,
    happened: 'The client asked about rollout dates yesterday and nobody has answered.',
    sources: [{ tool: 'Email', where: 'Inbox', who: 'Dana Whitfield (Northstar)', ago: 30, time: 'Yesterday, 3:30 AM', text: 'Can you confirm the rollout date for our 200 users? We need it to plan training.' }] },
  { id: 'PR-409', project: 'Enterprise onboarding', short: 'Security review', title: 'Security review for sign-in change (PR #409)', owner: 'Priya Nair', due: 96, dueText: 'Friday', goal: true, customer: true, people: 2, unblocker: 'Jordan Vance (Security Lead)',
    happened: 'The ticket still says "In progress", but the work has stopped until security reviews it.',
    sources: [
      { tool: 'Slack', where: '#security', who: 'Priya Nair', ago: 48, time: '2 days ago', text: 'Still waiting on Jordan to review the permissions change in PR #409 before I can merge.' },
      { tool: 'GitHub', where: 'PR #409', who: 'Priya Nair', ago: 49, time: '2 days ago', text: 'Review requested: Jordan Vance. No review yet.' },
      { tool: 'Jira', where: 'SSO-77', who: 'Priya Nair', ago: 52, time: '2 days ago', text: 'Status: In progress.' }] },
  { id: 'QA-58', project: 'Checkout v3', short: 'Test system keeps resetting', title: 'Checkout testing is stuck', owner: 'Leo Martins', due: 120, dueText: 'Next Monday', goal: true, customer: false, people: 3, unblocker: 'Mei Chen',
    happened: 'The test database resets every night, so checkout tests cannot finish.',
    sources: [
      { tool: 'Slack', where: '#qa', who: 'Leo Martins', ago: 27, time: 'Yesterday, 6:30 AM', text: 'I am stuck, the test database keeps resetting. Waiting on Mei to fix the nightly job.' },
      { tool: 'Jira', where: 'QA-58', who: 'Leo Martins', ago: 30, time: 'Yesterday', text: 'Status: In progress.' }] },
  { id: 'CAL-12', short: 'Sprint review, 3 PM', title: 'Prepare for the sprint review', owner: 'Asha (you)', due: 5.5, dueText: 'Today, 3:00 PM', goal: true, customer: false, people: 8,
    happened: 'Demo order is not yet agreed.',
    sources: [{ tool: 'Email', where: 'Calendar invite', who: 'Nina Patel', ago: 16, time: 'Yesterday, 5:30 PM', text: 'Sprint review is at 3 PM. Can you confirm the demo order this morning?' }] },
  { id: 'HR-4', short: 'Q1 hiring plan', title: 'Confirm the Q1 hiring plan', owner: 'Asha (you)', due: 96, dueText: 'Friday', goal: true, customer: false, people: 3,
    happened: 'Finance needs the number of new roles.',
    sources: [{ tool: 'Email', where: 'Inbox', who: 'Finance team', ago: 20, time: 'Yesterday', text: 'Please confirm your Q1 hiring numbers by Friday.' }] },
  { id: 'MKT-88', project: 'Q1 pricing', short: 'Pricing banner wording', title: 'Updated terms for the Q1 pricing banner', owner: 'Devon Brooks', due: 144, dueText: 'Next Tuesday', goal: false, customer: true, people: 2, unblocker: 'Elena Rostova (Legal)',
    happened: 'The banner design is ready. Legal wording is missing.',
    sources: [{ tool: 'Jira', where: 'MKT-88', who: 'Devon Brooks', ago: 5, time: '4:30 AM', text: 'Waiting for updated terms copy from Legal before this can go out.' }] },
  { id: 'UX-19', project: 'Enterprise onboarding', short: 'Onboarding screens', title: 'Final onboarding screen designs', owner: 'Mei Chen', due: 120, dueText: 'Next Monday', goal: true, customer: true, people: 2, unblocker: 'Nina Patel',
    happened: 'Building cannot start until the final designs arrive.',
    sources: [{ tool: 'Slack', where: '#product-sync', who: 'Mei Chen', ago: 8, time: 'Yesterday, late', text: 'Blocked on the final onboarding designs from Nina. Can start as soon as they land.' }] },
  { id: 'PR-421', project: 'Checkout v3', short: 'Approve pull request', title: 'Approve a small code change (PR #421)', owner: 'Sam Okafor', due: 72, dueText: 'This week', waiting: 26, goal: false, customer: false, people: 1, unblocker: 'You, or Marcus Lee',
    happened: 'A small tidy-up is ready and needs one approval.',
    sources: [{ tool: 'GitHub', where: 'PR #421', who: 'Sam Okafor', ago: 26, time: 'Yesterday, 7:30 AM', text: 'Waiting for an approval. Small change, about 10 minutes to review.' }] },
  { id: 'IT-204', short: 'Laptop for new joiner', title: 'Laptop access for the new joiner', owner: 'Asha (you)', due: 24, dueText: 'Tomorrow', goal: false, customer: false, people: 1,
    happened: 'IT needs a manager request before Monday.',
    sources: [{ tool: 'Email', where: 'Inbox', who: 'IT Helpdesk', ago: 18, time: 'Yesterday', text: 'Send us the access request by tomorrow so the laptop is ready.' }] },
  { id: 'OPS-9', short: 'Team lunch booking', title: 'Book the team lunch', owner: 'Asha (you)', due: 28, dueText: 'Tomorrow', goal: false, customer: false, people: 2,
    happened: 'The venue is holding the table until tomorrow.',
    sources: [{ tool: 'Email', where: 'Inbox', who: 'Venue', ago: 22, time: 'Yesterday', text: 'We can hold your table until tomorrow afternoon.' }] },
  { id: 'MAIL-44', short: 'Vendor webinar invite', title: 'Invitation to a vendor webinar', owner: 'Asha (you)', due: 240, dueText: 'Next month', goal: false, customer: false, people: 1,
    happened: 'A promotional invite.',
    sources: [{ tool: 'Email', where: 'Inbox', who: 'Vendor', ago: 12, time: 'Yesterday', text: 'Join our webinar next month on team dashboards.' }] }
];

// Today's meetings. "item" links a meeting to a work item.
const MEETINGS = [
  { time: '11:00 AM', title: '1:1 with Priya Nair', note: 'Priya is waiting on a security review.' },
  { time: '1:00 PM', title: 'Northstar rollout call', note: 'The client is still waiting for a rollout date.' },
  { time: '3:00 PM', title: 'Sprint review', note: 'Agree the demo order this morning.', item: 'CAL-12' }
];

const ACTIVITY = [
  { project: 'Checkout v3', title: 'Merged 3 pull requests for the Apple Pay retry flow', kind: 'Merged', tool: 'GitHub', who: 'Marcus Lee', time: '9:15 AM', text: 'PR #412, #415 and #416 merged.' },
  { project: 'Checkout v3', title: 'Moved 5 testing tasks to Done', kind: 'Completed', tool: 'Jira', who: 'Leo Martins', time: 'Yesterday', text: '5 tasks moved from Testing to Done.' },
  { project: 'Enterprise onboarding', title: 'Decided to ship self-serve sign-in in Phase 2', kind: 'Decided', tool: 'Slack', who: 'Nina Patel', time: 'Yesterday', text: 'Agreed in #product-sync: self-serve sign-in moves to Phase 2.' },
  { project: 'Enterprise onboarding', title: 'Northstar annual contract signed', kind: 'Completed', tool: 'Email', who: 'Customer Success', time: 'Yesterday', text: 'Signed contract received from Northstar.' }
];

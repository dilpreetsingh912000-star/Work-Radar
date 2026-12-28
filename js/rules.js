// The rules that sort work. No AI yet: these are fixed, explainable checks.
// A blocker is a teammate saying they are waiting, blocked or stuck,
// even if the ticket still says "In progress".
function findBlocker(item) {
  const msg = item.sources.find(s => TEAM.includes(s.who) && /\b(waiting (on|for)|blocked|stuck)\b/i.test(s.text));
  return msg ? { who: msg.who, hours: msg.ago, message: msg } : null;
}

function waitingHours(item) {
  const b = findBlocker(item);
  return Math.max(item.waiting || 0, b ? b.hours : 0);
}

// Urgent: due today or someone waiting over a day, and a customer is affected.
// To do today: anything else due within 2 days or waiting over a day.
// Everything else is not for today.
function timeReasons(item) {
  const r = [];
  if (item.due <= 48) r.push('it is due ' + item.dueText);
  if (waitingHours(item) > 24) r.push('someone has waited ' + ago(waitingHours(item)));
  return r;
}

function listOf(item) {
  const pressing = item.due <= 12 || waitingHours(item) > 24;
  if (pressing && item.customer) return 'urgent';
  if (timeReasons(item).length) return 'todo';
  return 'later';
}

function why(item) {
  const r = timeReasons(item);
  if (!r.length) return 'Nothing is due within 2 days and nobody has waited over a day.';
  const extra = listOf(item) === 'urgent' ? ' A customer is affected.' : '';
  return r.join(' and ').replace(/^./, c => c.toUpperCase()) + '.' + extra;
}
function ago(hours) {
  if (hours >= 48) return Math.floor(hours / 24) + ' days';
  if (hours >= 24) return 'over a day';
  return Math.round(hours) + ' hours';
}

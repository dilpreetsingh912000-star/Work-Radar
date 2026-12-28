const app = document.getElementById('app');
const modal = document.getElementById('modal');
const toast = document.getElementById('toast');
let offline = false;
let toastTimer;

const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const find = id => ITEMS.find(i => i.id === id);
const owner = i => Store.data.owner[i.id] || i.owner;
const LISTS = { urgent: 'Urgent', todo: 'To do today', later: 'Not for today' };
const open = () => ITEMS.filter(i => !Store.data.done[i.id] && !Store.data.snoozed[i.id]);
const blockers = () => ITEMS.filter(i => !Store.data.done[i.id] && findBlocker(i))
  .sort((a, b) => findBlocker(b).hours - findBlocker(a).hours);
const go = hash => { if (location.hash === hash) render(); else location.hash = hash; };

/* ---------- shared pieces ---------- */
function header(tab) {
  const tabs = [['brief', 'Morning Brief'], ['blocked', 'Blocked'], ['activity', 'Activity']];
  return `<header class="top"><div class="bar">
    <span class="brand"><span class="logo">&#9678;</span>WorkRadar</span>
    ${tabs.map(([k, n]) => `<a class="tab ${k === tab ? 'on' : ''}" href="#/${k}">${n}</a>`).join('')}
    <span class="spacer"></span>
    ${tab === 'activity' ? `<button class="btn" data-act="offline">${offline ? 'Go back online' : 'Simulate offline'}</button>` : ''}
    <div class="menu"><button class="btn" data-act="menu">Tools: 4 sample &#9662;</button>
      <div class="menu-panel" id="menu" hidden>
        <p>Slack, Jira, GitHub, Email<br><span class="hint">Made-up data, saved online. You are ${esc(Store.user)}.</span></p>
        <button class="btn" data-act="share">Copy team link</button>
        <button class="btn" data-act="reset">Reset the demo</button>
        <button class="btn" data-act="rename">Change name</button>
      </div></div>
  </div></header>`;
}

function itemRow(i) {
  const b = findBlocker(i);
  const notes = [owner(i), i.dueText];
  if (b) notes.push('blocked');
  if (Store.data.replied[i.id]) notes.push('replied');
  return `<a class="row" href="#/item/${i.id}"><span class="grow"><span class="title">${esc(i.short)}</span>
    <span class="meta">${esc(notes.join(' · '))}</span></span><span class="chev">&rsaquo;</span></a>`;
}

/* ---------- screens ---------- */
function welcome() {
  return `<main class="login"><form class="card" id="name-form">
    <span class="brand"><span class="logo">&#9678;</span>WorkRadar</span>
    <h2>Who are you?</h2>
    <label>Your name<input class="field" id="name" required maxlength="80" autocomplete="name" placeholder="Asha"></label>
    <button class="btn primary wide" type="submit">Continue</button>
    <p class="hint">No password. Your name is shown next to what you do, and is not checked. Use made-up data only.</p>
  </form></main>`;
}

function notice(title, text, retry) {
  return `<main class="login"><section class="card"><span class="brand"><span class="logo">&#9678;</span>WorkRadar</span>
    <h2>${title}</h2><p>${text}</p>${retry ? '<button class="btn primary wide" data-act="retry">Try again</button>' : ''}</section></main>`;
}
function brief() {
  const items = open();
  const inMeetings = i => MEETINGS.some(m => m.item === i.id);
  const inList = key => items.filter(i => listOf(i) === key && !inMeetings(i)).sort((a, b) => a.due - b.due);
  const urgent = inList('urgent'), todo = inList('todo'), later = inList('later');
  const people = blockers();
  const rows = list => `<div class="list">${list.map(itemRow).join('') || '<div class="empty">Nothing here.</div>'}</div>`;
  const handled = ITEMS.filter(i => Store.data.done[i.id] || Store.data.snoozed[i.id]);
  const since = [['5 tasks done', 'Jira'], ['3 pull requests merged', 'GitHub']];

  const projects = [...new Set(items.filter(i => i.project).map(i => i.project))].map(name => {
    const list = items.filter(i => i.project === name).sort((a, b) => a.due - b.due);
    const hot = list.filter(i => listOf(i) === 'urgent'), stuck = list.filter(i => findBlocker(i));
    return { name, top: hot[0] || stuck[0] || list[0], hot: hot.length, stuck: stuck.length };
  }).sort((a, b) => b.hot - a.hot || b.stuck - a.stuck);
  const meeting = (m, n) => {
    const inner = `<span class="grow"><span class="title">${esc(m.time)} · ${esc(m.title)}</span><span class="meta">${esc(m.note)}</span></span><span class="chev">&rsaquo;</span>`;
    return m.item ? `<a class="row" href="#/item/${m.item}">${inner}</a>` : `<button class="row" data-act="meeting" data-n="${n}">${inner}</button>`;
  };

  return header('brief') + `<main class="page">
    <h1>Good morning.</h1>
    <p class="sub"><span class="urgent-text">${urgent.length} urgent</span>, ${todo.length} to do,
      <a class="blocked-text" href="#/blocked">${people.length} ${people.length === 1 ? 'person' : 'people'} blocked</a>.</p>
    <div class="cols">
      <div class="stack">
        <section class="card urgent" data-list="urgent"><div class="eyebrow"><span>Urgent right now</span><span class="pill red">${urgent.length} items</span></div>
          ${rows(urgent)}<p class="hint" style="margin:12px 0 0">Urgent: due today or someone waiting over a day, and a customer is affected</p></section>
        <section class="card" data-list="meetings"><div class="eyebrow"><span>Meetings today</span><span class="count">${MEETINGS.length}</span></div>
          <div class="list">${MEETINGS.map(meeting).join('')}</div></section>
        <section class="card" data-list="todo"><div class="eyebrow"><span>Other tasks today</span><span class="count">${todo.length}</span></div>
          ${rows(todo)}<p class="hint" style="margin:12px 0 0">Should get done today</p></section>
        ${later.length ? `<details class="card" data-list="later"><summary class="eyebrow"><span>Not for today (${later.length})</span></summary>${rows(later)}</details>` : ''}
        ${handled.length ? `<section class="card"><div class="eyebrow"><span>Handled or snoozed</span><span class="count">${handled.length}</span></div>
          <div class="list">${handled.map(i => `<div class="row"><span class="grow"><span class="title">${esc(i.short)}</span>
          <span class="meta">${esc(Store.data.done[i.id] ? 'Done by ' + Store.data.done[i.id] : 'Snoozed until tomorrow by ' + Store.data.snoozed[i.id])}</span></span>
          <button class="link" data-act="restore" data-id="${i.id}">Bring back</button></div>`).join('')}</div></section>` : ''}
      </div>
      <div class="stack">
        <section class="card" data-list="projects"><div class="eyebrow"><span>Projects to focus on</span><span class="count">${projects.length}</span></div>
          <div class="list">${projects.map(p => `<a class="row" href="#/item/${p.top.id}"><span class="grow"><span class="title">${esc(p.name)}</span>
            <span class="meta">${p.hot} urgent · ${p.stuck} blocked · next: ${esc(p.top.short)}</span></span><span class="chev">&rsaquo;</span></a>`).join('') || '<div class="empty">Nothing needs focus.</div>'}</div></section>
        <section class="card blocked"><div class="eyebrow"><span>Blocked</span><a href="#/blocked">View all</a></div>
          <div class="list">${people.map(i => { const b = findBlocker(i); return `<a class="row" href="#/item/${i.id}"><span class="grow">
            <span class="title">${esc(b.who)}: ${esc(i.short)}</span><span class="meta">Waiting ${ago(b.hours)}</span></span><span class="chev">&rsaquo;</span></a>`; }).join('') || '<div class="empty">Nobody is blocked.</div>'}</div></section>
        <section class="card"><div class="eyebrow"><span>Since yesterday</span><a href="#/activity">Activity</a></div>
          <div class="list">${since.map(([text, tool]) => `<a class="row" href="#/activity"><span class="grow">${text}</span><span class="pill green">${tool}</span></a>`).join('')}</div></section>
      </div>
    </div></main>`;
}
function detail(i) {
  const g = listOf(i), b = findBlocker(i);
  return `<header class="top"><div class="bar"><a class="btn" href="#/brief" style="display:grid;place-items:center;text-decoration:none">&larr; Brief</a>
      <h3>Item detail</h3><span class="spacer"></span><span class="pill count">${i.id}</span></div></header>
    <main class="page narrow"><article class="card">
      <span class="pill ${g === 'urgent' ? 'red' : ''}">${LISTS[g]}</span> <span class="pill amber">Due: ${esc(i.dueText)}</span>
      ${b ? `<span class="pill">${esc(b.who)} blocked ${ago(b.hours)}</span>` : ''}
      <h2 style="margin-top:12px">${esc(i.title)}</h2>
      <div class="two">
        <div class="box amber"><div class="eyebrow">${g === 'urgent' ? 'Why it is urgent' : 'Why this?'}</div><p>${esc(why(i))}</p></div>
        <div class="box"><div class="eyebrow">What happened</div><p>${esc(i.happened)}</p>
          ${i.unblocker ? `<p style="margin-top:8px"><strong>Can unblock:</strong> ${esc(i.unblocker)}</p>` : ''}</div>
      </div>
      <div class="facts"><div><span>Owner</span><strong>${esc(owner(i))}</strong></div><div><span>Deadline</span><strong>${esc(i.dueText)}</strong></div>
        <div><span>Sources</span><strong>${esc(i.sources.map(s => s.tool).join(', '))}</strong></div></div>
      <div class="eyebrow">Source messages</div>
      ${i.sources.map((s, n) => `<div class="box source"><header><span>${esc(s.who)} in ${esc(s.where)}</span><time>${esc(s.time)}</time></header>
        <p>"${esc(s.text)}"</p><button class="link" data-act="source" data-id="${i.id}" data-n="${n}">Open in ${esc(s.tool)}</button></div>`).join('')}
      <div class="actions">
        <button class="btn primary" data-act="done" data-id="${i.id}">Done</button>
        <button class="btn" data-act="reply" data-id="${i.id}">Reply</button>
        ${b ? `<button class="btn iris" data-act="remind" data-id="${i.id}">Send reminder</button>` : ''}
        <button class="btn" data-act="assign" data-id="${i.id}">Assign</button>
        <button class="btn" data-act="snooze" data-id="${i.id}">Snooze</button>
      </div></article></main>`;
}

function blockedPage() {
  const list = blockers();
  return header('blocked') + `<main class="page narrow"><h1>Blocked</h1>
    <p class="sub">Who is stuck, what they are waiting for, and who can unblock them.</p>
    ${list.map((i, n) => { const b = findBlocker(i); return `<section class="card person ${n === 0 ? 'blocked' : ''}">
      <div><p><strong>${esc(b.who)}</strong> <span class="pill ${b.hours > 24 ? 'amber' : ''}">Waiting ${ago(b.hours)}</span></p>
        <p style="margin:8px 0">"${esc(b.message.text)}"</p>
        <p>Can unblock: <strong>${esc(i.unblocker)}</strong> · <a href="#/item/${i.id}">See ${i.id}</a></p></div>
      ${Store.data.reminded[i.id] ? '<span class="pill green">Reminder sent</span>' : `<button class="btn iris" data-act="remind" data-id="${i.id}">Send reminder</button>`}
    </section>`; }).join('') || '<section class="card">Nobody is blocked.</section>'}</main>`;
}

function activityPage() {
  const projects = [...new Set(ACTIVITY.map(a => a.project))];
  const body = offline
    ? `<section class="card"><h3>No internet, try again</h3><div class="actions"><button class="btn primary" data-act="offline">Try again</button></div></section>`
    : projects.map(p => { const list = ACTIVITY.filter(a => a.project === p); return `<h3 style="margin:24px 0 12px">${esc(p)} <span class="hint count">${list.length} updates</span></h3>
      <div class="list">${list.map(a => `<button class="row" data-act="activity" data-n="${ACTIVITY.indexOf(a)}"><span class="grow"><span class="title">${esc(a.title)}</span>
        <span class="meta">${esc(a.tool)} · ${esc(a.who)} · ${esc(a.time)}</span></span><span class="pill ${a.kind === 'Decided' ? '' : 'green'}">${a.kind}</span></button>`).join('')}</div>`; }).join('');
  return header('activity') + `<main class="page narrow"><h1>Activity</h1>
    <p class="sub">Completed, merged or decided since yesterday, grouped by project.</p>${body}</main>`;
}

/* ---------- router ---------- */
function render() {
  closeModal();
  const [page, id] = location.hash.replace('#/', '').split('/');
  if (Store.status === 'loading') { app.innerHTML = notice('Loading', 'Fetching your team board.'); return; }
  if (Store.status === 'nolink') { app.innerHTML = notice('Open your team link', 'This page needs the full link for your team, the one ending in a long code.'); return; }
  if (Store.status === 'badlink') { app.innerHTML = notice('This team link does not work', 'Check that you copied the whole link.'); return; }
  if (Store.status === 'offline') { app.innerHTML = notice('No internet, try again', 'The board could not be loaded. The online store may also be paused.', true); return; }
  if (!Store.user) { app.innerHTML = welcome(); return; }
  if (page === 'item' && find(id)) app.innerHTML = detail(find(id));
  else if (page === 'blocked') app.innerHTML = blockedPage();
  else if (page === 'activity') app.innerHTML = activityPage();
  else app.innerHTML = brief();
}

async function start() {
  Store.status = 'loading';
  render();
  await Store.load();
  render();
}

// Picks up what other people did, without disturbing an open pop-up.
async function catchUp() {
  if (Store.status !== 'ready' || modal.innerHTML) return;
  const before = JSON.stringify(Store.data);
  try { await Store.refresh(); } catch (e) { return; }
  if (!modal.innerHTML && JSON.stringify(Store.data) !== before) render();
}
/* ---------- pop-ups and messages ---------- */
function showModal(html) {
  modal.innerHTML = `<div class="overlay"><div class="card dialog" role="dialog" aria-modal="true">${html}</div></div>`;
  const first = modal.querySelector('textarea, select, button');
  if (first) first.focus();
}
function closeModal() { modal.innerHTML = ''; }

function say(text, undo) {
  clearTimeout(toastTimer);
  toast.innerHTML = `<div><span>${esc(text)}</span>${undo ? '<button class="link" id="undo">Undo</button>' : ''}</div>`;
  if (undo) document.getElementById('undo').onclick = async () => {
    toast.innerHTML = '';
    if (await save(...undo)) render();
  };
  toastTimer = setTimeout(() => { toast.innerHTML = ''; }, 6000);
}

async function save(action, id, detail) {
  try { await Store.add(action, id, detail); return true; }
  catch (e) { console.warn(e); say('Not saved. No internet, try again'); return false; }
}

// Saves a change, returns to the Morning Brief and offers Undo where it can be undone.
async function act(text, change, undo) {
  if (!await save(...change)) return;
  say(text, undo);
  go('#/brief');
}
function messageBox(i, kind) {
  const b = findBlocker(i);
  const to = kind === 'remind' ? i.unblocker.replace(/ \(.*\)/, '') : owner(i).replace(' (you)', '');
  const draft = kind === 'remind'
    ? `Hi ${to.replace('You, or ', '')}, ${b.who} has been waiting ${ago(b.hours)} on "${i.title}" (${i.id}). Could you help unblock this today? Thank you.`
    : `Hi, about "${i.title}" (${i.id}): `;
  showModal(`<h3>${kind === 'remind' ? 'Reminder to ' + esc(i.unblocker) : 'Reply about ' + esc(i.id)}</h3>
    <p class="hint">Suggested draft. Edit it as you like. Sending is pretend in this demo.</p>
    <textarea class="field" id="message" maxlength="2000">${esc(draft)}</textarea>
    <div class="actions" style="margin:0"><button class="btn primary" data-act="send-${kind}" data-id="${i.id}">Send</button>
      <button class="btn" data-act="copy">Copy</button><button class="btn" data-act="close">Cancel</button></div>`);
}

function sourceBox(title, meta, text) {
  showModal(`<h3>${esc(title)}</h3><p class="hint">${esc(meta)} · sample copy of the original</p><div class="box">"${esc(text)}"</div>
    <div><button class="btn" data-act="close">Close</button></div>`);
}

/* ---------- clicks ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) {
    const menu = document.getElementById('menu');
    if (menu && !e.target.closest('.menu')) menu.hidden = true;
    return;
  }
  const { act: name, id, n } = el.dataset;
  const i = id ? find(id) : null;
  switch (name) {
    case 'menu': { const m = document.getElementById('menu'); m.hidden = !m.hidden; break; }
    case 'retry': start(); break;
    case 'rename': Store.setName(''); render(); break;
    case 'share': {
      const box = document.createElement('input');
      box.value = location.href.split('#')[0] + '#board=' + Store.board;
      document.body.appendChild(box);
      box.select();
      const ok = document.execCommand('copy');
      box.remove();
      say(ok ? 'Team link copied' : 'Could not copy the link');
      break;
    }
    case 'reset': act('Demo reset for everyone on this board', ['reset']); break;
    case 'offline': offline = !offline; render(); break;
    case 'done': act(`Marked done: ${i.short}`, ['done', id], ['reopened', id]); break;
    case 'snooze': act(`Snoozed until tomorrow: ${i.short}`, ['snoozed', id], ['reopened', id]); break;
    case 'restore': save('reopened', id).then(ok => { if (ok) render(); }); break;
    case 'reply': case 'remind': messageBox(i, name); break;
    case 'send-reply': act('Reply sent (pretend)', ['replied', id, document.getElementById('message').value]); break;
    case 'send-remind':
      save('reminded', id, document.getElementById('message').value).then(ok => {
        if (!ok) return;
        say('Reminder sent (pretend)');
        if (location.hash.startsWith('#/item')) go('#/brief'); else render();
      });
      break;
    case 'assign':
      showModal(`<h3>Assign ${esc(i.id)}</h3><select class="field" id="assignee">${TEAM.map(t => `<option ${t === owner(i) ? 'selected' : ''}>${t}</option>`).join('')}</select>
        <div class="actions" style="margin:0"><button class="btn primary" data-act="do-assign" data-id="${id}">Assign</button><button class="btn" data-act="close">Cancel</button></div>`);
      break;
    case 'do-assign': { const who = document.getElementById('assignee').value; act(`Assigned to ${who}`, ['assigned', id, who], ['assigned', id, owner(i)]); break; }
    case 'source': { const s = i.sources[n]; sourceBox(`${s.tool} · ${s.where}`, `${s.who}, ${s.time}`, s.text); break; }
    case 'meeting': { const m = MEETINGS[n]; sourceBox(m.title, `Today, ${m.time}`, m.note); break; }
    case 'activity': { const a = ACTIVITY[n]; sourceBox(a.title, `${a.tool}, ${a.who}, ${a.time}`, a.text); break; }
    case 'copy': {
      const box = document.getElementById('message');
      box.select();
      const ok = document.execCommand('copy');
      say(ok ? 'Copied' : 'Press Ctrl+C to copy');
      break;
    }
    case 'close': closeModal(); break;
  }
});

document.addEventListener('submit', e => {
  if (e.target.id !== 'name-form') return;
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  if (!name) return;
  Store.setName(name);
  go('#/brief');
});

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
window.addEventListener('hashchange', () => {
  if (Store.readLink()) { start(); return; }
  render();
  window.scrollTo(0, 0);
  catchUp();
});
window.addEventListener('focus', catchUp);
Store.readLink();
start();

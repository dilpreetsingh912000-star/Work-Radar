// Loads the team board from the online store and saves what people do.
// The browser only remembers your name and which team link you opened.
let TEAM = [], ITEMS = [], MEETINGS = [], ACTIVITY = [];

const blank = () => ({ done: {}, snoozed: {}, owner: {}, replied: {}, reminded: {} });
const remember = {
  get(k) { try { return localStorage.getItem('workradar-' + k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('workradar-' + k, v); } catch (e) { /* private window */ } }
};

const Store = {
  data: blank(),
  board: remember.get('board'),
  user: remember.get('name'),
  status: 'loading',   // loading, ready, offline, badlink or nolink

  // A team link ends in #board=LONGCODE. Remember the code, then tidy the address.
  readLink() {
    const m = location.hash.match(/^#board=([A-Za-z0-9]+)/);
    if (!m) return false;
    this.board = m[1];
    remember.set('board', m[1]);
    history.replaceState(null, '', '#/brief');
    return true;
  },
  setName(name) { this.user = name; remember.set('name', name); },

  async call(path, body) {
    const headers = { apikey: ONLINE.publicKey, 'x-board-code': this.board };
    const options = { headers };
    if (body) {
      headers['Content-Type'] = 'application/json';
      headers.Prefer = 'return=minimal';
      options.method = 'POST';
      options.body = JSON.stringify(body);
    }
    const reply = await fetch(ONLINE.url + '/rest/v1/' + path, options);
    if (!reply.ok) throw new Error('Online store said ' + reply.status);
    return body ? null : reply.json();
  },

  async load() {
    if (!this.board) { this.status = 'nolink'; return; }
    try {
      const [boards, people, items, messages, meetings, updates] = await Promise.all([
        this.call('boards?select=team_name'),
        this.call('people?select=name'),
        this.call('items?select=*&order=position'),
        this.call('messages?select=*&order=item_id,position'),
        this.call('meetings?select=*&order=position'),
        this.call('updates?select=*&order=position')
      ]);
      if (!boards.length) { this.status = 'badlink'; return; }
      TEAM = people.map(p => p.name);
      ITEMS = items.map(i => ({
        ...i, dueText: i.due_text,
        sources: messages.filter(m => m.item_id === i.id)
          .map(m => ({ tool: m.tool, where: m.place, who: m.who, ago: m.ago, time: m.time_label, text: m.body }))
      }));
      MEETINGS = meetings.map(m => ({ time: m.time_label, title: m.title, note: m.note, item: m.item_id }));
      ACTIVITY = updates.map(u => ({ ...u, time: u.time_label, text: u.body }));
      await this.refresh();
      this.status = 'ready';
    } catch (e) {
      console.warn(e);
      this.status = 'offline';
    }
  },

  // The actions list is only ever added to. Replaying it gives the current state.
  async refresh() {
    const newest = await this.call('actions?select=*&order=id.desc&limit=1000');
    let data = blank();
    const today = new Date().toDateString();
    newest.reverse().forEach(a => {
      const id = a.item_id;
      if (a.action === 'reset') data = blank();
      else if (a.action === 'done') data.done[id] = a.name;
      else if (a.action === 'snoozed') { if (new Date(a.created_at).toDateString() === today) data.snoozed[id] = a.name; }
      else if (a.action === 'assigned') data.owner[id] = a.detail;
      else if (a.action === 'replied') data.replied[id] = a.detail || true;
      else if (a.action === 'reminded') data.reminded[id] = a.detail || true;
      else if (a.action === 'reopened') { delete data.done[id]; delete data.snoozed[id]; }
    });
    this.data = data;
  },

  async add(action, itemId, detail) {
    await this.call('actions', { board: this.board, item_id: itemId || null, action, detail: detail || null, name: this.user });
    await this.refresh();
  }
};

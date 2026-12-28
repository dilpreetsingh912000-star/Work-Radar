// Saves what the manager does in this browser (localStorage). An online store comes later.
const KEY = 'workradar-v1';
const blank = () => ({ user: null, done: {}, snoozed: {}, owner: {}, replied: {}, reminded: {} });

const Store = {
  data: blank(),
  load() {
    try { this.data = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); }
    catch (e) { this.data = blank(); }
  },
  save() {
    try { localStorage.setItem(KEY, JSON.stringify(this.data)); }
    catch (e) { console.warn('Could not save in this browser', e); }
  },
  reset() {
    const user = this.data.user;
    this.data = blank();
    this.data.user = user;
    this.save();
  }
};

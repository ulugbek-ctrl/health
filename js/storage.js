// ── storage.js ── LocalStorage yordamida ma'lumot saqlash

const KEYS = {
  VITALS: 'healthcare_vitals',
  REMINDERS: 'healthcare_reminders',
  USER: 'healthcare_user'
};

const Storage = {
  // VITALS
  getVitals() {
    try {
      return JSON.parse(localStorage.getItem(KEYS.VITALS)) || [];
    } catch { return []; }
  },

  saveVital(entry) {
    const vitals = this.getVitals();
    entry.id = Date.now();
    entry.date = new Date().toISOString();
    vitals.unshift(entry);
    localStorage.setItem(KEYS.VITALS, JSON.stringify(vitals));
    return entry;
  },

  deleteVital(id) {
    const vitals = this.getVitals().filter(v => v.id !== id);
    localStorage.setItem(KEYS.VITALS, JSON.stringify(vitals));
  },

  getLastVital() {
    const v = this.getVitals();
    return v.length > 0 ? v[0] : null;
  },

  getWeeklyVitals() {
    const vitals = this.getVitals();
    const now = Date.now();
    const week = 7 * 24 * 60 * 60 * 1000;
    return vitals.filter(v => now - new Date(v.date).getTime() < week).reverse();
  },

  // REMINDERS
  getReminders() {
    try {
      return JSON.parse(localStorage.getItem(KEYS.REMINDERS)) || [];
    } catch { return []; }
  },

  saveReminder(reminder) {
    const reminders = this.getReminders();
    reminder.id = Date.now();
    reminders.push(reminder);
    localStorage.setItem(KEYS.REMINDERS, JSON.stringify(reminders));
    return reminder;
  },

  deleteReminder(id) {
    const reminders = this.getReminders().filter(r => r.id !== id);
    localStorage.setItem(KEYS.REMINDERS, JSON.stringify(reminders));
  },

  // HEALTH SCORE
  calcHealthScore(vital) {
    if (!vital) return 0;
    let score = 100;
    if (vital.hr) {
      if (vital.hr < 60 || vital.hr > 100) score -= 10;
      if (vital.hr < 50 || vital.hr > 120) score -= 10;
    }
    if (vital.sys && vital.dia) {
      if (vital.sys > 140 || vital.dia > 90) score -= 15;
      if (vital.sys > 160 || vital.dia > 100) score -= 10;
    }
    if (vital.temp) {
      if (vital.temp > 37.5 || vital.temp < 36.0) score -= 10;
      if (vital.temp > 38.5 || vital.temp < 35.5) score -= 15;
    }
    if (vital.sleep) {
      if (vital.sleep < 6 || vital.sleep > 10) score -= 8;
      if (vital.sleep < 4) score -= 10;
    }
    return Math.max(0, score);
  },

  getVitalStatus(vital) {
    if (!vital) return { label: 'Ma\'lumot yo\'q', cls: '' };
    const score = this.calcHealthScore(vital);
    if (score >= 80) return { label: 'Yaxshi', cls: 'good' };
    if (score >= 60) return { label: 'O\'rtacha', cls: 'warn' };
    return { label: 'E\'tibor bering', cls: 'bad' };
  }
};

// Toast notification
function showToast(msg, type = 'success') {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.id = 'global-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = `toast ${type}`;
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => toast.classList.remove('show'), 2800);
}

function formatDate(isoStr) {
  const d = new Date(isoStr);
  return d.toLocaleDateString('uz-UZ', { day: '2-digit', month: '2-digit', year: 'numeric' }) +
    ' ' + d.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
}

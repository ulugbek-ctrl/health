// ── dashboard.js ── Dashboard sahifasi logikasi

function saveVitals() {
  const hr = parseFloat(document.getElementById('input-hr').value);
  const sys = parseFloat(document.getElementById('input-sys').value);
  const dia = parseFloat(document.getElementById('input-dia').value);
  const temp = parseFloat(document.getElementById('input-temp').value);
  const sleep = parseFloat(document.getElementById('input-sleep').value);

  if (!hr && !sys && !temp && !sleep) {
    showToast('Kamida bitta ma\'lumot kiriting!', 'error');
    return;
  }

  const entry = {};
  if (hr) entry.hr = hr;
  if (sys) entry.sys = sys;
  if (dia) entry.dia = dia;
  if (temp) entry.temp = temp;
  if (sleep) entry.sleep = sleep;

  Storage.saveVital(entry);
  loadDashboard();
  renderMainChart(currentChartType);

  // Clear inputs
  ['input-hr','input-sys','input-dia','input-temp','input-sleep'].forEach(id => {
    document.getElementById(id).value = '';
  });

  showToast('✓ Ma\'lumot saqlandi!', 'success');
}

function loadDashboard() {
  const last = Storage.getLastVital();
  if (last) {
    document.getElementById('heart-rate').innerHTML = last.hr ? `${last.hr} <span>bpm</span>` : `— <span>bpm</span>`;
    document.getElementById('blood-pressure').innerHTML = (last.sys && last.dia)
      ? `${last.sys}/${last.dia} <span>mmHg</span>`
      : `— <span>mmHg</span>`;
    document.getElementById('temperature').innerHTML = last.temp ? `${last.temp} <span>°C</span>` : `— <span>°C</span>`;
    document.getElementById('sleep-hours').innerHTML = last.sleep ? `${last.sleep} <span>soat</span>` : `— <span>soat</span>`;

    const score = Storage.calcHealthScore(last);
    document.getElementById('health-score').textContent = score;
  }

  loadRecentTable();
}

function loadRecentTable() {
  const tbody = document.getElementById('recent-body');
  if (!tbody) return;
  const vitals = Storage.getVitals().slice(0, 8);

  if (vitals.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-row">Hali ma\'lumot kiritilmagan</td></tr>';
    return;
  }

  tbody.innerHTML = vitals.map(v => {
    const status = Storage.getVitalStatus(v);
    return `<tr>
      <td>${formatDate(v.date)}</td>
      <td>${v.hr || '—'}</td>
      <td>${v.sys && v.dia ? v.sys + '/' + v.dia : '—'}</td>
      <td>${v.temp || '—'}</td>
      <td>${v.sleep || '—'}</td>
      <td><span class="badge ${status.cls}">${status.label}</span></td>
    </tr>`;
  }).join('');
}

// Init
window.addEventListener('DOMContentLoaded', () => {
  loadDashboard();
  // Chart loads after Chart.js CDN
  setTimeout(() => renderMainChart('hr'), 300);
});

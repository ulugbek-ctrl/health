// ── chart-setup.js ── Chart.js sozlamalari

let mainChartInstance = null;
let currentChartType = 'hr';

function buildChartData(type) {
  const weekly = Storage.getWeeklyVitals();
  const labels = weekly.map(v => {
    const d = new Date(v.date);
    return d.toLocaleDateString('uz-UZ', { month: 'short', day: 'numeric' });
  });

  const datasets = {
    hr: {
      label: 'Yurak urishi (bpm)',
      data: weekly.map(v => v.hr || null),
      borderColor: '#ef4444',
      backgroundColor: 'rgba(239,68,68,0.08)',
      fill: true,
    },
    bp: {
      label: 'Sistolik bosim (mmHg)',
      data: weekly.map(v => v.sys || null),
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59,130,246,0.08)',
      fill: true,
    },
    sleep: {
      label: 'Uyqu (soat)',
      data: weekly.map(v => v.sleep || null),
      borderColor: '#8b5cf6',
      backgroundColor: 'rgba(139,92,246,0.08)',
      fill: true,
    }
  };

  return { labels, dataset: datasets[type] };
}

function renderMainChart(type = 'hr') {
  const canvas = document.getElementById('mainChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const { labels, dataset } = buildChartData(type);

  if (mainChartInstance) mainChartInstance.destroy();

  mainChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels.length ? labels : ['D', 'S', 'Ch', 'P', 'J', 'Sh', 'Ya'],
      datasets: [{
        ...dataset,
        data: dataset.data.length ? dataset.data : [],
        tension: 0.4,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: dataset.borderColor,
        borderWidth: 2.5,
      }]
    },
    options: {
      responsive: true,
      interaction: { intersect: false, mode: 'index' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1a1d2e',
          titleFont: { size: 12, family: 'Plus Jakarta Sans' },
          bodyFont: { size: 13, family: 'Plus Jakarta Sans', weight: '600' },
          padding: 10,
          cornerRadius: 8,
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { font: { size: 11, family: 'Plus Jakarta Sans' }, color: '#9ca3af' }
        },
        y: {
          grid: { color: '#f0f2f8' },
          ticks: { font: { size: 11, family: 'Plus Jakarta Sans' }, color: '#9ca3af' }
        }
      }
    }
  });
}

function switchChart(type) {
  currentChartType = type;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  renderMainChart(type);
}

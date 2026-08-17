// chart-config.js - Konfigurasi Grafik 3-Phase (Maksimal 100 Baris)
const ctx = document.getElementById('adcChart').getContext('2d');
const maxPoints = 12;

const adcChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: [],
        datasets: [
            { label: 'Phase R', borderColor: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.05)', data: [], tension: 0.3, borderWidth: 2, pointRadius: 1, fill: true },
            { label: 'Phase S', borderColor: '#fbbf24', backgroundColor: 'rgba(251, 191, 36, 0.05)', data: [], tension: 0.3, borderWidth: 2, pointRadius: 1, fill: true },
            { label: 'Phase T', borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.05)', data: [], tension: 0.3, borderWidth: 2, pointRadius: 1, fill: true }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11, weight: '600' } } } },
        scales: {
            x: { grid: { color: '#334155' }, ticks: { color: '#64748b', font: { size: 10 } } },
            y: { min: 0, max: 4095, grid: { color: '#334155' }, ticks: { color: '#64748b', font: { size: 10 } } }
        }
    }
});

function updateGrafik(r, s, t, time) {
    if (adcChart.data.labels.length >= maxPoints) {
        adcChart.data.labels.shift();
        adcChart.data.datasets[0].data.shift(); // 🛠️ FIX INDEX ARRAY AGAR JALAN ANTI-CRASH
        adcChart.data.datasets[1].data.shift();
        adcChart.data.datasets[2].data.shift();
    }
    adcChart.data.labels.push(time);
    adcChart.data.datasets[0].data.push(r);
    adcChart.data.datasets[1].data.push(s);
    adcChart.data.datasets[2].data.push(t);
    adcChart.update('none');
}

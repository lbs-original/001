/* ═══════════════════════════════════════════
   ACERTIK · PORTAL DO CLIENTE · APP LOGIC
   ───────────────────────────────────────────
   Renderiza o dashboard a partir de window.ACERTIK_DB.
   Quando a integração com o banco for feita, basta
   substituir a chamada getClientById() por um fetch
   à API — o restante do código permanece igual.
═══════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── Guarda de sessão ───────────────────────
  const clientId = sessionStorage.getItem('acertik_client_id');
  if (!clientId) {
    window.location.replace('index.html');
    return;
  }

  const client = window.ACERTIK_DB.getClientById(clientId);
  if (!client) {
    sessionStorage.removeItem('acertik_client_id');
    window.location.replace('index.html');
    return;
  }

  const fmt = window.ACERTIK_FMT;

  // ─── Paleta compartilhada com styles.css ────
  const palette = {
    accent: '#3ecf8e',
    accentDim: '#2a9b66',
    accentGlow: 'rgba(62, 207, 142, 0.14)',
    warm: '#d4a853',
    text: '#e8ede9',
    textSoft: '#9bada3',
    textMuted: '#6b8078',
    border: 'rgba(255, 255, 255, 0.06)',
    grid: 'rgba(255, 255, 255, 0.04)'
  };

  // ─── Configuração global Chart.js ───────────
  Chart.defaults.font.family = "'Libre Franklin', 'Helvetica Neue', sans-serif";
  Chart.defaults.font.size = 11.5;
  Chart.defaults.color = palette.textSoft;
  Chart.defaults.borderColor = palette.grid;
  Chart.defaults.plugins.legend.labels.color = palette.textSoft;
  Chart.defaults.plugins.tooltip.backgroundColor = '#111916';
  Chart.defaults.plugins.tooltip.titleColor = palette.text;
  Chart.defaults.plugins.tooltip.bodyColor = palette.textSoft;
  Chart.defaults.plugins.tooltip.borderColor = palette.accentDim;
  Chart.defaults.plugins.tooltip.borderWidth = 1;
  Chart.defaults.plugins.tooltip.padding = 12;
  Chart.defaults.plugins.tooltip.cornerRadius = 8;
  Chart.defaults.plugins.tooltip.displayColors = false;
  Chart.defaults.animation.duration = 900;
  Chart.defaults.animation.easing = 'easeOutCubic';

  // ─── Ícones SVG (pequenos) ──────────────────
  const icons = {
    savings: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
    credits: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path></svg>',
    shield: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"></path><path d="m9 12 2 2 4-4"></path></svg>',
    calendar: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>'
  };

  // ─── Header · sidebar ───────────────────────
  function initialsFor(name) {
    return name
      .replace(/ltda|s\.a\.|me|ss/gi, '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(w => w.charAt(0).toUpperCase())
      .join('');
  }

  document.getElementById('user-avatar').textContent = initialsFor(client.shortName);
  document.getElementById('user-name').textContent = client.shortName;
  document.getElementById('user-role').textContent = client.regime;
  document.getElementById('client-short').textContent = client.shortName;
  document.getElementById('period-pill').textContent = 'Período · ' + client.period;
  document.getElementById('regime-pill').textContent = 'Regime · ' + client.regime;
  document.title = 'Acertik · ' + client.shortName;

  // ─── KPI cards ──────────────────────────────
  function trendBadge(trend) {
    if (trend > 0) return '<span class="trend-badge trend-up">&uarr; ' + fmt.signedPercent(trend) + '</span>';
    if (trend < 0) return '<span class="trend-badge trend-down">&darr; ' + Math.abs(trend) + '%</span>';
    return '<span class="trend-badge trend-flat">= 0%</span>';
  }

  function formatKpiValue(k) {
    if (k.format === 'currency') return fmt.currency(k.value);
    if (k.format === 'percent')  return fmt.percent(k.value);
    return k.value;
  }

  function kpiHtml(k) {
    const icon = icons[k.icon] || '';
    const iconClass = k.variant ? ('kpi-icon ' + k.variant) : 'kpi-icon';
    const mainValue = formatKpiValue(k);
    const sub = k.subvalue
      ? '<span class="kpi-trend"><span class="trend-badge trend-up">' + k.subvalue + '</span></span>'
      : '<span class="kpi-trend">' + trendBadge(k.trend) + ' ' + k.trendLabel + '</span>';
    return (
      '<div class="kpi-card">' +
        '<div class="kpi-head">' +
          '<div class="kpi-label">' + k.label + '</div>' +
          '<div class="' + iconClass + '">' + icon + '</div>' +
        '</div>' +
        '<div class="kpi-value">' + mainValue + '</div>' +
        sub +
      '</div>'
    );
  }

  const kpiGrid = document.getElementById('kpi-grid');
  kpiGrid.innerHTML = Object.values(client.kpis).map(kpiHtml).join('');

  // ─── Obrigações (tabela) ────────────────────
  const statusLabels = {
    ok:    ['ok',    'Em dia'],
    warn:  ['warn',  'Próximo'],
    alert: ['alert', 'Urgente'],
    info:  ['info',  'Planejado']
  };

  const obligationsBody = document.getElementById('obligations-body');
  obligationsBody.innerHTML = client.obligations.map(o => {
    const [cls, label] = statusLabels[o.status] || ['info', o.status];
    return (
      '<tr>' +
        '<td><strong>' + o.date + '</strong></td>' +
        '<td>' + o.name + '</td>' +
        '<td>' + o.period + '</td>' +
        '<td><span class="tag ' + cls + '">' + label + '</span></td>' +
      '</tr>'
    );
  }).join('');

  // ─── Oportunidades ──────────────────────────
  const opportunitiesList = document.getElementById('opportunities-list');
  if (client.opportunities && client.opportunities.length) {
    opportunitiesList.innerHTML = client.opportunities.map(o => (
      '<li class="opp-item">' +
        '<div class="opp-marker">' + o.marker + '</div>' +
        '<div>' +
          '<h4>' + o.title + '</h4>' +
          '<p>' + o.desc + '</p>' +
          '<span class="opp-value">' + o.value + '</span>' +
        '</div>' +
      '</li>'
    )).join('');
  } else {
    opportunitiesList.innerHTML = '<li class="empty-note">Nenhuma oportunidade identificada no momento.</li>';
  }

  // ─── Histórico (timeline) ──────────────────
  const timelineList = document.getElementById('timeline-list');
  timelineList.innerHTML = client.timeline.map(t => (
    '<li>' +
      '<div class="timeline-date">' + t.date + '</div>' +
      '<div class="timeline-title">' + t.title + '</div>' +
      '<div class="timeline-desc">' + t.desc + '</div>' +
    '</li>'
  )).join('');

  // ═══════════════════════════════════════════
  // CHARTS
  // ═══════════════════════════════════════════

  // Gradiente vertical utilitário
  function makeGradient(ctx, colorTop, colorBottom) {
    const g = ctx.createLinearGradient(0, 0, 0, 320);
    g.addColorStop(0, colorTop);
    g.addColorStop(1, colorBottom);
    return g;
  }

  // ─── 1. Carga tributária mensal (line) ─────
  (function () {
    const canvas = document.getElementById('chart-burden');
    const ctx = canvas.getContext('2d');
    const gradient = makeGradient(ctx, 'rgba(62, 207, 142, 0.28)', 'rgba(62, 207, 142, 0)');

    new Chart(canvas, {
      type: 'line',
      data: {
        labels: client.taxBurden.months,
        datasets: [{
          label: 'Carga tributária',
          data: client.taxBurden.values,
          borderColor: palette.accent,
          backgroundColor: gradient,
          borderWidth: 2.2,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: palette.accent,
          pointHoverBorderColor: '#0a0f0d',
          pointHoverBorderWidth: 2,
          tension: 0.35,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => 'Carga: ' + fmt.currencyFull(ctx.parsed.y)
            }
          }
        },
        scales: {
          x: {
            grid: { display: false, drawBorder: false },
            ticks: { color: palette.textMuted }
          },
          y: {
            grid: { color: palette.grid, drawBorder: false },
            ticks: {
              color: palette.textMuted,
              callback: v => fmt.currency(v)
            }
          }
        }
      }
    });
  })();

  // ─── 2. Composição tributária (doughnut) ───
  (function () {
    const canvas = document.getElementById('chart-composition');
    new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: client.taxComposition.map(t => t.label),
        datasets: [{
          data: client.taxComposition.map(t => t.value),
          backgroundColor: client.taxComposition.map(t => t.color),
          borderColor: '#111916',
          borderWidth: 3,
          hoverOffset: 10
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 10,
              boxHeight: 10,
              padding: 14,
              usePointStyle: true,
              pointStyle: 'circle'
            }
          },
          tooltip: {
            callbacks: {
              label: ctx => ctx.label + ': ' + ctx.parsed + '%'
            }
          }
        }
      }
    });
  })();

  // ─── 3. Economia acumulada (bars) ──────────
  (function () {
    const canvas = document.getElementById('chart-savings');
    const ctx = canvas.getContext('2d');
    const gradient = makeGradient(ctx, 'rgba(62, 207, 142, 0.95)', 'rgba(62, 207, 142, 0.45)');

    new Chart(canvas, {
      type: 'bar',
      data: {
        labels: client.savingsMonthly.months,
        datasets: [{
          label: 'Economia',
          data: client.savingsMonthly.values,
          backgroundColor: gradient,
          borderRadius: 6,
          borderSkipped: false,
          maxBarThickness: 28
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => 'Economia: ' + fmt.currencyFull(ctx.parsed.y)
            }
          }
        },
        scales: {
          x: {
            grid: { display: false, drawBorder: false },
            ticks: { color: palette.textMuted }
          },
          y: {
            grid: { color: palette.grid, drawBorder: false },
            ticks: {
              color: palette.textMuted,
              callback: v => fmt.currency(v)
            }
          }
        }
      }
    });
  })();

  // ─── 4. Créditos a recuperar (horizontal bars) ─
  (function () {
    const canvas = document.getElementById('chart-credits');
    new Chart(canvas, {
      type: 'bar',
      data: {
        labels: client.creditRecovery.map(c => c.label),
        datasets: [{
          data: client.creditRecovery.map(c => c.value),
          backgroundColor: [
            'rgba(62, 207, 142, 0.85)',
            'rgba(62, 207, 142, 0.70)',
            'rgba(62, 207, 142, 0.55)',
            'rgba(62, 207, 142, 0.40)',
            'rgba(62, 207, 142, 0.30)'
          ],
          borderRadius: 6,
          borderSkipped: false,
          maxBarThickness: 22
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => fmt.currencyFull(ctx.parsed.x)
            }
          }
        },
        scales: {
          x: {
            grid: { color: palette.grid, drawBorder: false },
            ticks: {
              color: palette.textMuted,
              callback: v => fmt.currency(v)
            }
          },
          y: {
            grid: { display: false, drawBorder: false },
            ticks: { color: palette.textSoft }
          }
        }
      }
    });
  })();

  // ─── Navegação interna suave ────────────────
  document.querySelectorAll('.sidebar-nav a[data-section]').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const id = this.getAttribute('data-section');
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.querySelectorAll('.sidebar-nav a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');
      }
    });
  });

  // ─── Logout ─────────────────────────────────
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      sessionStorage.removeItem('acertik_client_id');
      window.location.href = 'index.html';
    });
  }
})();

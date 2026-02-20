(function () {

  var sidebar     = document.getElementById('sidebar');
  var overlay     = document.getElementById('overlay');
  var mainWrapper = document.getElementById('mainWrapper');
  var menuToggle  = document.getElementById('menuToggle');

  function isMobile() { return window.innerWidth <= 768; }

  function openMobile() {
    sidebar.classList.add('mobile-open');
    overlay.classList.add('active');
  }
  function closeMobile() {
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('active');
  }
  function collapseDesktop() {
    sidebar.classList.add('collapsed');
    mainWrapper.classList.add('expanded');
  }
  function expandDesktop() {
    sidebar.classList.remove('collapsed');
    mainWrapper.classList.remove('expanded');
  }

  menuToggle.addEventListener('click', function () {
    if (isMobile()) {
      sidebar.classList.contains('mobile-open') ? closeMobile() : openMobile();
    } else {
      sidebar.classList.contains('collapsed') ? expandDesktop() : collapseDesktop();
    }
  });

  document.getElementById('sidebarCloseBtn').addEventListener('click', function () {
    if (isMobile()) { closeMobile(); } else { collapseDesktop(); }
  });

  overlay.addEventListener('click', closeMobile);

  window.addEventListener('resize', function () {
    if (!isMobile()) {
      closeMobile();
    }
  });

  window.toggleDropdown = function (el) {
    var dropdown = el.nextElementSibling;
    var isOpen = dropdown.classList.contains('open');
    document.querySelectorAll('.dropdown.open').forEach(function (d) { d.classList.remove('open'); });
    document.querySelectorAll('.nav-item.open').forEach(function (n) { n.classList.remove('open'); });
    if (!isOpen) {
      dropdown.classList.add('open');
      el.classList.add('open');
    }
  };

  window.setSubActive = function (el) {
    document.querySelectorAll('.dropdown-item.active').forEach(function (d) { d.classList.remove('active'); });
    el.classList.add('active');
  };

  document.addEventListener('DOMContentLoaded', function () {
    var nav    = document.body.dataset.nav;
    var subnav = document.body.dataset.subnav;

    if (nav) {
      var navEl = document.querySelector('.nav-item[data-nav-id="' + nav + '"]');
      if (navEl) {
        navEl.classList.add('active');
        var dd = navEl.nextElementSibling;
        if (dd && dd.classList.contains('dropdown')) {
          dd.classList.add('open');
          navEl.classList.add('open');
        }
      }
    }
    if (subnav) {
      var subEl = document.querySelector('.dropdown-item[href="' + subnav + '"]');
      if (subEl) subEl.classList.add('active');
    }

    var dateEl = document.getElementById('currentDate');
    if (dateEl) {
      dateEl.textContent = new Date().toLocaleDateString('en-IN', {
        weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
      });
    }

    initCharts();
  });

  function initCharts() {
    var monthly = {
      labels: ['Aug','Sep','Oct','Nov','Dec','Jan','Feb'],
      scores: [72,75,68,81,79,85,88],
      participation: [180,210,195,230,215,248,260]
    };
    var weekly = {
      labels: ['Mon','Tue','Wed','Thu','Fri','Sat'],
      scores: [70,83,76,90,85,88],
      participation: [45,60,52,70,65,38]
    };

    var perfCanvas = document.getElementById('performanceChart');
    if (!perfCanvas) return;

    var perfChart = new Chart(perfCanvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels: monthly.labels,
        datasets: [
          {
            label: 'Avg Score (%)',
            data: monthly.scores,
            backgroundColor: 'rgba(67,97,238,0.75)',
            borderRadius: 6,
            yAxisID: 'y'
          },
          {
            label: 'Participation',
            data: monthly.participation,
            type: 'line',
            borderColor: '#10b981',
            backgroundColor: 'rgba(16,185,129,0.08)',
            tension: 0.4,
            fill: true,
            pointRadius: 4,
            pointBackgroundColor: '#10b981',
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { labels: { color: '#4a5568', font: { size: 12 } } } },
        scales: {
          x: { ticks: { color: '#8a94a6' }, grid: { color: 'rgba(67,97,238,0.06)' } },
          y: {
            ticks: { color: '#8a94a6' },
            grid: { color: 'rgba(67,97,238,0.06)' },
            title: { display: true, text: 'Score %', color: '#8a94a6' }
          },
          y1: {
            position: 'right',
            ticks: { color: '#8a94a6' },
            grid: { drawOnChartArea: false },
            title: { display: true, text: 'Students', color: '#8a94a6' }
          }
        }
      }
    });

    function switchChart(data, activeBtn, inactiveBtn) {
      document.getElementById(activeBtn).classList.add('active');
      document.getElementById(inactiveBtn).classList.remove('active');
      perfChart.data.labels = data.labels;
      perfChart.data.datasets[0].data = data.scores;
      perfChart.data.datasets[1].data = data.participation;
      perfChart.update();
    }

    var btnM = document.getElementById('btnMonthly');
    var btnW = document.getElementById('btnWeekly');
    if (btnM) btnM.addEventListener('click', function () { switchChart(monthly, 'btnMonthly', 'btnWeekly'); });
    if (btnW) btnW.addEventListener('click', function () { switchChart(weekly, 'btnWeekly', 'btnMonthly'); });

    var subColors = ['#4361ee','#8b5cf6','#10b981','#f59e0b','#ef4444'];
    var subLabels = ['Mathematics','Physics','Chemistry','CS','Biology'];
    var subData   = [1200,980,860,1050,730];

    var subCanvas = document.getElementById('subjectChart');
    if (!subCanvas) return;

    new Chart(subCanvas.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: subLabels,
        datasets: [{
          data: subData,
          backgroundColor: subColors,
          borderWidth: 3,
          borderColor: '#ffffff',
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: function (ctx) { return ' ' + ctx.label + ': ' + ctx.parsed + ' Qs'; } } }
        },
        cutout: '68%'
      }
    });

    var legend = document.getElementById('doughnutLegend');
    if (legend) {
      subLabels.forEach(function (l, i) {
        legend.innerHTML += '<span class="dl-item"><span class="dl-dot" style="background:' + subColors[i] + '"></span>' + l + '</span>';
      });
    }
  }

})();

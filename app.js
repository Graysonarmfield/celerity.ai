/* ════════════════════════════════════════
   CELERITY.AI — App Logic
   Charts, Animations, Navigation
   ════════════════════════════════════════ */

(function () {
  'use strict';

  // ── PALETTE (bright theme) ──
  const ACCENT = '#6C63FF';
  const ACCENT2 = '#00C8FF';
  const ACCENT3 = '#FF6B8A';
  const ACCENT4 = '#00D4A0';
  const TEXT = '#1C1C3A';
  const TEXT_MUTED = '#5C5A7A';
  const BORDER = 'rgba(140,130,180,0.12)';
  const GRID = 'rgba(140,130,180,0.08)';

  // ── NAVIGATION ──
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  let lastScrollY = 0;

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;
    if (currentY > 80) {
      nav.classList.toggle('hidden', currentY > lastScrollY && currentY > 300);
    } else {
      nav.classList.remove('hidden');
    }
    lastScrollY = currentY;
  });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ── SCROLL ANIMATIONS (Intersection Observer) ──
  const fadeEls = document.querySelectorAll('.fade-in');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 50);
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  fadeEls.forEach(el => fadeObserver.observe(el));

  // ── NUMBER COUNTER ──
  function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count);
          const duration = 1200;
          const start = performance.now();
          function tick(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(target * ease).toLocaleString();
            if (progress < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.3 });
    counters.forEach(c => counterObserver.observe(c));
  }
  animateCounters();

  // ── CHART.JS DEFAULTS (bright theme) ──
  Chart.defaults.color = TEXT_MUTED;
  Chart.defaults.borderColor = GRID;
  Chart.defaults.font.family = "'General Sans', sans-serif";
  Chart.defaults.font.size = 12;
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.pointStyleWidth = 10;
  Chart.defaults.plugins.legend.labels.padding = 16;
  Chart.defaults.responsive = true;
  Chart.defaults.maintainAspectRatio = false;

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  // ── Lazy-init charts on scroll ──
  const chartObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { initCharts(); chartObs.disconnect(); }
    });
  }, { threshold: 0.05 });
  const numSection = document.getElementById('numbers');
  if (numSection) chartObs.observe(numSection);

  const csObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { initCaseStudyCharts(); csObs.disconnect(); }
    });
  }, { threshold: 0.03 });
  const csSection = document.getElementById('case-studies');
  if (csSection) csObs.observe(csSection);

  function initCharts() {
    // Chart 1 — Line: Outreach Activity
    new Chart(document.getElementById('chart1'), {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          { label: 'Emails Sent', data: [180,320,450,680,920,1200], borderColor: ACCENT, backgroundColor: 'rgba(108,99,255,0.08)', fill: true, tension: 0.4, pointRadius: 3, pointBackgroundColor: ACCENT },
          { label: 'Leads Qualified', data: [60,120,180,280,390,520], borderColor: ACCENT2, backgroundColor: 'rgba(0,200,255,0.06)', fill: true, tension: 0.4, pointRadius: 3, pointBackgroundColor: ACCENT2 },
          { label: 'Replies Received', data: [18,38,62,95,148,196], borderColor: ACCENT4, tension: 0.4, pointRadius: 3, pointBackgroundColor: ACCENT4 },
          { label: 'Meetings Booked', data: [2,5,9,14,22,31], borderColor: ACCENT3, tension: 0.4, pointRadius: 3, pointBackgroundColor: ACCENT3 },
        ],
      },
      options: { scales: { y: { grid: { color: GRID } }, x: { grid: { display: false } } }, plugins: { legend: { position: 'bottom' } }, animation: { duration: 800, easing: 'easeOutQuart' } },
    });

    // Chart 2 — Radar: Skills
    new Chart(document.getElementById('chart2'), {
      type: 'radar',
      data: {
        labels: ['AI/ML','Python','Sales','Web Dev','Outbound','Strategy'],
        datasets: [
          { label: 'Current', data: [90,80,88,85,92,87], borderColor: ACCENT, backgroundColor: 'rgba(108,99,255,0.1)', pointBackgroundColor: ACCENT, pointRadius: 4, borderWidth: 2 },
          { label: 'Target', data: [95,90,95,90,95,95], borderColor: ACCENT2, backgroundColor: 'rgba(0,200,255,0.05)', pointBackgroundColor: ACCENT2, pointRadius: 3, borderWidth: 1.5, borderDash: [4,4] },
        ],
      },
      options: { scales: { r: { beginAtZero: true, max: 100, grid: { color: GRID }, angleLines: { color: GRID }, pointLabels: { color: TEXT_MUTED, font: { size: 11 } }, ticks: { display: false } } }, plugins: { legend: { position: 'bottom' } }, animation: { duration: 800 } },
    });

    // Chart 3 — Bar: Monthly Performance
    new Chart(document.getElementById('chart3'), {
      type: 'bar',
      data: {
        labels: months,
        datasets: [
          { label: 'Contacts Added', data: [45,80,110,160,220,290], backgroundColor: 'rgba(108,99,255,0.65)', borderRadius: 6 },
          { label: 'Emails Sent', data: [180,320,450,680,920,1200], backgroundColor: 'rgba(0,200,255,0.5)', borderRadius: 6 },
          { label: 'Positive Responses', data: [8,18,32,52,82,116], backgroundColor: 'rgba(0,212,160,0.5)', borderRadius: 6 },
        ],
      },
      options: { scales: { y: { grid: { color: GRID } }, x: { grid: { display: false } } }, plugins: { legend: { position: 'bottom' } }, animation: { duration: 800 } },
    });

    // Chart 4 — Doughnut: Channel Breakdown
    new Chart(document.getElementById('chart4'), {
      type: 'doughnut',
      data: {
        labels: ['Cold Email','LinkedIn','Referral','Inbound'],
        datasets: [{ data: [52,24,14,10], backgroundColor: [ACCENT, ACCENT2, ACCENT4, ACCENT3], borderWidth: 0, borderRadius: 6 }],
      },
      options: { cutout: '65%', plugins: { legend: { position: 'bottom' } }, animation: { duration: 800 } },
    });
  }

  function initCaseStudyCharts() {
    // CS1: Reply Rate
    new Chart(document.getElementById('cs1chart1'), {
      type: 'line',
      data: {
        labels: ['2019','2020','2021','2022','2023','2024'],
        datasets: [
          { label: 'Industry Average', data: [8.1,6.4,4.8,3.5,2.6,1.9], borderColor: ACCENT3, backgroundColor: 'rgba(255,107,138,0.06)', fill: true, tension: 0.4, pointRadius: 3 },
          { label: 'AI-Personalized', data: [7.2,7.8,8.1,8.6,9.2,9.8], borderColor: ACCENT, backgroundColor: 'rgba(108,99,255,0.06)', fill: true, tension: 0.4, pointRadius: 3 },
        ],
      },
      options: { scales: { y: { grid: { color: GRID }, ticks: { callback: v => v+'%' } }, x: { grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { boxWidth: 8 } } }, animation: { duration: 600 } },
    });

    // CS1: SDR Time
    new Chart(document.getElementById('cs1chart2'), {
      type: 'bar',
      data: {
        labels: ['Prospecting','Writing Copy','Follow-up','Selling'],
        datasets: [
          { label: 'Manual SDR', data: [65,20,10,5], backgroundColor: 'rgba(255,107,138,0.55)', borderRadius: 4 },
          { label: 'AI-Assisted', data: [12,5,3,80], backgroundColor: 'rgba(108,99,255,0.55)', borderRadius: 4 },
        ],
      },
      options: { indexAxis: 'y', scales: { x: { grid: { color: GRID }, ticks: { callback: v => v+'%' } }, y: { grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { boxWidth: 8 } } }, animation: { duration: 600 } },
    });

    // CS2: Email Landing
    new Chart(document.getElementById('cs2chart1'), {
      type: 'doughnut',
      data: {
        labels: ['Primary Inbox','Promo/Spam','Soft Bounce','Never Delivered'],
        datasets: [{ data: [35,42,14,9], backgroundColor: [ACCENT4, ACCENT3, ACCENT2, '#C0BDD8'], borderWidth: 0, borderRadius: 3 }],
      },
      options: { cutout: '60%', plugins: { legend: { position: 'bottom', labels: { boxWidth: 8, font: { size: 10 } } } }, animation: { duration: 600 } },
    });

    // CS2: Deliverability
    new Chart(document.getElementById('cs2chart2'), {
      type: 'line',
      data: {
        labels: ['Mo 1','Mo 2','Mo 3','Mo 4','Mo 5','Mo 6'],
        datasets: [
          { label: 'Bulk Blast', data: [82,75,64,57,49,41], borderColor: ACCENT3, tension: 0.4, pointRadius: 3 },
          { label: 'Sequenced + Warmed', data: [71,76,82,87,91,94], borderColor: ACCENT, tension: 0.4, pointRadius: 3 },
        ],
      },
      options: { scales: { y: { grid: { color: GRID } }, x: { grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { boxWidth: 8 } } }, animation: { duration: 600 } },
    });

    // CS3: Quality Radar
    new Chart(document.getElementById('cs3chart1'), {
      type: 'radar',
      data: {
        labels: ['Personalization','Volume','Consistency','Speed','Cost Efficiency','Reply Rate'],
        datasets: [
          { label: 'Human-Only', data: [62,45,70,30,40,58], borderColor: ACCENT3, backgroundColor: 'rgba(255,107,138,0.06)', pointRadius: 3, borderWidth: 1.5 },
          { label: 'AI-Augmented', data: [91,95,97,98,90,88], borderColor: ACCENT, backgroundColor: 'rgba(108,99,255,0.06)', pointRadius: 3, borderWidth: 2 },
        ],
      },
      options: { scales: { r: { beginAtZero: true, max: 100, grid: { color: GRID }, angleLines: { color: GRID }, pointLabels: { color: TEXT_MUTED, font: { size: 9 } }, ticks: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { boxWidth: 8, font: { size: 10 } } } }, animation: { duration: 600 } },
    });

    // CS3: Hours
    new Chart(document.getElementById('cs3chart2'), {
      type: 'bar',
      data: {
        labels: ['Research','Copywriting','Scheduling','QA/Review'],
        datasets: [
          { label: 'Manual', data: [18,32,6,8], backgroundColor: 'rgba(255,107,138,0.55)', borderRadius: 4 },
          { label: 'AI-Assisted', data: [1.2,0.8,0.3,2], backgroundColor: 'rgba(108,99,255,0.55)', borderRadius: 4 },
        ],
      },
      options: { scales: { y: { grid: { color: GRID }, ticks: { callback: v => v+'h' } }, x: { grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { boxWidth: 8 } } }, animation: { duration: 600 } },
    });

    // CS4: Close Rate
    new Chart(document.getElementById('cs4chart1'), {
      type: 'bar',
      data: {
        labels: ['Email Manual','Email AI','LinkedIn','Inbound/Referral'],
        datasets: [{ label: 'Close Rate', data: [3.2,9.8,5.1,18.4], backgroundColor: [ACCENT3, ACCENT, ACCENT2, ACCENT4], borderRadius: 4 }],
      },
      options: { indexAxis: 'y', scales: { x: { grid: { color: GRID }, ticks: { callback: v => v+'%' } }, y: { grid: { display: false }, ticks: { font: { size: 10 } } } }, plugins: { legend: { display: false } }, animation: { duration: 600 } },
    });

    // CS4: Revenue vs BD
    new Chart(document.getElementById('cs4chart2'), {
      type: 'line',
      data: {
        labels: ['2019','2020','2021','2022','2023','2024'],
        datasets: [
          { label: 'Revenue', data: [100,118,127,155,189,224], borderColor: ACCENT, tension: 0.4, pointRadius: 3 },
          { label: 'BD Headcount', data: [100,101,98,102,104,107], borderColor: ACCENT3, tension: 0.4, pointRadius: 3, borderDash: [4,4] },
          { label: 'Deals/Staff', data: [100,117,130,152,182,209], borderColor: ACCENT4, tension: 0.4, pointRadius: 3 },
        ],
      },
      options: { scales: { y: { grid: { color: GRID } }, x: { grid: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { boxWidth: 8, font: { size: 10 } } } }, animation: { duration: 600 } },
    });
  }

})();

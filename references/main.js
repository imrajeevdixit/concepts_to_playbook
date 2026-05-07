/**
 * ZERO-TO-HERO PLAYBOOK — COMPLETE JS ENGINE
 * Copy this file verbatim into the playbook output directory.
 * Never regenerate it.
 *
 * Engines:
 *  - Sidebar navigation + active highlighting
 *  - Progress bar
 *  - Scroll reveal
 *  - Collapsible sections
 *  - Code copy buttons
 *  - Tab groups
 *  - Glossary tooltips
 *  - Quiz engine
 *  - Mobile sidebar toggle
 */
(function () {
  'use strict';

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  /* ── PROGRESS BAR ─────────────────────────────────────────── */
  const progressBar = $('#progress-bar');

  function updateProgress() {
    if (!progressBar) return;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }

  window.addEventListener('scroll', () => requestAnimationFrame(updateProgress), { passive: true });
  updateProgress();

  /* ── SIDEBAR ACTIVE HIGHLIGHTING ─────────────────────────── */
  const sidebarLinks = $$('.sidebar-link');
  const sections     = $$('.section');

  function updateSidebar() {
    const scrollMid = window.scrollY + window.innerHeight * 0.4;
    sections.forEach((sec, i) => {
      const link = sidebarLinks[i];
      if (!link) return;
      const top    = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (scrollMid >= top && scrollMid < bottom) {
        sidebarLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
      if (window.scrollY + window.innerHeight > top + 50) {
        link.classList.add('visited');
      }
    });
  }

  window.addEventListener('scroll', () => requestAnimationFrame(updateSidebar), { passive: true });
  updateSidebar();

  // Sidebar link click → smooth scroll
  sidebarLinks.forEach((link, i) => {
    link.addEventListener('click', () => {
      if (sections[i]) sections[i].scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ── MOBILE SIDEBAR TOGGLE ────────────────────────────────── */
  const sidebar    = $('#sidebar');
  const menuToggle = $('#menu-toggle');

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    document.addEventListener('click', e => {
      if (sidebar.classList.contains('open') &&
          !sidebar.contains(e.target) &&
          e.target !== menuToggle) {
        sidebar.classList.remove('open');
      }
    });
  }

  /* ── KEYBOARD NAVIGATION ──────────────────────────────────── */
  function currentSectionIndex() {
    const mid = window.scrollY + window.innerHeight * 0.4;
    for (let i = 0; i < sections.length; i++) {
      const top = sections[i].offsetTop;
      if (mid < top + sections[i].offsetHeight) return i;
    }
    return sections.length - 1;
  }

  document.addEventListener('keydown', e => {
    if (['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)) return;
    if (e.key === 'ArrowDown' || e.key === 'j') {
      const next = sections[currentSectionIndex() + 1];
      if (next) { next.scrollIntoView({ behavior: 'smooth' }); e.preventDefault(); }
    }
    if (e.key === 'ArrowUp' || e.key === 'k') {
      const prev = sections[currentSectionIndex() - 1];
      if (prev) { prev.scrollIntoView({ behavior: 'smooth' }); e.preventDefault(); }
    }
  });

  /* ── SCROLL REVEAL ────────────────────────────────────────── */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

  $$('.reveal').forEach(el => revealObs.observe(el));
  $$('.stagger').forEach(parent => {
    Array.from(parent.children).forEach((child, i) => child.style.setProperty('--stagger-i', i));
  });

  /* ── COLLAPSIBLE ──────────────────────────────────────────── */
  $$('.collapsible-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => trigger.classList.toggle('open'));
  });

  /* ── CODE COPY BUTTONS ────────────────────────────────────── */
  $$('.code-copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const block = btn.closest('.code-block');
      const pre   = $('pre', block);
      if (!pre) return;
      navigator.clipboard.writeText(pre.innerText).then(() => {
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
      });
    });
  });

  /* ── TAB GROUPS ───────────────────────────────────────────── */
  $$('.tab-list').forEach(list => {
    const group = list.closest('.tab-group');
    $$('.tab-btn', list).forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.tab-btn', list).forEach(b => b.classList.remove('active'));
        $$('.tab-panel', group).forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const panel = $('#' + btn.dataset.tab, group);
        if (panel) panel.classList.add('active');
      });
    });
    // Activate first tab by default
    const firstBtn = $('.tab-btn', list);
    if (firstBtn) firstBtn.click();
  });

  /* ── GLOSSARY TOOLTIPS ────────────────────────────────────── */
  let activeTip = null;

  function positionTip(term, tip) {
    const rect = term.getBoundingClientRect();
    const w    = Math.min(300, Math.max(200, window.innerWidth * 0.75));
    let left   = rect.left + rect.width / 2 - w / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
    tip.style.left  = left + 'px';
    tip.style.width = w + 'px';
    document.body.appendChild(tip);
    const h = tip.offsetHeight;
    tip.style.top = (rect.top - h - 8 < 0)
      ? (rect.bottom + 8) + 'px'
      : (rect.top - h - 8) + 'px';
  }

  $$('.term').forEach(term => {
    const tip = document.createElement('span');
    tip.className   = 'term-tooltip';
    tip.textContent = term.dataset.definition;
    term.addEventListener('mouseenter', () => { positionTip(term, tip); requestAnimationFrame(() => tip.classList.add('visible')); activeTip = tip; });
    term.addEventListener('mouseleave', () => { tip.classList.remove('visible'); setTimeout(() => tip.remove(), 150); activeTip = null; });
  });

  /* ── QUIZ ENGINE ──────────────────────────────────────────── */
  window.quizSelect = function (btn) {
    const block = btn.closest('.quiz-question-block');
    $$('.quiz-option', block).forEach(o => o.classList.remove('selected'));
    btn.classList.add('selected');
  };

  window.quizCheck = function (id) {
    const container = $('#' + id);
    if (!container) return;
    $$('.quiz-question-block', container).forEach(q => {
      const sel      = $('.quiz-option.selected', q);
      const feedback = $('.quiz-feedback', q);
      const correct  = q.dataset.correct;
      if (!sel) {
        feedback.textContent = 'Select an answer first.';
        feedback.className = 'quiz-feedback show hint';
        return;
      }
      $$('.quiz-option', q).forEach(o => o.disabled = true);
      if (sel.dataset.value === correct) {
        sel.classList.add('correct');
        feedback.innerHTML = '<strong>Correct.</strong> ' + (q.dataset.explanationRight || '');
        feedback.className = 'quiz-feedback show ok';
      } else {
        sel.classList.add('incorrect');
        const rightBtn = $(`.quiz-option[data-value="${correct}"]`, q);
        if (rightBtn) rightBtn.classList.add('correct');
        feedback.innerHTML = '<strong>Not quite.</strong> ' + (q.dataset.explanationWrong || '');
        feedback.className = 'quiz-feedback show err';
      }
    });
  };

  window.quizReset = function (id) {
    const container = $('#' + id);
    if (!container) return;
    $$('.quiz-option', container).forEach(o => { o.classList.remove('selected','correct','incorrect'); o.disabled = false; });
    $$('.quiz-feedback', container).forEach(f => { f.className = 'quiz-feedback'; f.textContent = ''; });
  };

})();

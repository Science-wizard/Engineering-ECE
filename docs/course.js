/**
 * Generic course-page behaviour (mirrors ptsp.js / cvtt.js).
 * Each subject page defines window.COURSE before loading this file:
 *   COURSE = { storeKey, unitWord ('Unit'|'Chapter'), accent,
 *              unitNames[6], hours[6] (optional),
 *              topics: {1:[title, expl, formula?]…}, quiz: [...] }
 * Renders topic explorers, persistence, search, scrollspy, progress, quiz.
 * Labs live in the subject file using LabKit (labkit.js).
 */
(function () {
  'use strict';
  var COURSE = window.COURSE;
  if (!COURSE) return;
  var WORD = COURSE.unitWord || 'Unit';
  var WORDL = WORD.toLowerCase();
  var NUNITS = (COURSE.unitNames || []).length || 6;

  var storeKey = COURSE.storeKey || 'course-done-v1';
  var done = {};
  try { done = JSON.parse(localStorage.getItem(storeKey) || '{}'); } catch (e) { done = {}; }
  function saveDone() { try { localStorage.setItem(storeKey, JSON.stringify(done)); } catch (e) {} }

  var grids = document.querySelectorAll('.topic-grid');
  var totalTopics = 0;
  grids.forEach(function (grid) {
    var unit = +grid.getAttribute('data-unit');
    var topics = COURSE.topics[unit] || [];
    totalTopics += topics.length;
    var head = document.createElement('div');
    head.className = 'topics-head reveal visible';
    head.innerHTML =
      '<h3 class="topics-title">Every topic in ' + WORD + ' ' + unit + ' — ' + (COURSE.unitNames[unit - 1] || '') + '</h3>' +
      '<span class="topics-count" data-unit-count="' + unit + '"></span>';
    grid.parentNode.insertBefore(head, grid);
    var frag = document.createDocumentFragment();
    topics.forEach(function (t, i) {
      var key = 'u' + unit + '-' + i;
      var card = document.createElement('article');
      card.className = 'topic-card reveal visible' + (done[key] ? ' is-done' : '');
      card.setAttribute('data-search', (t[0] + ' ' + t[1] + ' ' + (t[2] || '') + ' ' + WORDL + ' ' + unit + ' ' + (COURSE.unitNames[unit - 1] || '') + ' ' + (COURSE.short || '')).toLowerCase());
      card.innerHTML =
        '<div class="topic-top"><span class="topic-num">TOPIC ' + String(i + 1).padStart(2, '0') + '</span>' +
        '<button type="button" class="topic-done-btn" data-key="' + key + '" aria-pressed="' + !!done[key] + '" aria-label="Mark topic done: ' + t[0].replace(/"/g, '&quot;') + '" title="Mark as mastered">✓</button></div>' +
        '<h4></h4><p></p>' +
        (t[2] && t[2] !== '—' ? '<div class="topic-formula"></div>' : '');
      card.querySelector('h4').textContent = t[0];
      card.querySelector('p').textContent = t[1];
      if (t[2] && t[2] !== '—') card.querySelector('.topic-formula').textContent = t[2];
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  });

  function updateProgress() {
    var doneCount = 0, per = {};
    Object.keys(done).forEach(function (k) { if (done[k]) { var u = k.split('-')[0]; per[u] = (per[u] || 0) + 1; doneCount++; } });
    var pct = totalTopics ? Math.round((doneCount / totalTopics) * 100) : 0;
    var bar = document.getElementById('overallBar');
    var pctEl = document.getElementById('overallPct');
    if (bar) bar.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '% · ' + doneCount + '/' + totalTopics;
    for (var u = 1; u <= NUNITS; u++) {
      var n = (COURSE.topics[u] || []).length, d = per['u' + u] || 0;
      document.querySelectorAll('[data-fill="' + u + '"]').forEach(function (el) { el.style.width = (n ? (d / n) * 100 : 0) + '%'; });
      document.querySelectorAll('[data-count="' + u + '"]').forEach(function (el) { el.textContent = d + '/' + n; });
      document.querySelectorAll('[data-unit-count="' + u + '"]').forEach(function (el) {
        el.textContent = d + ' of ' + n + ' mastered' + (COURSE.hours && COURSE.hours[u - 1] ? ' · ' + COURSE.hours[u - 1] + ' hrs' : '');
      });
    }
  }
  document.querySelectorAll('.topic-done-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-key');
      done[key] = !done[key];
      if (!done[key]) delete done[key];
      btn.setAttribute('aria-pressed', String(!!done[key]));
      var card = btn.closest('.topic-card');
      if (card) card.classList.toggle('is-done', !!done[key]);
      saveDone(); updateProgress();
    });
  });
  updateProgress();

  /* Search */
  var searchInput = document.getElementById('topicSearch');
  var searchEmpty = document.getElementById('searchEmpty');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      var q = searchInput.value.trim().toLowerCase();
      var anyVisible = false;
      document.querySelectorAll('.topic-card').forEach(function (card) {
        var show = !q || card.getAttribute('data-search').indexOf(q) !== -1;
        card.classList.toggle('is-hidden', !show);
        if (show) anyVisible = true;
      });
      document.querySelectorAll('.unit-section').forEach(function (sec) {
        var grid = sec.querySelector('.topic-grid');
        if (!grid) return;
        var has = !!grid.querySelector('.topic-card:not(.is-hidden)');
        sec.style.display = (!q || has) ? '' : 'none';
      });
      if (searchEmpty) searchEmpty.hidden = !q || anyVisible;
    });
  }

  /* Scrollspy */
  var spyLinks = document.querySelectorAll('[data-spy]');
  function setSpy(id) {
    spyLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-spy') === String(id)); });
  }
  if ('IntersectionObserver' in window) {
    var spyObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        setSpy(id === 'quiz' ? 'quiz' : id.replace(/^[uc]/, ''));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('.unit-section, #quiz').forEach(function (s) { spyObs.observe(s); });
  }

  /* Quiz */
  var QUIZ = COURSE.quiz || [];
  var quizWrap = document.getElementById('quizWrap');
  var quizScoreEl = document.getElementById('quizScore');
  var answered = {};
  function renderQuiz() {
    if (!quizWrap) return;
    answered = {};
    quizWrap.innerHTML = '';
    QUIZ.forEach(function (item, qi) {
      var card = document.createElement('article');
      card.className = 'quiz-card reveal visible';
      card.innerHTML =
        '<span class="quiz-unit" style="color:' + item.c + '">' + WORD + ' ' + item.u + ' · ' + (COURSE.unitNames[item.u - 1] || '') + '</span>' +
        '<p class="quiz-q"></p><div class="quiz-opts"></div><p class="quiz-why" hidden></p>';
      card.querySelector('.quiz-q').textContent = item.q;
      var opts = card.querySelector('.quiz-opts');
      var why = card.querySelector('.quiz-why');
      item.opts.forEach(function (opt, oi) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'quiz-opt'; b.textContent = opt;
        b.addEventListener('click', function () {
          if (answered[qi] !== undefined) return;
          answered[qi] = oi;
          opts.querySelectorAll('.quiz-opt').forEach(function (el, idx) {
            el.disabled = true;
            if (idx === item.a) el.classList.add('is-correct');
            else if (idx === oi) el.classList.add('is-wrong');
          });
          why.hidden = false;
          var head = document.createElement('strong');
          head.textContent = oi === item.a ? 'Correct. ' : 'Not quite. ';
          if (oi !== item.a) head.className = 'is-bad';
          why.appendChild(head);
          why.appendChild(document.createTextNode(item.why));
          var score = Object.keys(answered).filter(function (k) { return answered[k] === QUIZ[k].a; }).length;
          if (quizScoreEl) quizScoreEl.textContent = score + ' / ' + QUIZ.length;
        });
        opts.appendChild(b);
      });
      quizWrap.appendChild(card);
    });
    if (quizScoreEl) quizScoreEl.textContent = '0 / ' + QUIZ.length;
  }
  renderQuiz();
  var quizReset = document.getElementById('quizReset');
  if (quizReset) quizReset.addEventListener('click', renderQuiz);
})();

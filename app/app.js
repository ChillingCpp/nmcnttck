'use strict';

/* ===== Dữ liệu ===== */
var DATA = { title: '', sources: {}, topics: [], sets: [] };
var SRC = DATA.sources || {};
var STORE_KEY = 'ncmntt_quiz_stats_v1';

function loadStats() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
  catch (e) { return {}; }
}
function saveStats(s) { try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {} }

function topicFor(id) {
  return (DATA.topics || []).filter(function (t) { return t.id === id; })[0];
}

// Bộ đề cũ (questions trực tiếp) hoặc mới (topics) đều chạy được.
function setQuestions(set) {
  if (!set) return [];
  if (set.questions && set.questions.length) return set.questions;
  var out = [];
  (set.topics || []).forEach(function (tid) {
    var t = topicFor(tid);
    if (t && t.questions) out = out.concat(t.questions);
  });
  return out;
}

// Một topic thành "bộ đề ảo" để tái dùng logic luyện/ôn.
function topicSet(tid) {
  var t = topicFor(tid);
  return { id: 't-' + tid, title: t ? t.title : tid, subtitle: t ? t.subtitle : '', questions: (t && t.questions) || [] };
}

function srcPath(short) {
  short = String(short || '');
  var key = SRC[short] ? short : short.split(' ')[0].split('(')[0].trim();
  var p = (SRC[key] || '').replace(/[\\/]/g, '/');
  return p ? p : short;
}
function srcLabel(short) { return short || '—'; }

/* ===== State ===== */
var view = 'home';
var stats = loadStats();
var current = null;   // { setId, q: {...}, done, right, order, i, wrongs }

var LETTERS = ['A', 'B', 'C', 'D', 'E'];

function el(tag, cls, html) {
  var node = document.createElement(tag);
  if (cls) node.className = cls;
  if (html != null) node.innerHTML = html;
  return node;
}

function imgDiv(q) {
  return q && q.image
    ? '<div class="qimg"><img src="' + q.image + '" alt="hình minh họa" loading="lazy"></div>'
    : '';
}

/* ===== Render ===== */
function mainView() { return document.getElementById('view'); }

function usable(q) {
  return !q.skip && (q.options || []).length >= 2 && q.ans >= 0;
}

function progress(st, usableCount) {
  if (!st) return { done: 0, right: 0, pct: 0 };
  var done = st.done || 0, right = st.right || 0;
  var pct = usableCount ? Math.round((done / usableCount) * 100) : 0;
  return { done: done, right: right, pct: pct, acc: done ? Math.round((right / done) * 100) : 0 };
}

function renderSetCard(setId, set) {
  var qs = setQuestions(set);
  var usableCount = qs.filter(usable).length;
  var st = stats[setId] || { done: 0, right: 0 };
  var p = progress(st, usableCount);

  var card = el('div', 'set-card');
  card.appendChild(el('div', 'set-name', set.title));
  card.appendChild(el('div', 'set-meta', (set.subtitle || '') + ' · ' + usableCount + '/' + qs.length + ' câu luyện được'));

  var track = el('div', 'progress-track');
  var fill = el('div', 'progress-fill');
  fill.style.width = p.pct + '%';
  track.appendChild(fill);
  card.appendChild(track);
  card.appendChild(el('div', 'progress-label', 'Đã làm ' + p.done + '/' + usableCount + ' · đúng ' + p.right + ' (' + p.acc + '%)'));

  var actions = el('div', 'set-actions');
  var b1 = el('button', 'btn-primary', 'Luyện tập');
  b1.onclick = function () { startPractice(setId, false); return false; };
  var b2 = el('button', 'btn-soft', 'Ôn nhanh (đáp án)');
  b2.onclick = function () { renderReview(setId, 'all'); return false; };
  var b3 = el('button', 'btn-soft', 'Luyện lại câu sai');
  b3.onclick = function () { startPractice(setId, true); return false; };
  actions.appendChild(b1); actions.appendChild(b2); actions.appendChild(b3);
  card.appendChild(actions);
  return card;
}

function renderHome() {
  view = 'home';
  var m = mainView();
  m.innerHTML = '';
  m.appendChild(el('h2', 'home-title', 'Tổng quan'));
  m.appendChild(el('p', 'home-sub', 'Ôn theo từng chủ đề hoặc làm theo bộ đề. Mỗi câu có đáp án kèm nguồn (slide / văn bản luật trong thư mục markdown) và ghi chú giải thích.'));

  if (DATA.topics && DATA.topics.length) {
    m.appendChild(el('h2', 'section-title', 'Chủ đề (' + DATA.topics.length + ')'));
    var tg = el('div', 'set-grid');
    DATA.topics.forEach(function (t) {
      tg.appendChild(renderSetCard('t-' + t.id, topicSet(t.id)));
    });
    m.appendChild(tg);
  }

  if (DATA.sets && DATA.sets.length) {
    m.appendChild(el('h2', 'section-title', 'Bộ đề'));
    var sg = el('div', 'set-grid');
    DATA.sets.forEach(function (set) {
      sg.appendChild(renderSetCard(set.id, set));
    });
    m.appendChild(sg);
  }

  m.appendChild(el('div', 'warn-note',
    'Một số câu bị ẩn khỏi chế độ luyện vì đề yêu cầu hình vẽ hoặc thiếu dữ liệu (ví dụ câu 34, 52 của Bài tập; câu 24 của Đề thi). Các câu này vẫn hiển thị đầy đủ trong Ôn nhanh.'));
  updateGlobalStat();
}

function startPractice(setId, onlyWrong) {
  var set = (setId.indexOf('t-') === 0) ? topicSet(setId.slice(2)) : DATA.sets.filter(function (s) { return s.id === setId; })[0];
  if (!set) return;
  var qs = setQuestions(set).filter(function (q) {
    if (!usable(q)) return false;
    if (onlyWrong) {
      var st = stats[setId] || {};
      return (st.wrong || {})[String(q.id)] === true;
    }
    return true;
  });
  if (!qs.length) { alert('Không có câu nào để ôn.'); renderHome(); return; }
  // Hoán vị đáp án A-D của từng câu mỗi lượt (không nhớ vị trí cố định),
  // giữ nguyên stem/nguồn/ghi chú/id; chỉ đổi thứ tự options + ans/ansRaw.
  qs = qs.map(shuffledQuestion);
  // Hoán vị thứ tự câu trong lượt.
  for (var i = qs.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = qs[i]; qs[i] = qs[j]; qs[j] = tmp;
  }
  current = { setId: setId, order: qs, i: 0, done: 0, right: 0, wrongs: [] };
  renderQuiz();
}

function shuffledQuestion(q) {
  var n = (q.options || []).length;
  var idx = [];
  for (var i = 0; i < n; i++) idx.push(i);
  for (var i = n - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = idx[i]; idx[i] = idx[j]; idx[j] = tmp;
  }
  var q2 = {};
  for (var k in q) if (Object.prototype.hasOwnProperty.call(q, k)) q2[k] = q[k];
  q2.options = idx.map(function (k) { return q.options[k]; });
  q2.ans = idx.indexOf(q.ans);
  q2.ansRaw = LETTERS[q2.ans] || q.ansRaw;
  return q2;
}

function setTitleOf(setId) {
  if (setId.indexOf('t-') === 0) { var ts = topicSet(setId.slice(2)); return ts.title; }
  var set = DATA.sets.filter(function (s) { return s.id === setId; })[0];
  return set ? set.title : setId;
}

function renderQuiz() {
  view = 'practice';
  var c = current;
  if (!c) { renderHome(); return; }
  var q = c.order[c.i];
  var m = mainView(); m.innerHTML = '';

  var top = el('div', 'quiz-top');
  var back = el('button', 'back', '← Trang chủ');
  back.onclick = function () { renderHome(); return false; };
  top.appendChild(back);
  var pbar = el('div', 'pbar');
  var pfill = el('div', 'fill');
  pfill.style.width = Math.min(100, Math.round(((c.i + 1) / c.order.length) * 100)) + '%';
  pbar.appendChild(pfill);
  top.appendChild(pbar);
  top.appendChild(el('div', 'q-count', 'Câu ' + (c.i + 1) + '/' + c.order.length + ' · đúng ' + c.right + '/' + (c.done || 0)));
  m.appendChild(top);

  var card = el('div', 'qcard');
  card.appendChild(el('div', 'qnum', setTitleOf(c.setId) + ' — Câu ' + q.id));
  card.appendChild(el('div', 'qstem', q.stem));
  if (q.image) card.appendChild(el('div', 'qimg-wrap', imgDiv(q)));

  var opts = el('div', 'opts');
  var answered = false;

  q.options.forEach(function (opt, idx) {
    var b = el('button', 'opt');
    var key = el('span', 'key', (LETTERS[idx] || '?'));
    b.appendChild(key);
    b.appendChild(document.createTextNode(opt));
    b.onclick = function () {
      if (answered) return;
      answered = true;
      c.done++;
      var ok = idx === q.ans;
      if (ok) c.right++;
      else {
        c.wrongs.push(q);
        var st = stats[c.setId] = stats[c.setId] || { done: 0, right: 0, wrong: {} };
        st.wrong = st.wrong || {}; st.wrong[String(q.id)] = true;
      }
      var btns = opts.querySelectorAll('.opt');
      if (q.ans >= 0) btns[q.ans].classList.add('correct');
      if (!ok) b.classList.add('wrong');
      btns.forEach(function (bb) { bb.disabled = true; });

      var fb = el('div');
      fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
      var ft = el('div', 'fb-title', ok ? '✓ Chính xác!' : '✗ Sai. Đáp án đúng: ' + (LETTERS[q.ans] || q.ans));
      fb.appendChild(ft);
      fb.appendChild(el('div', 'src', 'Nguồn: ' + srcLabel(q.src) + ' → ' + srcPath(q.src)));
      if (q.note) fb.appendChild(el('div', 'note', 'Ghi chú: ' + q.note));
      card.appendChild(fb);
    };
    opts.appendChild(b);
  });
  card.appendChild(opts);
  m.appendChild(card);

  var foot = el('div', 'quiz-foot');
  foot.appendChild(el('div', 'score-chip', 'Điểm tạm: ' + c.right + '/' + (c.done || 0)));
  var next = el('button', 'btn-primary', c.i + 1 >= c.order.length ? 'Xem kết quả' : 'Câu tiếp theo →');
  next.onclick = function () {
    if (c.i + 1 >= c.order.length) { saveStats(stats); renderResult(); }
    else { c.i++; renderQuiz(); }
    return false;
  };
  foot.appendChild(next);
  m.appendChild(foot);
  updateGlobalStat();
}

function renderResult() {
  view = 'result';
  var c = current; if (!c) { renderHome(); return; }
  var total = c.done || 0;
  var pct = total ? Math.round((c.right / total) * 100) : 0;
  saveStats(stats);

  var m = mainView(); m.innerHTML = '';
  var card = el('div', 'result-card');
  card.appendChild(el('div', 'big-score', c.right + ' / ' + total));
  card.appendChild(el('div', 'score-sub', 'Độ chính xác ' + pct + '% — bộ ' + setTitleOf(c.setId)));

  var acts = el('div', 'set-actions', '');
  acts.style.justifyContent = 'center';
  var r1 = el('button', 'btn-primary', 'Làm lại bộ này');
  r1.onclick = function () { startPractice(c.setId, false); return false; };
  var r2 = el('button', 'btn-soft', 'Luyện câu sai');
  r2.onclick = function () { startPractice(c.setId, true); return false; };
  var r3 = el('button', 'btn-soft', 'Ôn nhanh đáp án');
  r3.onclick = function () { renderReview(c.setId, 'all'); return false; };
  var r4 = el('button', 'ghost', 'Về trang chủ');
  r4.style.background = '#e2e8f0'; r4.style.color = '#1f2430';
  r4.onclick = function () { renderHome(); return false; };
  acts.appendChild(r1); acts.appendChild(r2); acts.appendChild(r3); acts.appendChild(r4);
  card.appendChild(acts);

  if (c.wrongs.length) {
    var wl = el('div', 'wrong-list');
    wl.appendChild(el('h3', '', 'Các câu sai (' + c.wrongs.length + '):'));
    c.wrongs.forEach(function (q, k) {
      var item = el('div', 'wrong-item');
      item.innerHTML = '<b>#' + q.id + '.</b> ' + q.stem.replace(/</g, '&lt;');
      if (q.image) item.appendChild(el('div', 'qimg-wrap', imgDiv(q)));
      item.appendChild(el('div', 'ans-line', 'Đáp án: <span class="ans-ok">' + (LETTERS[q.ans] || '?') + '</span> — ' + (q.options[q.ans] || '')));
      item.appendChild(el('div', 'src', 'Nguồn: ' + srcLabel(q.src) + ' → ' + srcPath(q.src)));
      wl.appendChild(item);
    });
    card.appendChild(wl);
  }
  m.appendChild(card);
  updateGlobalStat();
}

function renderReview(setId, filter) {
  view = 'review';
  var set = (setId.indexOf('t-') === 0) ? topicSet(setId.slice(2)) : DATA.sets.filter(function (s) { return s.id === setId; })[0];
  if (!set) { renderHome(); return; }
  var m = mainView(); m.innerHTML = '';

  var bar = el('div', 'review-bar');
  var back = el('button', 'back', '← Trang chủ');
  back.onclick = function () { renderHome(); return false; };
  bar.appendChild(back);
  bar.appendChild(el('div', 'q-count', set.title + ' — ôn nhanh (có đáp án)'));

  var sel = document.createElement('select');
  var optsFilter = [['all', 'Tất cả câu'], ['skip', 'Chỉ câu cần hình/thiếu dữ liệu']];
  var st = stats[setId] || {};
  if (st.wrong && Object.keys(st.wrong).length) optsFilter.push(['wrong', 'Chỉ câu từng làm sai']);
  optsFilter.forEach(function (o) {
    var op = document.createElement('option');
    op.value = o[0]; op.textContent = o[1]; sel.appendChild(op);
  });
  sel.value = filter || 'all';
  sel.onchange = function () { renderReview(setId, sel.value); };
  bar.appendChild(sel);
  m.appendChild(bar);

  var qs = setQuestions(set);
  var shown = qs.filter(function (q) {
    if (filter === 'skip') return q.skip;
    if (filter === 'wrong') return st.wrong && st.wrong[String(q.id)];
    return true;
  });
  if (!shown.length) { m.appendChild(el('div', 'empty', 'Không có câu nào khớp bộ lọc.')); return; }

  shown.forEach(function (q) {
    var card = el('div', 'review-card');
    var tag = q.skip ? '<span class="rtag">cần xem hình/thiếu dữ liệu</span>' : '';
    card.appendChild(el('div', 'rstem', '<span class="rtag">#' + q.id + '</span>' + tag + q.stem.replace(/</g, '&lt;')));
    if (q.image) card.appendChild(el('div', 'qimg-wrap', imgDiv(q)));
    var ro = el('div', 'ropts');
    q.options.forEach(function (opt, idx) {
      ro.appendChild(el('div', 'rop ' + (idx === q.ans ? 'rq' : 'rn'), (LETTERS[idx] || '?') + '. ' + opt));
    });
    card.appendChild(ro);
    if (q.skip) card.appendChild(el('div', 'rskip', 'Câu này chưa xác định được đáp án (đề yêu cầu hình vẽ hoặc thiếu dữ liệu).'));
    card.appendChild(el('div', 'rmeta', 'Đáp án: <b>' + (q.ansRaw || (LETTERS[q.ans] || '?')) + '</b> · Nguồn: ' + srcLabel(q.src) + ' → ' + srcPath(q.src) + (q.note ? ' · Ghi chú: ' + q.note : '')));
    m.appendChild(card);
  });
  updateGlobalStat();
}

function updateGlobalStat() {
  var g = el('span', 'stat-pill', '');
  var totalDone = 0, totalRight = 0, totalQs = 0;
  (DATA.topics || []).forEach(function (t) {
    totalQs += (t.questions || []).filter(usable).length;
    var st = stats['t-' + t.id];
    if (st) { totalDone += st.done || 0; totalRight += st.right || 0; }
  });
  g.textContent = 'Đã làm ' + totalDone + '/' + totalQs + ' câu · đúng ' + totalRight;
  var old = document.getElementById('globalStat');
  if (old && old.parentNode) old.parentNode.replaceChild(g, old);
}

/* ===== Init ===== */
document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('btnHome').addEventListener('click', function () { renderHome(); });
  document.addEventListener('keydown', function (e) {
    if (view !== 'practice') return;
    if (e.key >= '1' && e.key <= '9') {
      var n = parseInt(e.key, 10) - 1;
      var b = document.querySelectorAll('.opt:not(:disabled)')[n];
      if (b) b.click();
    } else if (e.key === 'Enter') {
      var nx = document.querySelector('.quiz-foot .btn-primary');
      if (nx) nx.click();
    }
  });

  // Tải dữ liệu từ data.json (nguồn duy nhất). fetch không hoạt động trên
  // file:// — cần mở bằng một máy chủ local; nếu lỗi thì hướng dẫn.
  fetch('data.json', { cache: 'no-store' })
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (d) {
      DATA = d && d.topics ? d : { title: '', sources: {}, topics: [], sets: [] };
      SRC = DATA.sources || {};
      renderHome();
    })
    .catch(function (err) {
      var m = document.getElementById('view');
      m.innerHTML = '<div class="empty" style="padding:2rem;line-height:1.9">' +
        'Không đọc được <b>data.json</b> (' + (err && err.message) + ').<br>' +
        'Trình duyệt chặn fetch khi mở trực tiếp bằng file://.<br>' +
        'Hãy chạy máy chủ local rồi mở lại:<br>' +
        '<code>python -m http.server 8123 --directory E:\\nmcnttck</code><br>' +
        '→ <code>http://127.0.0.1:8123/answer/app/index.html</code></div>';
    });
});

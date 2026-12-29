// ガクサイト 演出(全ページ共通)
// ② フッターの粒子ロゴ  ④ ホバーで文字がスクランブル  ⑤ 入れ替わる単語  ⑦ スクロール演出  ⑧ サービス一覧の演出
// 参考:revelatio(粒子ロゴ・スクランブル)/ funtech(入れ替わる単語)
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var INK = '#0e0f11', POOL = '#3fc1c9', NAVY = '#1f3a5f';

  // =========================================================
  // ② フッターの粒子ロゴ:GAKU SITE+ がピクセルの粒でできている
  //    見えたら散らばった粒が集まって形になり、マウスを近づけると粒がよける
  // =========================================================
  var initLogo = function (el) {
    var cv = document.createElement('canvas');
    cv.className = 'ft-word-cv';
    cv.setAttribute('aria-hidden', 'true');
    el.appendChild(cv);
    var ctx = cv.getContext('2d');
    var parts = [], W = 0, H = 0, dpr = 1, step = 6, phase = 'wait', t0 = 0, raf = 0;
    var mouse = { x: -9999, y: -9999, on: false };

    var layout = function () {
      var r = el.getBoundingClientRect();
      var cs = getComputedStyle(el);
      var fs = parseFloat(cs.fontSize);
      W = Math.round(r.width); H = Math.round(r.height + fs * .3);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.height = H + 'px';
      step = W < 700 ? 4 : W < 1100 ? 5 : 6;
      // 下書き:本文と同じ書体で GAKU SITE を書き、+ はピクセル書体の水色で
      var off = document.createElement('canvas');
      off.width = W; off.height = H;
      var o = off.getContext('2d');
      var base = H - fs * .06;
      var x = 0, ls = -.075 * fs;
      o.textBaseline = 'alphabetic';
      o.fillStyle = '#fff';
      o.font = cs.fontWeight + ' ' + fs + 'px ' + cs.fontFamily;
      var word = 'GAKU SITE';
      for (var i = 0; i < word.length; i++) { o.fillText(word[i], x, base); x += o.measureText(word[i]).width + ls; }
      var plus = el.querySelector('.plus');
      if (plus) {
        var pcs = getComputedStyle(plus);
        o.fillStyle = POOL;
        o.font = pcs.fontWeight + ' ' + fs + 'px ' + pcs.fontFamily;
        o.fillText('+', x + fs * .08, base);
        x += fs * .08 + o.measureText('+').width;
      }
      // + の右隣の余白に、ヘッダーと同じロゴ(白とターコイズの二つの四角)を置く
      var k = fs * .0026, lx = x + fs * .4, ty = base - fs * .72;
      o.lineWidth = 26 * k;
      o.strokeStyle = '#fff';
      o.strokeRect(lx + (120 - 100) * k, ty + (140 - 120) * k, 180 * k, 180 * k);
      o.strokeStyle = POOL;
      o.strokeRect(lx + (230 - 100) * k, ty + (200 - 120) * k, 180 * k, 180 * k);
      var img = o.getImageData(0, 0, W, H).data;
      var old = parts;
      parts = [];
      var hs = step >> 1;
      for (var y = 0; y + hs < H; y += step) for (var xx = 0; xx + hs < W; xx += step) {
        var k = ((y + hs) * W + xx + hs) * 4;
        if (!(img[k + 3] >= 128)) continue;
        var pool = img[k] < 140 && img[k + 1] > 150;
        parts.push({ hx: xx, hy: y, x: xx, y: y, vx: 0, vy: 0, c: pool ? POOL : '#ffffff', sx: 0, sy: 0, d: 0 });
      }
      if (phase === 'wait' && old.length === 0) {
        // 集まる前の散らばった位置(下の方へばらけさせる)
        parts.forEach(function (p) {
          p.sx = p.hx + (Math.random() - .5) * W * .35;
          p.sy = p.hy + H * (.4 + Math.random() * 1.2);
          p.d = (p.hx / W) * .45 + Math.random() * .25;
          p.x = p.sx; p.y = p.sy;
        });
      }
    };
    var draw = function () {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      var s = step - 1;
      var last = '';
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (p.c !== last) { ctx.fillStyle = p.c; last = p.c; }
        ctx.fillRect(p.x, p.y, s, s);
      }
    };
    var ease = function (t) { return 1 - Math.pow(1 - t, 3); };
    var tick = function (now) {
      raf = 0;
      var moving = false;
      if (phase === 'form') {
        var T = (now - t0) / 1000, all = true;
        for (var i = 0; i < parts.length; i++) {
          var p = parts[i];
          var t = Math.min(1, Math.max(0, (T - p.d) / .9));
          if (t < 1) all = false;
          var e = ease(t);
          p.x = p.sx + (p.hx - p.sx) * e; p.y = p.sy + (p.hy - p.sy) * e;
        }
        moving = !all;
        if (all) phase = fine ? 'live' : 'done';
      } else if (phase === 'live') {
        var R = 110, R2 = R * R;
        for (var j = 0; j < parts.length; j++) {
          var q = parts[j];
          if (mouse.on) {
            var dx = q.x - mouse.x, dy = q.y - mouse.y, d2 = dx * dx + dy * dy;
            if (d2 < R2) {
              var d = Math.sqrt(d2) || 1, f = (1 - d / R) * 5.5;
              q.vx += dx / d * f; q.vy += dy / d * f;
            }
          }
          q.vx += (q.hx - q.x) * .07; q.vy += (q.hy - q.y) * .07;
          q.vx *= .8; q.vy *= .8;
          q.x += q.vx; q.y += q.vy;
          if (!moving && (Math.abs(q.vx) > .05 || Math.abs(q.vy) > .05 || Math.abs(q.hx - q.x) > .3 || Math.abs(q.hy - q.y) > .3)) moving = true;
        }
      }
      draw();
      if (moving || (phase === 'live' && mouse.on)) raf = requestAnimationFrame(tick);
    };
    var kick = function () { if (!raf) raf = requestAnimationFrame(tick); };

    var start = function () {
      layout();
      if (reduce) { parts.forEach(function (p) { p.x = p.hx; p.y = p.hy; }); phase = 'done'; draw(); el.classList.add('is-px'); return; }
      draw();
      el.classList.add('is-px');
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) {
          if (!es[0].isIntersecting || phase !== 'wait') return;
          io.disconnect();
          phase = 'form'; t0 = performance.now(); kick();
        }, { threshold: .35 });
        io.observe(el);
      } else { phase = 'form'; t0 = performance.now(); kick(); }
      if (fine) {
        el.addEventListener('pointermove', function (e) {
          var r = cv.getBoundingClientRect();
          mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true;
          if (phase === 'live') kick();
        });
        el.addEventListener('pointerleave', function () { mouse.on = false; if (phase === 'live') kick(); });
      }
      var rt = 0, lw = window.innerWidth;
      window.addEventListener('resize', function () {
        if (window.innerWidth === lw) return;   // スマホのアドレスバーの伸び縮みでは作り直さない
        lw = window.innerWidth;
        clearTimeout(rt);
        rt = setTimeout(function () {
          var ph = phase; layout();
          if (ph !== 'wait') { parts.forEach(function (p) { p.x = p.hx; p.y = p.hy; }); if (ph === 'form') phase = fine ? 'live' : 'done'; }
          draw();
        }, 200);
      });
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else start();
  };
  document.querySelectorAll('.ft-word').forEach(initLogo);

  // =========================================================
  // ⑦ スクロール演出(パララックス)
  //    参考:landonorris(上辺がふくらんで入ってくるセクション・楕円で開く画像)
  //          obsidianassembly(前のセクションに重なっていくシート・速さの違う奥行き)
  //          estrela(ぼかしからくっきり・大きな見出しが横に流れる)
  //    すべてスクロール量に直結。スマホでは弱め、「動きを減らす」設定では何もしない。
  // =========================================================
  if (!reduce) (function () {
    var mob = window.innerWidth < 760;
    var K = mob ? .55 : 1;
    var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
    var tasks = [];

    // A. せり上がるシート:上辺がドーム状にふくらんだ形で入ってきて、上に来るほど平らに・全幅に。
    //    その間、前のセクションの中身は少し遅れて沈み、暗くなって奥へ下がる。
    document.querySelectorAll('[data-sheet]').forEach(function (sec) {
      sec.classList.add('fx-sheet');
      var prev = sec.previousElementSibling;
      while (prev && prev.tagName !== 'SECTION') prev = prev.previousElementSibling;
      var sink = prev ? Array.prototype.filter.call(prev.children, function (c) { return !/^(H2|CANVAS)$/.test(c.tagName) && !c.classList.contains('sr-only'); }) : [];
      var was = -1;
      tasks.push(function (vh) {
        var r = sec.getBoundingClientRect();
        var p = clamp(1 - (r.top - vh * .08) / (vh * .92), 0, 1);
        if (p === was) return;
        was = p;
        var e = 1 - Math.pow(1 - p, 2.2);
        if (e > .998) { sec.style.clipPath = ''; }
        else {
          var sx = (1 - e) * (mob ? 2.5 : 5), rx = (1 - e) * 50, ry = (1 - e) * (mob ? 70 : 170);
          sec.style.clipPath = 'inset(0 ' + sx.toFixed(2) + '% 0 ' + sx.toFixed(2) + '% round ' + rx.toFixed(1) + '% ' + rx.toFixed(1) + '% 0 0 / ' + ry.toFixed(0) + 'px ' + ry.toFixed(0) + 'px 0 0)';
        }
        var push = e < .001 || e > .998 ? 0 : e;
        sink.forEach(function (c) {
          c.style.translate = push ? '0 ' + (push * vh * .22 * K).toFixed(1) + 'px' : '';
          c.style.opacity = push ? (1 - push * .45).toFixed(3) : '';
        });
      });
    });

    // B. 奥行き:絵の要素をそれぞれ違う速さで動かす(translate を使うので、回転などの元の動きとぶつからない)
    var depth = [
      ['.pop-card', [.10, -.05, .14]],
      ['.circle-pic', [.12]],
      ['.team-pic-wrap', [.08]],
      ['.svc-fig', [-.10, -.04, -.12, -.06]]
    ];
    depth.forEach(function (d) {
      document.querySelectorAll(d[0]).forEach(function (el, i) {
        var sp = d[1][i % d[1].length] * K;
        tasks.push(function (vh) {
          var r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          var c = r.top + r.height / 2 - (parseFloat(el.dataset.fy) || 0);
          var y = (c - vh / 2) * -sp;
          el.dataset.fy = y.toFixed(1);
          el.style.translate = '0 ' + y.toFixed(1) + 'px';
        });
      });
    });

    // C. 大きな見出しが、スクロールに合わせて横にゆっくり流れる
    var drift = [['.works-top .display--m', 1], ['.cta .display', -1], ['.manifesto .display', 1]];
    drift.forEach(function (d) {
      document.querySelectorAll(d[0]).forEach(function (el) {
        tasks.push(function (vh) {
          var r = el.getBoundingClientRect();
          if (r.bottom < -100 || r.top > vh + 100) return;
          var q = clamp((r.top + r.height / 2) / vh, -.5, 1.5) - .5;   // 画面の中央で 0
          el.style.translate = (q * d[1] * (mob ? 6 : 9)).toFixed(2) + 'vw 0';
        });
      });
    });

    // D. ぼかしからくっきり:画面の下から上がってくるにつれて、文字のぼかしが取れていく
    document.querySelectorAll('.quote, .cta-row .h-ja, .works-top .display--m').forEach(function (el) {
      tasks.push(function (vh) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var q = clamp((vh - r.top) / (vh * .45), 0, 1);
        el.style.filter = q < 1 ? 'blur(' + ((1 - q) * (mob ? 6 : 12)).toFixed(1) + 'px)' : '';
      });
    });

    // E. 楕円で開く:画像が下から楕円形に開いて現れる
    document.querySelectorAll('.work-shot, .team-pic, .circle-pic').forEach(function (el) {
      tasks.push(function (vh) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var q = clamp((vh - r.top) / (vh * .55), 0, 1);
        var e = 1 - Math.pow(1 - q, 2);
        el.style.clipPath = e < .999 ? 'ellipse(' + (30 + e * 90).toFixed(1) + '% ' + (e * 140).toFixed(1) + '% at 50% 100%)' : '';
      });
    });

    var ticking = false;
    var run = function () {
      ticking = false;
      var vh = window.innerHeight;
      for (var i = 0; i < tasks.length; i++) tasks[i](vh);
    };
    var req = function () { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    run();
  })();

  // =========================================================
  // ⑧ サービス一覧(.svc-row)の演出
  //    ・スクロールに合わせて、番号と見出しは左から、説明は右から寄ってくる。見出しはぼかしからくっきり
  //    ・中央に来たとき、番号(S/001)が一瞬スクランブル
  //    ・マウスのときは、アイコンがカーソルの位置に合わせて立体的に傾く
  // =========================================================
  var svcRows = document.querySelectorAll('.svc-row');
  if (svcRows.length && !reduce) (function () {
    var mob = window.innerWidth < 760;
    var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

    svcRows.forEach(function (row) {
      row.classList.add('fx-svc');
      // ---- 番号のスクランブル(中央に来たとき)----
      var num = row.querySelector('.mono');
      new MutationObserver(function () {
        if (row.classList.contains('is-on') && num && num.firstChild && typeof scramble === 'function') scramble(num.firstChild, 420);
      }).observe(row, { attributes: true, attributeFilter: ['class'] });

      // ---- アイコン ----
      var fig = row.querySelector('.svc-fig');
      if (fig) {
        // マウスのときは、カーソルに合わせて立体的に傾く
        if (fine) {
          row.addEventListener('pointermove', function (e) {
            var r = fig.getBoundingClientRect();
            var dx = clamp((e.clientX - (r.left + r.width / 2)) / 300, -1, 1), dy = clamp((e.clientY - (r.top + r.height / 2)) / 200, -1, 1);
            fig.style.transform = 'perspective(600px) rotateY(' + (dx * 16).toFixed(1) + 'deg) rotateX(' + (-dy * 14).toFixed(1) + 'deg)';
          });
          row.addEventListener('pointerleave', function () { fig.style.transform = ''; });
        }
      }
    });

    // ---- スクロールに合わせて、左右から寄ってくる ----
    var parts = [];
    svcRows.forEach(function (row) {
      var kids = row.children;
      Array.prototype.forEach.call(kids, function (k) {
        if (k.classList.contains('svc-fig')) return;
        var isDesc = k.tagName === 'DIV' && k.querySelector('p');
        parts.push({ row: row, el: k, dir: isDesc ? 1 : -1, h: k.querySelector('h3') });
      });
    });
    var tick = function () {
      var vh = window.innerHeight;
      parts.forEach(function (p) {
        var r = p.row.getBoundingClientRect();
        if (r.bottom < -50 || r.top > vh + 50) return;
        var q = clamp((vh - r.top) / (vh * .4), 0, 1);       // 行の上端が画面の下から 40% 上がるまで
        var e = 1 - Math.pow(1 - q, 3);
        p.el.style.translate = e < .999 ? ((1 - e) * p.dir * (mob ? 28 : 56)).toFixed(1) + 'px 0' : '';
        if (p.h) p.h.style.filter = e < .999 ? 'blur(' + ((1 - e) * 8).toFixed(1) + 'px)' : '';
      });
    };
    var tk = false;
    window.addEventListener('scroll', function () { if (!tk) { tk = true; requestAnimationFrame(function () { tk = false; tick(); }); } }, { passive: true });
    tick();
  })();

  // =========================================================
  // ④ ホバーで文字がスクランブル(マウスのときだけ)
  // =========================================================
  var POOLCH = 'アイウエオカキクケコサシスセソ#%&*+=<>/□■';
  var scramble = function (node, dur) {
    if (node.__scr) return;
    var fin = node.nodeValue, len = fin.length, t0 = null;
    node.__scr = true;
    var step = function (t) {
      if (t0 === null) t0 = t;
      var q = Math.min(1, (t - t0) / dur), k = Math.floor(q * len), s = fin.slice(0, k);
      for (var j = k; j < len; j++) s += /\s/.test(fin[j]) ? fin[j] : POOLCH[Math.floor(Math.random() * POOLCH.length)];
      node.nodeValue = s;
      if (q < 1) requestAnimationFrame(step); else { node.nodeValue = fin; node.__scr = false; }
    };
    requestAnimationFrame(step);
  };
  var lastText = function (el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n, last = null;
    while ((n = w.nextNode())) if (n.nodeValue.trim()) last = n;
    return last;
  };
  if (fine && !reduce) {
    document.querySelectorAll('.hd-nav a, .ft-nav a, .ul-link, .crumb a').forEach(function (a) {
      a.addEventListener('mouseenter', function () { var n = lastText(a); if (n) scramble(n, 380); });
    });
  }

  // =========================================================
  // ⑤ 入れ替わる単語:「Let's build your site.」の site が shop / brand / story … と切り替わる
  // =========================================================
  var WORDS = ['site', 'shop', 'brand', 'story', 'idea'];
  document.querySelectorAll('.cta .display em').forEach(function (em) {
    if (reduce) return;
    var i = 0, timer = 0, vis = false;
    em.classList.add('cycle');
    var next = function () {
      i = (i + 1) % WORDS.length;
      // 見出しの演出で 1 文字ずつ分割されているので、ふつうの文字に戻してから差し替える
      em.textContent = WORDS[i];
      var n = em.firstChild;
      em.classList.remove('is-swap'); void em.offsetWidth; em.classList.add('is-swap');
      scramble(n, 420);
    };
    var run = function () { clearInterval(timer); if (vis) timer = setInterval(next, 2400); };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { vis = es[0].isIntersecting; run(); }).observe(em);
    }
  });
})();

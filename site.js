// 学サイト 全ページ共通スクリプト(v3 PIXEL BUILD)
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var C = { ink: '#0e0f11', paper: '#ffffff', paper2: '#ebebe8', white: '#ffffff', pool: '#3fc1c9', orange: '#1f3a5f' };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var vh = function () { return window.innerHeight; };
  // 固定(sticky)セクションの進み具合 0〜1
  var progressOf = function (sec) {
    var r = sec.getBoundingClientRect();
    return clamp(-r.top / Math.max(1, r.height - vh()), 0, 1);
  };
  var onScrollFns = [];
  var onScroll = function (fn) { onScrollFns.push(fn); };
  var ticking = false;
  var runScroll = function () {
    ticking = false;
    for (var i = 0; i < onScrollFns.length; i++) onScrollFns[i]();
  };
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(runScroll); }
  }, { passive: true });
  window.addEventListener('resize', function () { requestAnimationFrame(runScroll); });

  // ---------- オープニング(セッション初回のみ):クジラの動画 → 終わったら本編へ ----------
  var whale = document.querySelector('.whale');
  var endIntro = function () {
    root.classList.remove('is-loading', 'intro-playing');
    window.dispatchEvent(new Event('scroll'));
  };
  if (whale && (root.classList.contains('no-intro') || reduce)) { whale.remove(); whale = null; }
  if (!whale) {
    if (root.classList.contains('is-loading') && !document.querySelector('.tri')) endIntro();
  } else {
    var wv = whale.querySelector('video');
    var whaleDone = false;
    var endWhale = function () {
      if (whaleDone) return;
      whaleDone = true;
      whale.classList.add('is-done');
      try { wv.pause(); } catch (e) {}
      endIntro();
      setTimeout(function () { whale.remove(); }, 950);
    };
    // 自動再生できない環境(低電力モードなど)は、最後のロゴを静止画で見せてから進む
    var showStill = function () {
      if (whaleDone) return;
      whale.classList.add('is-still');
      setTimeout(endWhale, 1600);
    };
    wv.addEventListener('ended', endWhale);
    wv.addEventListener('error', showStill);
    var pr = wv.play();
    if (pr && pr.catch) pr.catch(showStill);
    // 読み込みが遅すぎるときの保険
    var guard = setTimeout(function () { if (wv.paused || wv.currentTime === 0) showStill(); }, 4000);
    wv.addEventListener('playing', function () { clearTimeout(guard); whale.classList.add('is-playing'); });
  }

  // ---------- オープニング(セッション初回のみ):3分割の動画を同時に再生 → スクロールで上にスライドして本編へ ----------
  var tri = document.querySelector('.tri');
  if (tri && (root.classList.contains('no-intro') || reduce)) { tri.remove(); tri = null; }
  if (tri) {
    var triVideos = Array.prototype.slice.call(tri.querySelectorAll('video'));
    var triDone = false;
    var endTri = function () {
      if (triDone) return;
      triDone = true;
      window.scrollTo(0, 0);
      tri.classList.add('is-done');
      // スライドが終わるまではスクロールを止めたまま(勢いで本編が先に流れないように)
      setTimeout(function () {
        window.removeEventListener('wheel', onTriWheel);
        window.removeEventListener('touchstart', onTriTouchStart);
        window.removeEventListener('touchmove', onTriTouchMove);
        window.removeEventListener('keydown', onTriKey);
        triVideos.forEach(function (v) { try { v.pause(); } catch (e) {} });
        tri.remove();
        window.scrollTo(0, 0);
        endIntro();
        if (window.__lenis) { window.__lenis.scrollTo(0, { immediate: true }); window.__lenis.start(); }
      }, 1050);
    };
    // 下向きのスクロール操作(ホイール / スワイプ / キー)が来たら切り替える
    var onTriWheel = function (e) { e.preventDefault(); if (e.deltaY > 0) endTri(); };
    var touchY = null;
    var onTriTouchStart = function (e) { touchY = e.touches[0].clientY; };
    var onTriTouchMove = function (e) {
      e.preventDefault();
      if (touchY !== null && touchY - e.touches[0].clientY > 30) endTri();
    };
    var onTriKey = function (e) {
      if (['ArrowDown', 'PageDown', ' ', 'Spacebar', 'Enter'].indexOf(e.key) > -1) { e.preventDefault(); endTri(); }
    };
    window.addEventListener('wheel', onTriWheel, { passive: false });
    window.addEventListener('touchstart', onTriTouchStart, { passive: true });
    window.addEventListener('touchmove', onTriTouchMove, { passive: false });
    window.addEventListener('keydown', onTriKey);
    tri.querySelector('.tri-hint').addEventListener('click', endTri);
    // 3本そろえて同時に再生(自動再生できない環境では最初のコマのまま。スクロールすれば本編へ)
    var startAll = function () {
      triVideos.forEach(function (v) { try { v.currentTime = 0; } catch (e) {} var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); });
    };
    var ready = 0;
    triVideos.forEach(function (v) {
      if (v.readyState >= 3) ready++;
      else v.addEventListener('canplay', function () { if (++ready === triVideos.length) startAll(); }, { once: true });
    });
    if (ready === triVideos.length) startAll();
    setTimeout(function () { if (!triDone && triVideos.some(function (v) { return v.paused; })) startAll(); }, 3000);
  }

  // ---------- なめらかスクロール(Lenis) ----------
  var lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new window.Lenis({ lerp: 0.11, wheelMultiplier: 1 });
    window.__lenis = lenis;
    if (tri && document.body.contains(tri)) lenis.stop(); // オープニング中は止めておく(endTri で再開)
    var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    document.querySelectorAll('a[href="#top"]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); lenis.scrollTo(0); });
    });
  }

  // ---------- ヘッダー:下で隠れて上で出る / 下のセクションの色に合わせる ----------
  var hd = document.querySelector('.hd');
  var menuToggle = document.getElementById('menu-toggle');
  if (hd) {
    var lastY = window.scrollY;
    var themed = document.querySelectorAll('[data-theme]');
    onScroll(function () {
      var y = window.scrollY;
      var open = menuToggle && menuToggle.checked;
      if (!open && y > 200 && y > lastY + 3) hd.classList.add('is-hidden');
      else if (y < lastY - 3 || y <= 200) hd.classList.remove('is-hidden');
      lastY = y;
      var on = 'paper';
      for (var i = 0; i < themed.length; i++) {
        var r = themed[i].getBoundingClientRect();
        if (r.top <= 40 && r.bottom > 40) on = themed[i].getAttribute('data-theme');
      }
      hd.setAttribute('data-on', on);
    });
  }
  if (menuToggle) {
    menuToggle.addEventListener('change', function () {
      if (lenis) { if (menuToggle.checked) lenis.stop(); else lenis.start(); }
      root.style.overflow = menuToggle.checked ? 'hidden' : '';
    });
    document.querySelectorAll('.menu a').forEach(function (a) {
      a.addEventListener('click', function () { menuToggle.checked = false; menuToggle.dispatchEvent(new Event('change')); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuToggle.checked) { menuToggle.checked = false; menuToggle.dispatchEvent(new Event('change')); }
    });
  }

  // ---------- 文字を 1 字ずつ包む(見出しのせり上がり用) ----------
  function wrapChars(el) {
    var i = 0;
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          Array.from(n.textContent).forEach(function (ch) {
            if (ch === '\n') return;
            if (ch === ' ') { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var s = document.createElement('span'); s.textContent = ch; s.style.setProperty('--i', i++);
            w.appendChild(s); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR' && n.tagName !== 'RT' && n.tagName !== 'IMG') {
          walk(n);
        }
      });
    };
    walk(el);
    el.classList.add('split');
  }
  document.querySelectorAll('[data-split]').forEach(wrapChars);

  // ---------- スクロールで表示 ----------
  var rvs = document.querySelectorAll('[data-rv], .split');
  if (!('IntersectionObserver' in window) || reduce) {
    rvs.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    rvs.forEach(function (el) { io.observe(el); });
  }

  // ---------- 1 文字ずつ灯る文章 ----------
  var lit = document.querySelector('.lit');
  if (lit && !reduce) {
    var walkLit = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          Array.from(n.textContent).forEach(function (ch) {
            if (/\s/.test(ch)) { frag.appendChild(document.createTextNode(ch)); return; }
            var s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; frag.appendChild(s);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && !n.classList.contains('chip-img') && n.tagName !== 'RT') walkLit(n);
      });
    };
    walkLit(lit);
    var chs = lit.querySelectorAll('.ch');
    root.classList.add('js-lit');
    onScroll(function () {
      var r = lit.getBoundingClientRect();
      var p = (vh() * 0.88 - r.top) / (r.height + vh() * 0.35);
      var n = Math.round(clamp(p, 0, 1) * chs.length);
      for (var i = 0; i < chs.length; i++) chs[i].classList.toggle('on', i < n);
    });
  }

  // ---------- 数字:巨大な数字が 0 → 2 → 24 と回る ----------
  var nums = document.querySelector('.numbers');
  if (nums) {
    var reel = nums.querySelector('.num-reel');
    var items = nums.querySelectorAll('.num-item');
    var idx = nums.querySelector('.num-idx');
    onScroll(function () {
      // スクロール量にそのまま合わせて回す(数字ごとに止まって見せる区間あり)
      //  0〜.18 0円で静止 → .18〜.34 回る → .34〜.58 2万円で静止 → .58〜.74 回る → .74〜1 24時間で静止
      var p = progressOf(nums);
      var seg = function (a, b) { var t = clamp((p - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
      var f = seg(.18, .34) + seg(.58, .74);
      reel.style.setProperty('--s', f.toFixed(4));
      var s = Math.round(f);
      items.forEach(function (it, i) { it.classList.toggle('on', i === s); });
      if (idx) idx.textContent = '0' + (s + 1) + ' / 03';
    });
  }

  // ---------- 制作実績:カードが弧を描いて流れる ----------
  var works = document.querySelector('.works');
  if (works) {
    var cards = Array.prototype.slice.call(works.querySelectorAll('.arc-card'));
    var metaH = works.querySelector('.works-meta h3'), metaP = works.querySelector('.works-meta p');
    var go = works.querySelector('.works-go'), active = null;
    // 枚数に応じてスクロール量を調整(少ないうちは短く)
    works.style.height = Math.min(480, 300 + cards.length * 40) + 'vh';
    var place = function () {
      var p = reduce ? .5 : progressOf(works);
      var W = window.innerWidth, H = vh();
      var cw = W < 760 ? W * .62 : Math.min(W * .26, 420);
      var R = Math.max(W * 1.15, 900);
      var cy = H * (W < 760 ? .6 : .56) + R;
      var step = (cw * 1.18) / R;
      // p=0 で 1 枚目が右から入り、p=1 で最後の 1 枚が左へ抜ける
      var shift = -1.6 + p * (cards.length - 1 + 3.2);
      works.style.setProperty('--cw', cw + 'px');
      // 中央に一番近いカードのサイト名・説明・リンクを下に表示
      var cur = cards[Math.max(0, Math.min(cards.length - 1, Math.round(shift)))];
      if (cur && cur !== active) {
        active = cur;
        if (metaH) metaH.textContent = cur.getAttribute('data-name') || '';
        if (metaP) metaP.textContent = cur.getAttribute('data-desc') || '';
        if (go) go.setAttribute('href', cur.getAttribute('href'));
      }
      cards.forEach(function (c, i) {
        var a = (i - shift) * step;
        var x = R * Math.sin(a), y = cy - R * Math.cos(a) - cw * .3125;
        c.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + (a * 57.2958).toFixed(2) + 'deg)';
      });
    };
    onScroll(place);
    place();
  }

  // ---------- 追従の相談ボタン:ヒーロー・締めの CTA・フッターでは隠す ----------
  var fl = document.querySelector('.float');
  var hideAt = document.querySelectorAll('.hero, .numbers, .stack, .works, .xsec, .cta, .ft, .ph');
  if (fl && hideAt.length && 'IntersectionObserver' in window) {
    var seen = new Set();
    var fio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      fl.classList.toggle('is-hidden', seen.size > 0);
    });
    hideAt.forEach(function (el) { fio.observe(el); });
  }

  // ---------- 全ページ共通:左下のスクロール量メーター(ヒーローの「Scroll to build」と同じ見た目) ----------
  var pm = document.createElement('p');
  pm.className = 'pg-meter mono';
  pm.setAttribute('aria-hidden', 'true');
  pm.innerHTML = '<span>Scroll</span><span class="pg-bar"><i></i></span><span class="pg-num">0%</span>';
  document.body.appendChild(pm);
  var pmNum = pm.querySelector('.pg-num');
  var pmThemed = document.querySelectorAll('[data-theme]');
  var pmHero = document.querySelector('.hero');
  onScroll(function () {
    var max = Math.max(1, document.documentElement.scrollHeight - vh());
    var p = clamp(window.scrollY / max, 0, 1);
    pm.style.setProperty('--p', p);
    pmNum.textContent = Math.round(p * 100) + '%';
    // メーターの位置(画面の下端)にあるセクションの色に合わせる
    var y = vh() - 24, on = 'paper';
    for (var i = 0; i < pmThemed.length; i++) {
      var r = pmThemed[i].getBoundingClientRect();
      if (r.top <= y && r.bottom > y) on = pmThemed[i].getAttribute('data-theme');
    }
    pm.setAttribute('data-on', on);
    // トップのヒーローには専用のメーターがあるので、その間は隠す
    var ftb = document.querySelector('.ft-bottom');
    pm.classList.toggle('is-hidden', (!!pmHero && pmHero.getBoundingClientRect().bottom > vh() * .5) || (!!ftb && ftb.getBoundingClientRect().top < vh() - 10));
  });

  runScroll();


  // ---------- 見出しの文字がランダムな記号から本来の文字に変わる(Sui の ScrambleText 風) ----------
  var scr = document.querySelectorAll('[data-scramble]');
  if (scr.length && 'IntersectionObserver' in window && !reduce) {
    var POOL = 'アイウエオカキクケコサシスセソ01#%&*+=<>/▪︎□';
    var scramble = function (el) {
      var final = el.textContent, len = final.length, t0 = null, DUR = 1100;
      var step = function (t) {
        if (t0 === null) t0 = t;
        var p = Math.min(1, (t - t0) / DUR), n = Math.floor(p * len), out = final.slice(0, n);
        for (var i = n; i < len; i++) out += final[i] === ' ' ? ' ' : POOL[Math.floor(Math.random() * POOL.length)];
        el.textContent = out;
        if (p < 1) requestAnimationFrame(step); else el.textContent = final;
      };
      requestAnimationFrame(step);
    };
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        sio.unobserve(e.target);
        setTimeout(function () { scramble(e.target); }, 300);
      });
    }, { threshold: 0.6 });
    scr.forEach(function (el) { el.setAttribute('aria-label', el.textContent); sio.observe(el); });
  }

  // =========================================================
  // セクションの切り替わり演出(Sui を参照)
  // =========================================================

  // (光の縞のトランジションは廃止。セクションの切り替えは fx.js の「せり上がるシート」に置き換え)

  // ② パネルが角丸の細い形から全幅に広がって現れる
  var clips = document.querySelectorAll('[data-clip]');
  if (clips.length && !reduce) {
    onScroll(function () {
      var H = vh();
      clips.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top > H || r.bottom < 0) return;
        var q = clamp(r.top / (H * .9), 0, 1);
        q = q * q;
        el.style.clipPath = q > .001 ? 'inset(0 ' + (q * 9).toFixed(2) + '% round ' + (q * 56).toFixed(1) + 'px)' : '';
      });
    });
  }

  // ③ 文字を 1 字ずつタイプする(ブロックカーソル付き。レイアウトは崩さない)
  var typers = document.querySelectorAll('[data-type]');
  if (typers.length && 'IntersectionObserver' in window && !reduce) {
    typers.forEach(function (el) {
      var txt = el.textContent;
      el.setAttribute('aria-label', txt);
      el.innerHTML = '';
      Array.from(txt).forEach(function (ch) {
        var s = document.createElement('span'); s.className = 'tc'; s.textContent = ch; s.setAttribute('aria-hidden', 'true'); el.appendChild(s);
      });
    });
    var tio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        tio.unobserve(e.target);
        var cs = e.target.querySelectorAll('.tc'), i = 0;
        var tick = function () {
          if (i > 0) { cs[i - 1].classList.remove('cur'); cs[i - 1].classList.add('on'); }
          if (i >= cs.length) return;
          cs[i].classList.add('cur'); i++;
          setTimeout(tick, 42);
        };
        setTimeout(tick, 200);
      });
    }, { threshold: 0.8 });
    typers.forEach(function (el) { tio.observe(el); });
  }

  // ④ 英字ラベルがランダムな記号から元の文字へ
  var tags = document.querySelectorAll('.tag, .head-row .mono');
  if (tags.length && 'IntersectionObserver' in window && !reduce) {
    var POOL_EN = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#%_<>';
    var scrambleEn = function (el) {
      var node = null;
      for (var k = el.childNodes.length - 1; k >= 0; k--) if (el.childNodes[k].nodeType === 3 && el.childNodes[k].textContent.trim()) { node = el.childNodes[k]; break; }
      if (!node) return;
      var fin = node.textContent, t0 = null;
      var step = function (t) {
        if (t0 === null) t0 = t;
        var p = Math.min(1, (t - t0) / 700), n = Math.floor(p * fin.length), s = fin.slice(0, n);
        for (var i = n; i < fin.length; i++) s += fin[i] === ' ' ? ' ' : POOL_EN[Math.floor(Math.random() * POOL_EN.length)];
        node.textContent = s;
        if (p < 1) requestAnimationFrame(step); else node.textContent = fin;
      };
      requestAnimationFrame(step);
    };
    var gio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { gio.unobserve(e.target); scrambleEn(e.target); } });
    }, { threshold: 1 });
    tags.forEach(function (el) { gio.observe(el); });
  }

  // ⑤ 一覧で、画面の中央にある行が自動でハイライトされる
  var rows = document.querySelectorAll('.svc-row');
  if (rows.length && !reduce) {
    onScroll(function () {
      var mid = vh() * .5, best = null, bd = 1e9;
      rows.forEach(function (r) {
        var b = r.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - mid);
        if (b.bottom > 0 && b.top < vh() && d < bd) { bd = d; best = r; }
      });
      rows.forEach(function (r) { r.classList.toggle('is-on', r === best && bd < vh() * .3); });
    });
  }

  // ⑥ 数字のカウントアップ(data-count。3 桁区切りも保つ)
  var counts = document.querySelectorAll('[data-count]');
  if (counts.length && 'IntersectionObserver' in window && !reduce) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        var el = e.target, to = parseFloat(el.getAttribute('data-count')), t0 = null;
        var step = function (t) {
          if (t0 === null) t0 = t;
          var p = Math.min(1, (t - t0) / 1300), v = Math.round(to * (1 - Math.pow(1 - p, 4)));
          el.textContent = v.toLocaleString('ja-JP');
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    counts.forEach(function (el) { cio.observe(el); });
  }

  // ぼかしから現れる見出しも、スクロール表示の対象にする
  if ('IntersectionObserver' in window && !reduce) {
    var bio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); bio.unobserve(e.target); } });
    }, { threshold: 0.2 });
    document.querySelectorAll('[data-blur]').forEach(function (el) { bio.observe(el); });
  }
  runScroll();
})();

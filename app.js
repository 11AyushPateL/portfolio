(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- matrix rain ----------
  var canvas = document.getElementById('rain');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var glyphs = 'アカサタナハマヤラワ0123456789ABCDEF<>/{}$#*+=';
    var size = 14;
    var cols = 0;
    var drops = [];
    var raf = null;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      cols = Math.floor(canvas.width / size);
      drops = [];
      for (var i = 0; i < cols; i++) drops.push(Math.random() * -60);
    }

    function draw() {
      ctx.fillStyle = 'rgba(4, 7, 11, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = size + 'px monospace';
      for (var i = 0; i < cols; i++) {
        var ch = glyphs.charAt(Math.floor(Math.random() * glyphs.length));
        var y = drops[i] * size;
        ctx.fillStyle = Math.random() > 0.975 ? '#b8ffe4' : '#00ff9c';
        ctx.fillText(ch, i * size, y);
        if (y > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 1;
      }
    }

    function loop() {
      draw();
      raf = window.requestAnimationFrame(loop);
    }

    function start() {
      if (!reduce && raf === null) raf = window.requestAnimationFrame(loop);
    }

    function stop() {
      if (raf !== null) {
        window.cancelAnimationFrame(raf);
        raf = null;
      }
    }

    resize();
    window.addEventListener('resize', function () {
      resize();
      if (reduce) draw();
    });
    if (reduce) {
      draw();
    } else {
      start();
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else start();
    });
  }

  // ---------- typing roles ----------
  var typed = document.getElementById('typed');
  if (typed && !reduce) {
    var phrases = [
      'SOC Detection Engineering',
      'DFIR Tooling',
      'GRC Automation',
      'Incident Response',
      'Digital Forensics & InfoSec'
    ];
    var pi = 0;
    var ci = 0;
    var deleting = false;

    var tick = function () {
      var phrase = phrases[pi];
      if (!deleting) {
        ci++;
        typed.textContent = phrase.slice(0, ci);
        if (ci === phrase.length) {
          deleting = true;
          window.setTimeout(tick, 1800);
          return;
        }
        window.setTimeout(tick, 55 + Math.random() * 45);
      } else {
        ci--;
        typed.textContent = phrase.slice(0, ci);
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % phrases.length;
          window.setTimeout(tick, 350);
          return;
        }
        window.setTimeout(tick, 28);
      }
    };

    typed.textContent = '';
    window.setTimeout(tick, 600);
  }

  // ---------- project filter ----------
  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('#project-grid .card');

  function applyFilter(filter) {
    for (var i = 0; i < cards.length; i++) {
      var cat = cards[i].getAttribute('data-cat') || '';
      var show = filter === 'all' || cat === 'all' || cat.split(' ').indexOf(filter) !== -1;
      cards[i].classList.toggle('hidden', !show);
    }
  }

  for (var i = 0; i < chips.length; i++) {
    chips[i].addEventListener('click', function () {
      for (var j = 0; j < chips.length; j++) chips[j].setAttribute('aria-pressed', 'false');
      this.setAttribute('aria-pressed', 'true');
      applyFilter(this.getAttribute('data-filter'));
    });
  }

  // ---------- scroll reveal ----------
  if ('IntersectionObserver' in window && !reduce) {
    var revealEls = document.querySelectorAll('.reveal');
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      for (var k = 0; k < entries.length; k++) {
        if (entries[k].isIntersecting) {
          entries[k].target.classList.add('in');
          io.unobserve(entries[k].target);
        }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    for (var m = 0; m < revealEls.length; m++) io.observe(revealEls[m]);
  }
})();

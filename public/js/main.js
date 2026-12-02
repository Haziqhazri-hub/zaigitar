(function () {
  var WA_NUMBER = '60162112087';

  function clean(v) {
    return (v || '').replace(/\s+/g, ' ').trim();
  }

  function buildMessage() {
    var nama = clean(document.getElementById('n').value);
    var model = clean(document.getElementById('g').value);
    var masalah = clean(document.getElementById('m').value);
    var blocks = ['Hi Zai Gitar, ' + (nama ? 'saya ' + nama + '.' : 'saya berminat dengan servis gitar anda.')];
    if (model && masalah) blocks.push('Saya ada gitar ' + model + ' dengan masalah: ' + masalah);
    else if (model) blocks.push('Saya ada gitar ' + model + ' yang perlukan servis.');
    else if (masalah) blocks.push('Gitar saya ada masalah: ' + masalah);
    blocks.push('Boleh advice servis yang sesuai? Terima kasih.');
    return blocks.join('\n\n');
  }

  var link = document.getElementById('wa-send');
  function updateLink() {
    if (link) link.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(buildMessage());
  }
  ['n', 'g', 'm'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', updateLink);
  });
  updateLink();

  // Hormati tetapan "kurangkan gerakan": jangan autoplay klip.
  var video = document.getElementById('proses-video');
  if (video && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.removeAttribute('autoplay');
    video.pause();
    video.setAttribute('controls', '');
  }

  // FAQ: satu sahaja terbuka pada satu masa, dengan transisi tinggi.
  var faq = Array.prototype.slice.call(document.querySelectorAll('.zg-faq details'));
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DUR = reduce ? 0 : 320;
  function animate(d, from, to, done) {
    if (d._anim) d._anim.cancel();
    d.style.overflow = 'hidden';
    d._anim = d.animate({ height: [from + 'px', to + 'px'] }, { duration: DUR, easing: 'ease' });
    d._anim.onfinish = d._anim.oncancel = function () {
      d._anim = null; d.style.height = ''; d.style.overflow = '';
      if (done) done();
    };
  }
  function closeIt(d) {
    if (!d.open) return;
    var s = d.querySelector('summary');
    animate(d, d.offsetHeight, s.offsetHeight + 2, function () { d.removeAttribute('open'); });
  }
  function openIt(d) {
    var s = d.querySelector('summary');
    var start = d.offsetHeight;
    d.setAttribute('open', '');
    animate(d, start, s.offsetHeight + d.querySelector('p').offsetHeight + 2);
  }
  faq.forEach(function (d) {
    d.querySelector('summary').addEventListener('click', function (e) {
      e.preventDefault();
      if (d.open && !d._closing) { closeIt(d); return; }
      faq.forEach(function (o) { if (o !== d) closeIt(o); });
      openIt(d);
    });
  });

  // Animasi muncul bila skrol ke bawah.
  var root = document.documentElement;
  var secs = ['proses', 'kenapa', 'servis', 'info', 'faq', 'hubungi'].map(function (id) { return document.getElementById(id); });
  var faqEl = document.getElementById('faq');
  if (faqEl && faqEl.nextElementSibling) secs.splice(5, 0, faqEl.nextElementSibling); // jalur CTA
  var targets = [];
  secs.forEach(function (sec) {
    if (!sec) return;
    Array.prototype.forEach.call(sec.children, function (c) {
      var kids = getComputedStyle(c).display === 'grid' && c.children.length > 1 && c.id !== 'proses' ? c.children : [c];
      Array.prototype.forEach.call(kids, function (k, i) {
        k.classList.add('zg-rv');
        k.style.setProperty('--d', Math.min(i, 5) * 0.09 + 's');
        targets.push(k);
      });
    });
  });
  if ('IntersectionObserver' in window && !reduce) {
    root.classList.add('zg-js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('zg-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  }

  // Butang ke atas.
  var top = document.createElement('button');
  top.className = 'zg-top';
  top.type = 'button';
  top.setAttribute('aria-label', 'Kembali ke atas');
  top.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(top);
  top.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      top.classList.toggle('zg-show', window.scrollY > 400);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

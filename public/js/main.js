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
})();

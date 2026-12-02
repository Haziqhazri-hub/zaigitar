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
})();

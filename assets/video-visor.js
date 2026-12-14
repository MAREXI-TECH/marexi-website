// Visor de vídeo «inmersivo» (P125): al pulsar un elemento con data-video se abre el vídeo centrado,
// con el fondo oscurecido. Sin servicios externos ni cookies: los vídeos están alojados en la propia web.
// Uso en la página:
//   <button class="vv-card" data-video="/tedepad/video-en.mp4" data-video-es="/tedepad/video-es.mp4"
//           data-poster="/tedepad/video-portada.jpg" data-title="…">…</button>
// data-video-es es opcional (si no está, se usa el mismo vídeo en las dos versiones).
// data-subs-en (opcional): subtítulos WebVTT en inglés que solo se muestran en la versión inglesa
// (p. ej. Tedepad, donde se habla en español).
// El vídeo no se descarga hasta que se pulsa. Cierra con Esc, con el botón ✕ o pulsando fuera.
(function () {
  var visor, video, titulo, ultimoFoco;
  function es() { return (document.documentElement.lang || '').slice(0, 2) === 'es'; }
  function crear() {
    visor = document.createElement('div');
    visor.className = 'vv-visor';
    visor.setAttribute('role', 'dialog');
    visor.setAttribute('aria-modal', 'true');
    visor.hidden = true;
    visor.innerHTML = '<div class="vv-caja"><div class="vv-cab"><span class="vv-titulo"></span>' +
      '<button type="button" class="vv-cerrar" aria-label="Close">✕</button></div>' +
      '<video controls playsinline preload="none"></video></div>';
    document.body.appendChild(visor);
    video = visor.querySelector('video');
    titulo = visor.querySelector('.vv-titulo');
    visor.addEventListener('click', function (e) { if (e.target === visor || e.target.closest('.vv-cerrar')) cerrar(); });
  }
  function abrir(el) {
    if (!visor) crear();
    var src = (es() && el.getAttribute('data-video-es')) || el.getAttribute('data-video');
    var t = el.getAttribute('data-title') || '';
    titulo.textContent = t;
    visor.setAttribute('aria-label', t || 'Video');
    visor.querySelector('.vv-cerrar').setAttribute('aria-label', es() ? 'Cerrar' : 'Close');
    video.poster = el.getAttribute('data-poster') || '';
    [].slice.call(video.querySelectorAll('track')).forEach(function (t) { t.remove(); });
    var subs = !es() && el.getAttribute('data-subs-en');
    if (subs) {
      var tr = document.createElement('track');
      tr.kind = 'subtitles'; tr.srclang = 'en'; tr.label = 'English'; tr.src = subs; tr.default = true;
      video.appendChild(tr);
      tr.addEventListener('load', function () { tr.track.mode = 'showing'; });
      if (tr.track) tr.track.mode = 'showing';
    }
    video.src = src;
    ultimoFoco = document.activeElement;
    visor.hidden = false;
    document.documentElement.classList.add('vv-abierto');
    visor.querySelector('.vv-cerrar').focus();
    var p = video.play(); if (p && p.catch) p.catch(function () {});
  }
  function cerrar() {
    if (!visor || visor.hidden) return;
    video.pause();
    video.removeAttribute('src'); video.load();
    visor.hidden = true;
    document.documentElement.classList.remove('vv-abierto');
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-video]');
    if (el) { e.preventDefault(); abrir(el); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
})();

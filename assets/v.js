// Analítica de visitas propia de marexi.com (P75): sin cookies y sin guardar nada en el dispositivo.
// Envía una sola vez por página: la ruta (sin parámetros), el dominio de la página anterior y el idioma del navegador.
// No envía nada si el visitante pide no ser seguido (Do Not Track / Global Privacy Control), fuera de marexi.com
// (vistas previas, copias locales) ni en navegadores automatizados. Una página precargada por el navegador y que el
// visitante no llega a ver no se cuenta (solo cuando se muestra de verdad).
(function () {
  try {
    var n = navigator;
    if (location.protocol !== 'https:' || n.webdriver || n.globalPrivacyControl ||
        n.doNotTrack === '1' || window.doNotTrack === '1' || !n.sendBeacon) return;
    if (location.hostname.replace(/^www\./, '') !== 'marexi.com') return;
    var enviar = function () {
      try {
        var r = '';
        try { if (document.referrer) r = new URL(document.referrer).hostname; } catch (e) {}
        var d = JSON.stringify({ p: location.pathname, r: r, l: (n.language || '').slice(0, 2).toLowerCase() });
        n.sendBeacon('https://api.marexi.com/v.php', new Blob([d], { type: 'text/plain' }));
      } catch (e) {}
    };
    if (document.prerendering) document.addEventListener('prerenderingchange', enviar, { once: true });
    else enviar();
  } catch (e) {}
})();

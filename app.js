/* Makes the site installable, and shows how on the landing page. */
{
  navigator.serviceWorker?.register('sw.js').catch(() => {});
  const box = document.getElementById('getapp'), installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (box && !installed) {
    const how = document.getElementById('how'), button = document.getElementById('install'), ua = navigator.userAgent;
    const ios = /iPhone|iPad|iPod/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1), android = /Android/.test(ua), qr = location.hash === '#app';
    const show = t => { how.textContent = t; box.hidden = false; };
    if (qr) document.querySelector('main').classList.add('fromqr');
    if (ios) show('To keep this on your phone, tap Share, then Add to Home Screen.');
    else if (android) show('To keep this on your phone, open the browser menu and choose Install app or Add to Home screen.');
    else if (qr) show('To install this, open it on your phone, or look for the install option in your browser’s address bar.');
    addEventListener('beforeinstallprompt', e => { e.preventDefault(); show('Keep this on your device, with no app store needed.'); button.hidden = false; button.onclick = async () => { button.hidden = true; e.prompt(); await e.userChoice; box.hidden = true; }; });
    addEventListener('appinstalled', () => { box.hidden = true; });
  }
}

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

/* The ethics tab at the bottom of every page. Edit the wording here. */
{
  const tab = document.createElement('details'); tab.className = 'ethics';
  tab.innerHTML = `<summary>Made with AI: ethics and checking</summary>
<div class="ethics-text">
<h2>This tool was made with AI</h2>
<p>The pages, legal summaries and reading notes were written with Claude, an AI system made by Anthropic. AI can sound certain and still be wrong, so <strong>everything here needs to be fact-checked</strong>. Compare the advice with the law itself, and read an article before you cite it.</p>
<h2>Using AI is not value free</h2>
<ul>
<li><strong>Whose work it learned from.</strong> The image recognition was trained on hundreds of millions of pictures and captions collected from the internet, which raises the same questions about consent and copyright that this tool asks of you.</li>
<li><strong>Whose view it reflects.</strong> It mostly knows Western and Japanese characters, global brands, and European or American artists. The legal advice covers only the UK and EU.</li>
<li><strong>Who carries the cost.</strong> AI often depends on low-paid people who label and moderate data, and it may change or replace paid creative work. It also uses energy and water. <em>We have left that last claim without a source on purpose: how much does it use, and who says so? Try to fact-check it.</em></li>
<li><strong>Who is responsible.</strong> A few large companies shape many of these systems, but what you make and publish with them is still your decision.</li>
</ul>
<p>Before you use AI, it is worth asking whether the task needs it, and whether you would be comfortable telling your audience. <a href="scholarship.html#ethics">Read research on consent, payment and bias</a>.</p>
</div>`;
  document.body.append(tab);
  tab.querySelector('a').addEventListener('click', () => { tab.open = false; });
  addEventListener('keydown', e => { if (e.key === 'Escape' && tab.open) { tab.open = false; tab.querySelector('summary').focus(); } });
}

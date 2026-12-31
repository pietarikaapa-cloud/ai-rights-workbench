/* Runs the check page. Nothing is sent anywhere or stored. */
{
  const $ = id => document.getElementById(id);
  const el = (t, text, cls) => { const e = document.createElement(t); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const out = (text, href) => { const a = el('a', text); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };
  let mode, mat = null, use = null, parts = new Set(), none = false, url = null, turn = 0, touched = new Set(), clues = [], opened = new Set();

  function start() {
    mode = location.hash === '#found' ? 'found' : 'own'; const own = mode === 'own';
    document.title = $('title').textContent = own ? 'Check my own work' : 'Check existing work';
    $('swap').textContent = own ? 'Check existing work instead' : 'Check my own work instead'; $('swap').href = own ? '#found' : '#own';
    $('q2').textContent = 'What do you want to do with it?'; $('q3').textContent = own ? 'Does it include anything that isn’t entirely yours?' : 'What else is in it?';
    use = null; parts = new Set(); none = false; clear(); scrollTo(0, 0);
  }
  function clear() { turn++; mat = null; use = null; parts = new Set(); none = false; touched = new Set(); clues = []; $('found').textContent = ''; if (url) URL.revokeObjectURL(url); url = null; $('media').replaceChildren(); $('err').textContent = ''; draw(); }

  function add(m) {
    turn++; mat = m; $('err').textContent = ''; let n;
    if (m.kind === 'text') n = el('div', m.text, 'words');
    else if (m.kind === 'link') { if (m.embed) { n = el('iframe'); n.title = 'Video'; n.allow = 'encrypted-media; fullscreen; picture-in-picture'; n.allowFullscreen = true; n.referrerPolicy = 'strict-origin-when-cross-origin'; n.src = m.embed; } else { n = el('p', null, 'words'); n.append(out(m.href, m.href)); } }
    else { n = el(m.kind === 'image' ? 'img' : m.kind); if (m.kind === 'image') n.alt = m.name; else n.controls = true; n.src = m.src; }
    $('media').replaceChildren(n); $('what').replaceChildren(m.embed ? out('Open on ' + m.name, m.href) : document.createTextNode(m.name)); draw(); $('s2').scrollIntoView({ block: 'nearest' });
  }

  /* Runs each check in turn, shows what it noticed and ticks suggestions the student hasn't already dealt with. */
  async function look(jobs, end) {
    const mine = turn, box = $('found'); let failed = 0; clues = []; box.textContent = 'Looking at what’s in it…';
    for (const job of jobs) {
      let got = []; try { got = await job(); } catch { failed++; } if (mine !== turn) return;
      for (const [part, say] of got) if (!clues.some(c => c[1] === say)) { clues.push([part, say]); if (!touched.has(part) && !none && PARTS[part]?.[mode]) parts.add(part); }
      const list = clues.map(c => c[1]); box.textContent = (list.length ? 'Noticed ' + (list.length > 1 ? list.slice(0, -1).join(', ') + ' and ' + list.at(-1) : list[0]) + '.' : '') + (job === jobs.at(-1) ? '' : ' Still looking. The first time takes longer.'); draw();
    }
    if (!clues.length) box.textContent = 'Nothing recognised, which doesn’t mean it is clear to use.'; if (failed) box.textContent = mat.embed ? 'The player didn’t share a title, so choose what applies yourself.' : box.textContent + ' Some checks couldn’t run in this browser.'; if (end) box.textContent += ' ' + end;
  }

  function options(box, list, on, pick) {
    box.replaceChildren(...list.map(([v, t]) => { const b = el('button', t, 'opt'); b.type = 'button'; b.dataset.v = v; b.setAttribute('aria-pressed', on(v)); b.onclick = () => { pick(v); draw(); box.querySelector(`[data-v="${v}"]`).focus({ preventScroll: true }); }; return b; }));
  }
  /* Most pressing first, with the student's own contribution at the end. */
  const answers = () => [mode === 'own' ? 'mine' : 'work', ...Object.keys(PARTS).filter(p => parts.has(p))].map(p => ({ p, name: p === 'work' && mode === 'found' ? PARTS.work.whole : PARTS[p].name, a: check(p, use) })).sort((x, y) => (x.p === 'mine') - (y.p === 'mine') || y.a[0] - x.a[0]);
  function lead(list) {
    const at = n => list.filter(x => x.p !== 'mine' && x.a[0] === n).map(x => x.p === 'work' && mode === 'found' ? 'the work itself' : BRIEF[x.p]), and = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) : l[0], ask = at(2), mind = at(1);
    return [ask.length && `You need permission for ${and(ask)}.`, mind.length && `There are conditions to meet for ${and(mind)}.`].filter(Boolean).join(' ') || (list.some(x => x.p !== 'mine') ? 'Nothing you ticked looks like a problem for this use.' : 'If it is all your own work, there is no permission to ask for.');
  }
  const tip = p => p === 'work' && mat.kind === 'link' && ['repost', 'reuse'].includes(use) ? ' Sharing the link or embedding the original is usually safer than uploading a copy.' : '';

  function draw() {
    $('hint').textContent = clues.some(c => PARTS[c[0]]?.[mode]) ? 'Suggestions are ticked. Change any that are wrong and add what was missed.' : 'Choose any that apply.'; $('s1').hidden = !!mat; $('view').hidden = $('s2').hidden = !mat; $('s3').hidden = !mat || !use;
    options($('uses'), USES[mode], v => v === use, v => use = v);
    options($('parts'), [...Object.entries(PARTS).filter(([, x]) => x[mode]).map(([k, x]) => [k, x[mode]]), ['none', 'None of these']], v => v === 'none' ? none : parts.has(v), v => { touched.add(v); if (v === 'none') { none = !none; parts.clear(); } else { none = false; parts.has(v) ? parts.delete(v) : parts.add(v); } });
    const ready = mat && use && (none || parts.size); $('s4').hidden = !ready; $('out').hidden = true; $('done').textContent = ''; if (!ready) return $('cards').replaceChildren();
    const list = answers(); $('q4').textContent = BEFORE[use]; $('lead').textContent = lead(list);
    $('cards').replaceChildren(...list.map(({ p, name, a: [lv, todo, study, uk, eu, word] }) => {
      const c = el('article'), h = el('header'), g = el('div', null, 'map'), d = el('div', null, 'say'), why = el('details'), mine = p === 'mine', t = mine ? 'work' : p;
      h.append(el('h3', name), el('span', word || WORDS[lv], 'pill p' + lv));
      d.append(el('h4', mine ? 'What you own' : 'What to do'), el('p', todo + tip(p)), el('h4', mine ? 'Good practice' : 'If you only want to study it'), el('p', study));
      for (const [place, keys] of [['UK', uk], ['EU', eu]]) { const b = el('div', null, 'branch'), ul = el('ul'); b.append(el('b', place)); keys.forEach(k => { const li = el('li'); li.append(out(SHORT[k] || LAWS[k][1], LAWS[k][3]), el('p', LAWS[k][2])); ul.append(li); }); b.append(ul); g.append(b); }
      const m = el('p', null, 'more'); m.append(out('More on the law', 'law.html#' + t), out('Read the scholarship', 'scholarship.html#' + (mine ? 'ai' : t)));
      why.append(el('summary', 'Why? The laws behind this'), g, m); why.open = opened.has(p); why.ontoggle = () => why.open ? opened.add(p) : opened.delete(p);
      c.append(h, d, why); return c;
    }));
  }

  $('file').onchange = async () => {
    const f = $('file').files[0]; $('file').value = ''; if (!f) return; const kind = f.type.split('/')[0];
    const named = async () => Recognise.words(f.name.replace(/[_.]+/g, ' '), 'file name');
    if (kind === 'text') { const text = await f.text(); add({ kind, name: f.name, text }); return look([named, async () => Recognise.words(text, 'text')]); }
    if (!['image', 'audio', 'video'].includes(kind)) return $('err').textContent = 'That file can’t be opened here. Try an image, audio, video or plain text file.';
    url = URL.createObjectURL(f); add({ kind, name: f.name, src: url }); const src = url, n = $('media').firstChild, keep = [];
    look([named, () => Recognise.labels(f), ...(kind === 'image' ? [() => Recognise.image(n), () => Recognise.look(n)] : []), ...(kind === 'video' ? [() => Recognise.video(src, keep)] : []), ...(kind !== 'image' ? [() => Recognise.sound(f)] : []), ...(kind === 'video' ? [() => Recognise.sight(keep)] : [])]);
  };
  $('linkform').onsubmit = e => {
    e.preventDefault(); let u; const raw = $('link').value.trim(); try { u = new URL(/^https?:/i.test(raw) ? raw : 'https://' + raw); } catch { u = null; }
    if (!u || !u.hostname.includes('.')) return $('err').textContent = 'That doesn’t look like a link. Copy the full web address and try again.';
    const h = u.hostname.replace(/^(www|m|music)\./, ''); let id, m = { kind: 'link', name: h, href: u.href };
    if (h === 'youtu.be') id = u.pathname.slice(1).split('/')[0]; else if (h === 'youtube.com') id = u.searchParams.get('v') || (u.pathname.match(/^\/(?:shorts|live|embed)\/([^/]+)/) || [])[1];
    if (/^[\w-]{11}$/.test(id || '')) m = { ...m, name: 'YouTube', embed: `https://www.youtube-nocookie.com/embed/${id}?rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}` };
    else if (h === 'vimeo.com' && (id = (u.pathname.match(/^\/(\d+)/) || [])[1])) m = { ...m, name: 'Vimeo', embed: `https://player.vimeo.com/video/${id}?dnt=1&api=1` };
    $('link').value = ''; add(m); const n = $('media').firstChild;
    if (m.embed) look([async () => { const t = await Recognise.title(n); if (!t) throw 0; return [[null, `the title “${t}”`], ...Recognise.words(t, 'title')]; }], 'A link only gives its title, so upload a screenshot if you want the picture checked.');
    else $('found').textContent = 'The tool can’t see inside this site, so choose what applies yourself.';
  };
  $('example').onclick = () => { add({ kind: 'image', name: mode === 'own' ? 'Example: a student film poster (invented)' : 'Example: a frame from a dance video (invented)', src: 'data:image/svg+xml,' + encodeURIComponent(mode === 'own' ? POSTER : DANCE) }); const n = $('media').firstChild; look([() => Recognise.image(n), () => Recognise.look(n)]); };
  $('change').onclick = () => { clear(); $('link').focus(); };
  $('copy').onclick = async () => {
    const list = answers(), t = [document.title, mat.href || mat.name, 'Plan: ' + USES[mode].find(x => x[0] === use)[1], '', BEFORE[use] + ': ' + lead(list)];
    for (const { p, name, a: [lv, todo, study, uk, eu, word] } of list) t.push('', `[ ] ${name}: ${word || WORDS[lv]}`, todo + tip(p), (p === 'mine' ? 'Good practice: ' : 'If you only want to study it: ') + study, 'Laws behind this:', ...[...uk, ...eu].map(k => `${LAWS[k][0]}: ${LAWS[k][1]} ${LAWS[k][3]}`));
    t.push('', `Teaching guide, not legal advice. Law checked on ${CHECKED}.`); $('out').value = t.join('\n');
    try { await navigator.clipboard.writeText($('out').value); $('done').textContent = 'Copied'; } catch { $('out').hidden = false; $('out').select(); $('done').textContent = 'Copy the text below'; }
  };
  addEventListener('hashchange', start); start();
}

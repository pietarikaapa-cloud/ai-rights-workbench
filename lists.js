{
  const el = (t, text, cls) => { const e = document.createElement(t); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const out = (text, href) => { const a = el('a', text); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };
  const law = !!document.title.match(/^Law/), topics = law ? LAW_PAGE : READING, $ = id => document.getElementById(id);
  for (const t of topics) {
    const j = el('a', t[1]); j.href = '#' + t[0]; $('jump').append(j);
    const s = el('section'); s.id = t[0]; s.append(el('h2', t[1])); const ul = el('ul');
    if (law) {
      t[3].forEach(([n, d, u]) => { const li = el('li'); li.append(out(n, u), el('p', d)); ul.append(li); });
      t[2].forEach(k => { const [p, n, d, u] = LAWS[k], li = el('li'), a = out(n, u); a.prepend(el('b', p, 'place')); li.append(a, el('p', d)); ul.append(li); });
    } else t[2].forEach(([who, year, title, where, u, why]) => { const li = el('li'); li.append(out(title, u), el('p', `${who} (${year}). ${where}.`, 'cite'), el('p', why)); ul.append(li); });
    s.append(ul); $('list').append(s);
  }
  $('foot').textContent = law ? `Checked on ${CHECKED}. Laws and cases change, so look for newer versions before relying on them.` : 'Check the full reference on the publisher’s page before you cite it.';
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

/* Roman Pay, Prices, Coins and Measures: search page. Reads data/pay.json (built by scripts/build_site_data.py). */
(() => {
  const $ = id => document.getElementById(id), PAGE = 100;
  const FIELDS = ['q', 'sec', 'cat', 'cul', 'per', 'place', 'text', 'basis', 'year', 'sort'];
  const CHAIN = ['sec', 'cat', 'cul', 'per', 'basis'];   // each list offers only what the choices before it leave
  const PERIODS = [['Before 753 BC', -9999, -754], ['Kings (753 to 510 BC)', -753, -510], ['Republic (509 to 28 BC)', -509, -28], ['Empire (27 BC to AD 283)', -27, 283], ['Late Empire (AD 284 to 476)', 284, 476], ['Byzantine (from AD 477)', 477, 9999]];
  const ORDER = { sec: ['Pay', 'Rations', 'Prices', 'Coins', 'Measures'], basis: ['Attested', 'Worked out', 'Modern estimate', 'Legal maximum', 'Proposed', 'Doubtful'], per: PERIODS.map(p => p[0]) };
  let C = {}, ROWS = [], HAY = [], found = [], shown = 0;
  const fold = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/j/g, 'i').replace(/v/g, 'u');
  const words = s => fold(s).match(/[a-z0-9]+/g) || [], hay = s => ' ' + words(s).join(' ');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const match = (h, q) => words(q).every(w => h.includes(' ' + w));
  const yearIn = s => { s = (s || '').trim().toUpperCase(); const n = parseInt(s.replace(/[^0-9-]/g, ''), 10); return isNaN(n) ? null : /BC/.test(s) ? -Math.abs(n) : n; };
  const yearOut = n => n < 0 ? (-n) + ' BCE' : n + ' CE';
  const span = r => { const a = r[C.sy], b = r[C.ey]; return a == null && b == null ? 'no dates' : a == null ? 'to ' + yearOut(b) : b == null ? 'from ' + yearOut(a) : a === b ? yearOut(a) : yearOut(a) + ' – ' + yearOut(b); };
  const vals = (r, k) => k === 'per' ? PERIODS.filter(p => (r[C.sy] == null || r[C.sy] <= p[2]) && (r[C.ey] == null || r[C.ey] >= p[1])).map(p => p[0]) : String(r[C[k]] || '').split('; ').filter(Boolean);
  const has = (r, k, v) => !v || vals(r, k).includes(v);

  function fillFilters(want) {
    const val = {}; CHAIN.forEach(k => val[k] = want ? want(k) || '' : $(k).value);
    let rows = ROWS;
    CHAIN.forEach(k => {
      const got = [...new Set(rows.flatMap(r => vals(r, k)))], list = ORDER[k] ? ORDER[k].filter(v => got.includes(v)) : got.sort();
      $(k).innerHTML = '<option value="">Any</option>' + list.map(v => `<option>${esc(v)}</option>`).join('');
      $(k).value = val[k]; if ($(k).selectedIndex < 0) $(k).value = '';
      rows = rows.filter(r => has(r, k, $(k).value));
    });
  }

  async function init() {
    const res = await fetch(new URL('data/pay.json', location.href));
    if (!res.ok) throw new Error('data file not found');
    const d = await res.json();
    d.cols.forEach((k, i) => C[k] = i); ROWS = d.rows;
    HAY = ROWS.map(r => ({ name: hay(r[C.name] + ' ' + r[C.ns]), place: hay(r[C.place]), text: hay([r[C.note], r[C.amt], r[C.sub], r[C.pn], r[C.src], r[C.cat], ...r[C.det].map(x => x[1])].join(' ')) }));
    const p = new URLSearchParams(location.search);
    FIELDS.forEach(f => { if (p.get(f)) $(f).value = p.get(f); });
    if ($('sort').selectedIndex < 0) $('sort').value = 'file';
    fillFilters(k => p.get(k)); $('go').disabled = false;
    $('state').textContent = `Ready: ${ROWS.length.toLocaleString()} entries loaded. Type a word or choose a section, then press Search (or press Search to list everything).`;
    if (FIELDS.some(f => f !== 'sort' && p.get(f))) search();
  }

  function search() {
    const v = id => $(id).value, yr = yearIn(v('year')); found = [];
    ROWS.forEach((r, i) => {
      const h = HAY[i];
      if (!match(h.name, v('q')) || !match(h.place, v('place')) || !match(h.text, v('text'))) return;
      if (CHAIN.some(k => !has(r, k, v(k)))) return;
      if (yr !== null && ((r[C.sy] != null && yr < r[C.sy]) || (r[C.ey] != null && yr > r[C.ey]))) return;
      found.push(i);
    });
    const s = v('sort'), y = i => ROWS[i][C.sy] != null ? ROWS[i][C.sy] : ROWS[i][C.ey] != null ? ROWS[i][C.ey] : 99999, nm = i => fold(ROWS[i][C.name]);
    const kd = i => fold(ROWS[i][C.kind]), byName = (a, b) => nm(a) < nm(b) ? -1 : nm(a) > nm(b) ? 1 : y(a) - y(b);
    const cmp = { kind: (a, b) => kd(a) < kd(b) ? -1 : kd(a) > kd(b) ? 1 : byName(a, b), name: (a, b) => nm(a) < nm(b) ? -1 : nm(a) > nm(b) ? 1 : y(a) - y(b), sy: (a, b) => y(a) - y(b), ly: (a, b) => y(b) - y(a) }[s];
    // default order: entries whose name or alias is exactly the words typed, then names that begin with them, then the rest
    const q = words(v('q')).join(' '), rank = i => { const r = ROWS[i], al = [r[C.name], ...String(r[C.ns]).split(/; | \/ /)].map(x => words(x).join(' ')); return al.includes(q) ? 0 : al[0].startsWith(q) ? 1 : 2; };
    const R = !cmp && q ? new Map(found.map(i => [i, rank(i)])) : null;
    if (cmp) found.sort((a, b) => cmp(a, b) || a - b); else if (R) found.sort((a, b) => R.get(a) - R.get(b) || a - b);
    $('rows').innerHTML = ''; shown = 0; render();
    $('state').textContent = found.length ? `${found.length.toLocaleString()} ${found.length === 1 ? 'entry' : 'entries'} found` : 'No matches. Try fewer letters or remove a filter.';
    const p = new URLSearchParams(); FIELDS.forEach(f => { if ($(f).value && !(f === 'sort' && s === 'file')) p.set(f, $(f).value); });
    try { history.replaceState(null, '', p.toString() ? '?' + p : location.pathname); } catch (e) {}
  }

  function render() {
    const part = found.slice(shown, shown + PAGE);
    $('rows').insertAdjacentHTML('beforeend', part.map(i => rowHtml(ROWS[i])).join(''));
    shown += part.length; $('more').hidden = shown >= found.length; $('more').textContent = `Show more (${(found.length - shown).toLocaleString()} left)`;
  }

  const para = (l, s) => s ? `<p><b>${esc(l)}:</b> ${esc(s)}</p>` : '';
  function rowHtml(r) {
    const g = k => r[C[k]], pn = g('pn') ? g('pn')[0].toUpperCase() + g('pn').slice(1) : '';
    return `<tr class="hit" tabindex="0"><td><b>${g('kind') ? esc(g('kind')) + ': ' : ''}${esc(g('name'))}</b><div class="sub">${esc(g('sec'))}${g('place') ? ': ' + esc(g('place')) : ''}</div>${g('note') ? `<div class="sub mo">${esc(g('note'))}</div>` : ''}</td>
<td class="nt wh">${esc(g('note'))}</td>
<td><span class="amt">${esc(g('amt'))}</span>${g('sub') ? `<div class="sub">${esc(g('sub')[0].toUpperCase() + g('sub').slice(1))}</div>` : ''}</td><td class="wh">${esc(g('hs')) || '-'}</td>
<td class="yr">${esc(span(r))}</td><td class="wh">${esc(g('cat'))}</td><td class="wh">${esc(g('basis')) || '-'}</td></tr>
<tr class="det" hidden><td colspan="7">${g('det').map(x => para(x[0], x[1])).join('')}${para('Period', pn)}${para('Place', g('place'))}${para('Category', g('cat'))}${para('Culture', g('cul'))}${para('How sure', g('basis'))}${g('src') ? `<p class="sub">Source: ${esc(g('src'))}</p>` : ''}</td></tr>`;
  }

  document.addEventListener('click', e => { const r = e.target.closest('tr.hit'); if (!r || e.target.closest('a')) return; const d = r.nextElementSibling; d.hidden = !d.hidden; r.classList.toggle('open', !d.hidden); });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest('tr.hit')) e.target.click(); });
  $('form').addEventListener('submit', e => { e.preventDefault(); search(); });
  CHAIN.forEach(k => $(k).addEventListener('change', () => fillFilters()));
  $('more').addEventListener('click', render);
  $('clear').addEventListener('click', () => { $('form').reset(); fillFilters(() => ''); $('rows').innerHTML = ''; $('more').hidden = true; found = []; shown = 0; try { history.replaceState(null, '', location.pathname); } catch (e) {} $('state').textContent = 'Ready.'; });
  init().catch(e => { $('state').textContent = 'Could not load the data: ' + e.message; });
})();

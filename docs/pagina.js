// Idioma: ?lang= na URL, depois a escolha salva (a mesma da página inicial), depois o navegador.
const raiz = document.documentElement;
const META = JSON.parse(document.getElementById('meta-idiomas').textContent);
const L = (pt, en) => (raiz.lang === 'en' ? en : pt);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const nf = (v, d = 0) => v.toLocaleString(raiz.lang === 'en' ? 'en-US' : 'pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const redesenhar = [];
function aplicarIdioma(id) {
  raiz.lang = id === 'en' ? 'en' : 'pt-BR';
  document.title = META[id].titulo;
  $('meta[name="description"]').content = META[id].descricao;
  for (const b of $$('.idiomas button')) b.setAttribute('aria-pressed', String(b.dataset.lang === id));
  for (const el of $$('[data-en]')) {
    const attr = el.dataset.attr || 'alt';
    if (el.dataset.pt === undefined) el.dataset.pt = el.getAttribute(attr);
    el.setAttribute(attr, id === 'en' ? el.dataset.en : el.dataset.pt);
  }
  redesenhar.forEach((f) => f());
}
let salvo = null;
try { salvo = localStorage.getItem('idioma'); } catch (e) { /* armazenamento bloqueado */ }
const daUrl = new URLSearchParams(location.search).get('lang');
const inicial = [daUrl, salvo].find((x) => x === 'pt' || x === 'en') || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en');
for (const b of $$('.idiomas button')) b.addEventListener('click', () => {
  aplicarIdioma(b.dataset.lang);
  try { localStorage.setItem('idioma', b.dataset.lang); } catch (e) { /* ignora */ }
  const u = new URL(location.href);
  if (u.searchParams.has('lang')) { u.searchParams.set('lang', b.dataset.lang); history.replaceState(null, '', u); }
});
const pouco = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Cem simulações fictícias. Os picos são construídos para que 18 passem de 80 m³/s.
const rnd = (() => { let s = 42; return () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296); })();
const inv = (p) => { const t = Math.sqrt(-2 * Math.log(p < 0.5 ? p : 1 - p)); const x = t - (2.30753 + 0.27061 * t) / (1 + 0.99229 * t + 0.04481 * t * t); return p < 0.5 ? -x : x; };
const picos = Array.from({ length: 100 }, (_, i) => 80 * Math.exp(0.28 * (inv((i + 0.5) / 100) - inv(0.82))));
const membros = picos.map((p) => ({ p, d: 3.1 + (rnd() - 0.5) * 1.3, l: 0.62 + rnd() * 0.35 }));
// No celular o gráfico é refeito numa caixa menor, para o texto não encolher junto.
const estreito = matchMedia('(max-width:560px)');
let W, H, x0, x1, X, Y, linhas;
function medir() {
  const m = estreito.matches;
  [W, H, x0, x1] = m ? [350, 300, 32, 348] : [1100, 460, 70, 1070];
  X = (t) => x0 + (t / 7) * (x1 - x0); Y = (q) => H - (m ? 34 : 50) - (q / 160) * (H - (m ? 56 : 80));
  $('#hidro').setAttribute('viewBox', `0 0 ${W} ${H}`);
  linhas = membros.map((m) => { let d = ''; for (let t = 1; t <= 7.001; t += 0.12) d += (d ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(vaz(m, t)).toFixed(1); return d; });
}
const vaz = (m, t) => { const f = t < 1 ? 0 : 1; const g = Math.exp(-((t - m.d) ** 2) / (2 * (t < m.d ? m.l : m.l * 1.7) ** 2)); const g1 = Math.exp(-((1 - m.d) ** 2) / (2 * m.l ** 2)); return f ? 26 + (m.p - 26) * Math.max(0, (g - g1 * Math.exp(-(t - 1) * 2)) / (1 - g1 * Math.exp(-(m.d - 1) * 2))) : 26; };
function desenhar() {
  if (!linhas) medir();
  const lim = +$('#lim').value, n = picos.filter((p) => p > lim).length;
  $('#lim-v').textContent = lim + ' m³/s';
  let s = '';
  for (const q of [0, 40, 80, 120, 160]) s += `<path d="M${x0} ${Y(q)}H${x1}" stroke="#0b3b40" stroke-opacity="${q ? 0.16 : 0.9}"/><text x="${x0 - (W < 400 ? 6 : 12)}" y="${Y(q) + 5}" text-anchor="end">${q}</text>`;
  s += `<text x="${x0}" y="${Y(160) - 9}">m³/s</text>`;
  for (let t = 1; t <= 6; t++) s += `<text x="${X(t)}" y="${H - 12}" text-anchor="middle">${t === 1 ? L('hoje', 'today') : '+' + (t - 1) + (t === 2 ? L(' dia', ' day') : '')}</text>`;
  membros.forEach((m, i) => { const a = m.p > lim; s += `<path d="${linhas[i]}" fill="none" stroke="${a ? '#0e8094' : '#2c7a5c'}" stroke-width="${a ? 1.9 : 1}" stroke-opacity="${a ? 0.85 : 0.28}" stroke-dasharray="${W < 400 ? '4 2.5' : '7 4'}"/>`; });
  s += `<path d="M${x0} ${Y(26)}H${X(1)}" stroke="#0b3b40" stroke-width="4"/><text x="${x0 + 3}" y="${Y(26) - 9}">${L('medido', 'measured')}</text>`;
  s += `<path d="M${x0} ${Y(lim)}H${x1}" stroke="#0b3b40" stroke-width="2.5"/><text x="${x1}" y="${Y(lim) - 9}" text-anchor="end" style="font-weight:600">${lim} m³/s</text>`;
  $('#h-g').innerHTML = s;
  const v = lim + '\u00a0m³/s', t = L(`${n || 'Nenhuma'} ${n ? 'de' : 'das'} 100 simulações ${n < 2 ? 'passa' : 'passam'} de ${v}. O modelo daria ${n}% de chance.`, `${n || 'None'} of ${n ? '' : 'the '}100 simulations ${n < 2 ? 'crosses' : 'cross'} ${v}. The model would give ${n === 18 || n === 11 || String(n)[0] === '8' ? 'an' : 'a'} ${n}% chance.`);
  $('#ver').textContent = t; $('#h-t').textContent = t; $('#lim').setAttribute('aria-valuetext', lim + ' m³/s');
}
$('#lim').addEventListener('input', desenhar);
estreito.addEventListener('change', () => { medir(); desenhar(); });
redesenhar.push(desenhar);

aplicarIdioma(inicial);

const S = window.SITE, $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const day = d => el('time', { dateTime: d, textContent: new Date(d + 'T12:00').toLocaleDateString('en', { month: 'long', day: 'numeric' }) });

document.querySelectorAll('[data-store]').forEach(a => a.href = S.store);

if (S.address) {
  const b = el('button', { type: 'button', className: 'copy', textContent: 'Copy' });
  b.onclick = async () => { try { await navigator.clipboard.writeText(S.address); b.textContent = 'Copied'; } catch { b.textContent = 'Select it and copy'; } setTimeout(() => b.textContent = 'Copy', 2000); };
  $('#join').append('Server address: ', el('strong', { textContent: S.address }), b);
} else $('#join').textContent = 'Want to join? Ask an admin for the server address.';

const [lead, ...older] = S.news;
if (lead.img) $('#lead').append(el('img', { src: lead.img, alt: lead.alt || '', width: 1600, height: 900 }));
$('#lead').append(day(lead.date), el('h3', { textContent: lead.title }), el('p', { textContent: lead.text }));
$('#older').append(...older.map(n => el('li', {}, day(n.date), el('h3', { textContent: n.title }), el('p', { textContent: n.text }))));

const rule = ([name, why]) => el('li', {}, el('b', { textContent: name }), el('span', { textContent: why }));
$('#no').append(...S.notAllowed.map(rule));
$('#yes').append(...S.allowed.map(rule));

$('#regulars').append(...S.regulars.map(([name, where]) => el('li', {}, el('b', { textContent: name }), where)));

// How many letters differ, for names that only look like a bot's.
const apart = (a, b) => {
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) row = row.reduce((r, _, j) => [...r, j ? Math.min(r[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])) : i], []);
  return row[b.length];
};
function lookUp(typed) {
  const name = typed.trim().replace(/^@/, ''), low = name.toLowerCase();
  if (!name) return ['', 'Type a name first.'];
  if (!/^\.?\w{1,20}$/.test(name)) return ['', "That isn't a Minecraft name. Names only have letters, numbers and _."];
  if (window.BOTS.army.includes(low)) return ['yes', `Yes, ${name} is a bot. It belongs to someone's pirate army.`];
  if (window.BOTS.bots.includes(low)) return ['yes', `Yes, ${name} is a bot.`];
  const close = S.regulars.map(r => r[0]).find(n => apart(low, n.toLowerCase()) <= 2);
  return ['no', `${name} is not one of our bots.` + (close ? ` ${close} is one, so check the spelling.` : '')];
}
$('#look').onsubmit = e => {
  e.preventDefault();
  const [kind, text] = lookUp($('#who').value);
  Object.assign($('#answer'), { className: kind, textContent: text });
};

const big = $('#big');
$('#grid').append(...S.pictures.map(p => {
  const b = el('button', { type: 'button' }, el('img', { src: p.img, alt: p.title, loading: 'lazy', width: 1600, height: 900 }), el('span', {}, el('b', { textContent: p.title }), p.text));
  b.onclick = () => { const i = big.querySelector('img'); i.src = p.img; i.alt = p.title; big.querySelector('p').textContent = p.title + '. ' + p.text; big.showModal(); };
  return b;
}));
big.onclick = e => { if (e.target === big || e.target.tagName === 'BUTTON') big.close(); };

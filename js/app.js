// Навігація: #s2 -> розділ 2 (зміст), #s2-p1 -> практичне 1, #s2-t -> тести, #cert -> сертифікат

const sectionsNav = document.getElementById('sections');
const menu = document.getElementById('menu');
const content = document.getElementById('content');

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function shot(src, caption) {
  return `<div class="shot">
    <img src="${src}" alt="${esc(caption)}"
      onerror="this.outerHTML='<div class=&quot;noshot&quot;>Тут буде скріншот: ${src}</div>'">
    <div class="caption">${esc(caption)}</div>
  </div>`;
}

function renderSectionsNav(current) {
  let html = '';
  SECTIONS.forEach((s, i) => {
    const n = i + 1;
    html += `<a href="#s${n}" class="${current === n ? 'active' : ''}">Розділ ${n}</a>`;
  });
  html += `<a href="#cert" class="cert ${current === 'cert' ? 'active' : ''}">Сертифікат</a>`;
  sectionsNav.innerHTML = html;
}

function renderMenu(n, view) {
  const s = SECTIONS[n - 1];
  let html = `<a href="#s${n}" class="${view === 'about' ? 'active' : ''}">Зміст курсу</a>`;
  const count = Math.max(5, s.practicals.length);
  for (let i = 1; i <= count; i++) {
    const exists = i <= s.practicals.length;
    html += `<a href="#s${n}-p${i}" class="${view === 'p' + i ? 'active' : ''} ${exists ? '' : 'disabled'}">Практичне завдання № ${i}</a>`;
  }
  html += `<a href="#s${n}-t" class="${view === 't' ? 'active' : ''}">ТЕСТИ</a>`;
  menu.innerHTML = html;
}

function renderAbout(n) {
  const s = SECTIONS[n - 1];
  let html = `<h2>Розділ ${n}. ${esc(s.title)}</h2>`;
  html += `<h3>Зміст розділу</h3><ul>`;
  s.topics.forEach(t => html += `<li>${esc(t)}</li>`);
  html += `</ul>`;
  if (s.notes) html += `<p><i>${esc(s.notes)}</i></p>`;
  if (s.practicals.length) {
    html += `<h3>Практичні завдання</h3><ol>`;
    s.practicals.forEach((p, i) => html += `<li><a href="#s${n}-p${i + 1}">${esc(p.title)}</a></li>`);
    html += `</ol>`;
  }
  return html;
}

function renderPractical(n, i) {
  const p = SECTIONS[n - 1].practicals[i - 1];
  if (!p) return `<p>Практичного завдання № ${i} у цьому розділі немає.</p>`;
  let html = `<h2>Розділ ${n}. Практичне завдання № ${i}</h2>`;
  html += `<h3>${esc(p.title)}</h3>`;
  if (p.task) html += `<p><b>Завдання:</b> ${esc(p.task)}</p>`;
  if (p.repo) html += `<p>Код у репозиторії: <a href="${p.repo}" target="_blank">${esc(p.repo.replace('https://github.com/',''))}</a></p>`;
  if (p.steps && p.steps.length) {
    html += `<h3>Кроки (папки)</h3><ul>`;
    p.steps.forEach(st => html += `<li>${st.dir === '.' ? '' : '<code>' + esc(st.dir) + '</code> — '}${esc(st.desc)}</li>`);
    html += `</ul>`;
  }
  if (p.files && p.files.length) {
    html += `<h3>Код</h3>`;
    p.files.forEach(f => {
      html += `<div class="filename">${esc(f.name)}</div><pre>${esc(f.code.trim())}</pre>`;
    });
  }
  if (p.commands) html += `<h3>Команди</h3><pre>${esc(p.commands.trim())}</pre>`;
  if (p.output) html += `<h3>Виведення в терміналі</h3><pre>${esc(p.output.trim())}</pre>`;
  if (p.screenshots && p.screenshots.length) {
    html += `<h3>Результат</h3>`;
    p.screenshots.forEach(sc => html += shot(sc.src, sc.caption));
  }
  if (p.conclusion) html += `<h3>Висновок</h3><p>${esc(p.conclusion)}</p>`;
  return html;
}

function renderTests(n) {
  const s = SECTIONS[n - 1];
  let html = `<h2>Розділ ${n}. Тести</h2>`;
  if (!s.tests || !s.tests.length) return html + `<p>У цьому розділі тестів немає.</p>`;
  s.tests.forEach(t => html += shot(t.src, t.caption));
  return html;
}

function renderCert() {
  let html = `<h2>Сертифікат та особистий кабінет</h2>`;
  html += `<p>Сертифікат № ${esc(CERT.number)}, дата: ${esc(CERT.date)}, тривалість курсу: ${esc(CERT.duration)}.<br>
    Перевірка: <a href="https://${CERT.url}" target="_blank">${esc(CERT.url)}</a></p>`;
  html += shot('img/cert/UC-450e3bf8-6f5e-45bc-a67d-1ad48c00ce84.jpg', 'Сертифікат про закінчення курсу');
  html += shot('img/cert/2026-12-06_22-39.png', 'Особистий кабінет Udemy Business');
  return html;
}

function route() {
  const h = location.hash.replace('#', '') || 's1';
  if (h === 'cert') {
    renderSectionsNav('cert');
    menu.innerHTML = '';
    content.innerHTML = renderCert();
    return;
  }
  const m = h.match(/^s(\d+)(?:-(p\d+|t))?$/);
  let n = m ? parseInt(m[1]) : 1;
  if (n < 1 || n > SECTIONS.length) n = 1;
  const view = m && m[2] ? m[2] : 'about';
  renderSectionsNav(n);
  renderMenu(n, view);
  if (view === 'about') content.innerHTML = renderAbout(n);
  else if (view === 't') content.innerHTML = renderTests(n);
  else content.innerHTML = renderPractical(n, parseInt(view.slice(1)));
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();

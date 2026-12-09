const DATA = {

  identity: {
    name: "Marcelo Gomes",
    role: "Desenvolvedor · Engenharia de IA",
    photo: "foto.jpg"
  },

  hero: {
    headline: "Marcelo [[Gomes]]",
    desc: [
      "Desenvolvedor com foco em Engenharia de Inteligência Artificial, Python e automação inteligente.",
      "Desenvolvo soluções com IA, agentes inteligentes e sistemas que automatizam processos e resolvem problemas reais."
    ],
    status: "DISPONÍVEL PARA NOVOS PROJETOS"
  },

  about: {
    paragraphs: [
      "Sou um desenvolvedor apaixonado por tecnologia, programação e inteligência artificial, sempre buscando aprender e evoluir.",
      "Meu objetivo é criar soluções inovadoras, transformar ideias em projetos reais e construir uma carreira na Engenharia de IA."
    ],
    interests: ["Inteligência Artificial", "Agentes de IA", "Automação", "Python", "Desenvolvimento Web"],
    spec: [
      { label: "DESENVOLVEDOR", value: "Marcelo Gomes" },
      { label: "FOCO",          value: "Engenharia de IA · Python · Automação" },
      { label: "STATUS",        value: "Disponível para novos projetos", status: true },
      { label: "STACK ATUAL",   value: "Python · JavaScript · HTML · CSS · n8n" }
    ]
  },

  skills: {
    subtitle: "Minhas habilidades e tecnologias — em constante evolução, rumo à Engenharia de IA.",
    levels: {
      iniciante:       { label: "Iniciante",          pct: 30 },
      desenvolvimento: { label: "Em desenvolvimento", pct: 55 },
      intermediario:   { label: "Intermediário",      pct: 75 }
    },
    categories: [
      { id:"programming", label:"PROGRAMMING", items:[
        { name:"Python",     level:"desenvolvimento" },
        { name:"JavaScript", level:"desenvolvimento" },
        { name:"HTML",       level:"intermediario" },
        { name:"CSS",        level:"intermediario" } ]},
      { id:"ai", label:"ARTIFICIAL INTELLIGENCE", items:[
        { name:"AI Fundamentals",              level:"desenvolvimento" },
        { name:"Large Language Models (LLMs)", level:"desenvolvimento" },
        { name:"Prompt Engineering",           level:"intermediario" },
        { name:"AI Application Development",   level:"iniciante" } ]},
      { id:"automation", label:"AI AUTOMATION", items:[
        { name:"AI Agents",           level:"iniciante" },
        { name:"API Integration",     level:"desenvolvimento" },
        { name:"Workflow Automation", level:"desenvolvimento" },
        { name:"n8n",                 level:"desenvolvimento" } ]},
      { id:"tools", label:"DEVELOPMENT TOOLS", items:[
        { name:"Git",                level:"desenvolvimento" },
        { name:"GitHub",             level:"desenvolvimento" },
        { name:"Visual Studio Code", level:"intermediario" } ]},
      { id:"data", label:"DATA & PRODUCTIVITY", items:[
        { name:"Microsoft Excel",     level:"desenvolvimento" },
        { name:"Data Organization",   level:"desenvolvimento" },
        { name:"Basic Data Analysis", level:"iniciante" } ]}
    ]
  },

  projects: [
    {
        "id": "gym",
        "name": "Meu Treino Semanal",
        "category": "FULL-STACK",
        "repo": "https://github.com/Marceloicee/Gym",
        "description": "Ficha de treino digital: monte uma rotina fixa para cada dia da semana e deixe tudo salvo em um banco de dados.",
        "about": "Aplicação web para montar e manter uma rotina fixa de treino, organizada por dia da semana. Em vez de anotar no papel, você escolhe o dia, define quantos exercícios vai fazer e escreve o nome de cada um — o plano fica salvo em um card na tela inicial.",
        "features": [
            "Um treino por dia da semana, de segunda a domingo",
            "Você define a quantidade de exercícios (de 1 a 30) e os campos aparecem na hora",
            "Salvar de novo no mesmo dia substitui o treino anterior",
            "Botão de excluir com confirmação em cada card",
            "O servidor valida os dados: dia inválido, lista vazia, mais de 30 exercícios ou nomes longos demais"
        ],
        "techs": [
            "Node.js",
            "Express",
            "MySQL",
            "API REST"
        ],
        "note": "Nesta pré-visualização a API é simulada no navegador (dados em memória, que somem ao fechar). No projeto original, o servidor Express salva tudo no MySQL.",
        "langs": [
            {
                "name": "JavaScript",
                "pct": 61.7
            },
            {
                "name": "CSS",
                "pct": 23.5
            },
            {
                "name": "HTML",
                "pct": 11.4
            },
            {
                "name": "SQL",
                "pct": 3.4
            }
        ]
    },
    {
        "id": "atividade-loja",
        "name": "Atividade Loja",
        "category": "FRONT-END",
        "repo": "https://github.com/Marceloicee/atividade-loja",
        "description": "Vitrine de loja virtual que carrega os produtos de um arquivo JSON, com busca e contador de carrinho.",
        "about": "Atividade de front-end: uma loja virtual simples, chamada “Jeff sahur”. A página lê a lista de produtos de um arquivo JSON, desenha os cards em um grid responsivo e conta quantos itens foram adicionados ao carrinho.",
        "features": [
            "Produtos carregados com fetch a partir do arquivo produtos.json",
            "Busca em tempo real por nome ou categoria",
            "O botão Adicionar atualiza o contador do carrinho",
            "Grid responsivo, de 1 a 4 colunas, estilizado com Tailwind CSS",
            "Cards com animação ao passar o mouse"
        ],
        "techs": [
            "Tailwind CSS",
            "Font Awesome",
            "fetch API",
            "JSON"
        ],
        "note": "As imagens dos produtos vêm de links externos; se algum link sair do ar, a imagem não aparece.",
        "langs": [
            {
                "name": "JavaScript",
                "pct": 50.1
            },
            {
                "name": "HTML",
                "pct": 46.4
            },
            {
                "name": "CSS",
                "pct": 3.4
            }
        ]
    },
    {
        "id": "202-frontend",
        "name": "Portfólio de Férias",
        "category": "FRONT-END",
        "repo": "https://github.com/Marceloicee/202_frontend",
        "description": "Página de galeria com fotos e relatos curtos sobre as férias, feita só com HTML e CSS.",
        "about": "Atividade de front-end: uma página com o tema “Minhas Férias Inesquecíveis”. Tem um cabeçalho e uma galeria de cards, cada um com uma foto e um texto curto sobre o que foi feito nas férias.",
        "features": [
            "Galeria em CSS Grid que se ajusta sozinha à largura da tela",
            "Cards com sombra e efeito de elevação ao passar o mouse",
            "Imagens com object-fit: cover para manter o enquadramento",
            "HTML e CSS puros, sem JavaScript"
        ],
        "techs": [
            "CSS Grid",
            "Layout responsivo"
        ],
        "note": "",
        "langs": [
            {
                "name": "HTML",
                "pct": 52.6
            },
            {
                "name": "CSS",
                "pct": 47.4
            }
        ]
    }
],

  contact: {
    intro: "Aberto a novas oportunidades, colaborações e boas conversas sobre tecnologia, IA e automação.",
    email: "gomescardozomarcelo@gmail.com",
    phone: { display: "+55 51 99334-5619", tel: "+5551993345619" },
    socials: [
      { id:"github", label:"GITHUB", icon:"github", value:"github.com/Marceloicee", url:"https://github.com/Marceloicee" }
    ]
  }
};

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const md  = s => esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="hl">$1</span>');
const refreshIcons = () => { if (window.lucide) lucide.createIcons(); };


let toastTimer;
function toast(msg, icon = 'info'){
  const el = document.getElementById('toast');
  el.querySelector('svg')?.remove();
  el.insertAdjacentHTML('afterbegin', `<i data-lucide="${icon}"></i>`);
  document.getElementById('toastMsg').textContent = msg;
  refreshIcons();
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3400);
}


function renderIdentity(){
  ['logoName','logoNameFooter','footName'].forEach(id => document.getElementById(id).textContent = DATA.identity.name);
  document.getElementById('heroTitle').innerHTML = md(DATA.hero.headline);
  document.getElementById('heroDesc').innerHTML = DATA.hero.desc.map((t,i) => `<p${i===0?' class="lead"':''}>${esc(t)}</p>`).join('');
  document.getElementById('heroStatus').textContent = DATA.hero.status;
  document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('contactSub').textContent = DATA.contact.intro;
}


function renderAbout(){
  document.getElementById('aboutParagraphs').innerHTML =
    DATA.about.paragraphs.map(p => `<p>${p}</p>`).join('');
  document.getElementById('interests').innerHTML =
    DATA.about.interests.map(i => `<span class="chip"><i class="dot"></i>${esc(i)}</span>`).join('');
  document.getElementById('specSheet').innerHTML = DATA.about.spec.map(row => `
    <div class="spec-row">
      <dt>${esc(row.label)}</dt>
      <dd class="${row.value ? 'set' : 'unset'}">${
        row.status && row.value
          ? `<span class="spec-status"><span class="pulse-dot" aria-hidden="true"></span>${esc(row.value)}</span>`
          : (row.value ? esc(row.value) : '— não configurado')
      }</dd>
    </div>`).join('');
}


function renderSkills(){
  const { levels, categories, subtitle } = DATA.skills;
  document.getElementById('skillsSub').textContent = subtitle;
  const grid = document.getElementById('skillsList');
  let n = 0;
  grid.innerHTML = categories.map(cat => `
    <div class="sk-group reveal">
      <h3>${esc(cat.label)}</h3>
      <ul class="sk-list">
        ${cat.items.map(it => {
          const lv = levels[it.level] || levels.iniciante;
          const delay = (n++ % 4) * 0.08;
          return `
          <li class="sk-item">
            <div class="sk-meta">
              <span class="sk-name">${esc(it.name)}</span>
              <span class="sk-level">${esc(lv.label)}</span>
            </div>
            <div class="sk-bar" aria-hidden="true">
              <div class="sk-fill" style="--w:${lv.pct}%;--d:${delay}s"></div>
            </div>
          </li>`;
        }).join('')}
      </ul>
    </div>`).join('');

  const once = new IntersectionObserver(([en]) => {
    if (en.isIntersecting){ grid.classList.add('go'); once.disconnect(); }
  }, { threshold: .15 });
  once.observe(grid);
}


function renderPhoto(){
  const body = document.getElementById('photoBody');
  const img = document.getElementById('photoImg');

  img.onload = () => body.classList.add('has-photo');
  img.onerror = () => body.classList.remove('has-photo');

  img.src = DATA.identity.photo;
}


const GH = '<svg class="gh" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
const LANG_COLORS = { HTML:'#e34c26', CSS:'#8b6bd1', JavaScript:'#f1e05a', SQL:'#e38c00', Python:'#3572a5' };
const ASSETS = PROJECT_ASSETS;

function renderProjects(){
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = DATA.projects.map((p, i) => `
    <article class="proj-card reveal" style="--d:${i * .08}s">
      <button class="proj-open" type="button" data-open="${esc(p.id)}" aria-label="Abrir pré-visualização do projeto ${esc(p.name)}">
        <span class="proj-thumb">
          <img src="${ASSETS[p.id].thumb}" alt="Captura de tela do projeto ${esc(p.name)}" width="800" height="500" loading="lazy" decoding="async" />
          <span class="proj-cat">${esc(p.category)}</span>
          <span class="proj-hint">VER PROJETO <i data-lucide="maximize-2"></i></span>
        </span>
        <span class="proj-body">
          <span class="proj-name">${esc(p.name)}</span>
          <span class="proj-desc" style="display:block">${esc(p.description)}</span>
          <span class="proj-langs">${p.langs.map(l => `<span><i class="ldot" style="background:${LANG_COLORS[l.name] || '#8d9aa7'}"></i>${esc(l.name)}</span>`).join('')}</span>
        </span>
      </button>
      <a class="proj-link proj-gh" href="${esc(p.repo)}" target="_blank" rel="noopener" aria-label="Código de ${esc(p.name)} no GitHub" title="Código no GitHub">${GH}</a>
    </article>`).join('');
  grid.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openViewer(b.dataset.open, b); });
}


const viewer = document.getElementById('viewer'), vFrame = document.getElementById('vFrame'), vWrap = document.getElementById('vFrameWrap');
let lastFocus = null;
const ESC_SNIPPET = '<scr' + 'ipt>addEventListener("keydown",function(e){if(e.key==="Escape")parent.postMessage("close-viewer","*")})</scr' + 'ipt>';
window.addEventListener('message', e => { if (e.source === vFrame.contentWindow && e.data === 'close-viewer') closeViewer(); });
function openViewer(id, opener){
  const p = DATA.projects.find(x => x.id === id); if (!p) return;
  lastFocus = opener || document.activeElement;
  const $ = s => document.getElementById(s);
  $('vCat').textContent = p.category;
  $('vName').textContent = p.name;
  $('vUrl').textContent = p.repo.replace('https://', '') + ' · pré-visualização';
  $('vAbout').textContent = p.about;
  $('vFeat').innerHTML = p.features.map(f => `<li>${esc(f)}</li>`).join('');
  $('vLangBar').innerHTML = p.langs.map(l => `<i style="width:${l.pct}%;background:${LANG_COLORS[l.name] || '#8d9aa7'}" title="${esc(l.name)} ${l.pct}%"></i>`).join('');
  $('vLangList').innerHTML = p.langs.map(l => `<li><i class="ldot" style="background:${LANG_COLORS[l.name] || '#8d9aa7'}"></i>${esc(l.name)}<span class="pc-val">${l.pct.toFixed(1).replace('.', ',')}%</span></li>`).join('');
  $('vTech').innerHTML = p.techs.map(t => `<li>${esc(t)}</li>`).join('');
  const note = $('vNote'); note.textContent = p.note || ''; note.hidden = !p.note;
  const repo = $('vRepo'); repo.href = p.repo; repo.innerHTML = GH + ' Ver código no GitHub';
  setDevice('desktop');
  $('vSide').scrollTop = 0;
  vFrame.srcdoc = ASSETS[id].html + ESC_SNIPPET;
  viewer.hidden = false; document.body.classList.add('v-open');
  refreshIcons();
  $('vClose').focus();
}
function closeViewer(){
  if (viewer.hidden) return;
  viewer.hidden = true; document.body.classList.remove('v-open');
  vFrame.removeAttribute('srcdoc'); vFrame.src = 'about:blank';
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
function setDevice(d){
  vWrap.classList.toggle('mobile', d === 'mobile');
  document.querySelectorAll('[data-dev]').forEach(b => b.classList.toggle('on', b.dataset.dev === d));
}
document.getElementById('vClose').addEventListener('click', closeViewer);
viewer.addEventListener('click', e => { if (e.target === viewer) closeViewer(); });
document.querySelectorAll('[data-dev]').forEach(b => b.addEventListener('click', () => setDevice(b.dataset.dev)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeViewer(); });


function renderContact(){
  const rows = document.getElementById('contactRows'), c = DATA.contact;
  const row = (icon, label, value, actions) => `
    <div class="c-row">
      ${icon === 'github' ? GH.replace('class="gh"', 'class="gh" style="width:19px;height:19px;fill:var(--accent)"') : `<i data-lucide="${icon}"></i>`}
      <div><span class="c-label">${label}</span><span class="c-value">${esc(value)}</span></div>
      <div class="c-actions">${actions}</div>
    </div>`;
  const copyBtn = (txt, what) => `<button class="icon-btn" type="button" data-copy="${esc(txt)}" data-what="${what}" aria-label="Copiar ${what}" title="Copiar ${what}"><i data-lucide="copy"></i></button>`;
  rows.innerHTML =
    row('mail', 'E-MAIL', c.email, copyBtn(c.email, 'e-mail') + `<a class="icon-btn" href="mailto:${esc(c.email)}" aria-label="Enviar e-mail" title="Enviar e-mail"><i data-lucide="send"></i></a>`) +
    row('phone', 'TELEFONE', c.phone.display, copyBtn(c.phone.display, 'telefone') + `<a class="icon-btn" href="tel:${esc(c.phone.tel)}" aria-label="Ligar" title="Ligar"><i data-lucide="phone-call"></i></a>`) +
    c.socials.map(s => row(s.icon, s.label, s.value, `<a class="icon-btn" href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="Abrir ${esc(s.label)}" title="Abrir ${esc(s.label)}"><i data-lucide="arrow-up-right"></i></a>`)).join('');

  rows.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    const msg = `${b.dataset.what[0].toUpperCase() + b.dataset.what.slice(1)} copiado para a área de transferência`;
    try { await navigator.clipboard.writeText(b.dataset.copy); }
    catch { const t = document.createElement('textarea'); t.value = b.dataset.copy; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    toast(msg, 'check');
  });
}


const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 8), { passive:true });

const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
function setMenu(open){
  mobileMenu.classList.toggle('open', open);
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}
burger.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });


const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    document.querySelectorAll('.nav-links a').forEach(a =>
      a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
['sobre','skills','projetos','contato'].forEach(id => spy.observe(document.getElementById(id)));


renderIdentity();
renderAbout();
renderSkills();
renderPhoto();
renderProjects();
renderContact();
refreshIcons();


const revealIO = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting){ en.target.classList.add('in'); revealIO.unobserve(en.target); } });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => revealIO.observe(el));


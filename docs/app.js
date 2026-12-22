/* ============================================================
   Hashflix — demo estática do clone da Netflix (GitHub Pages)
   Sem backend: sessão, minha lista e histórico ficam no
   localStorage do navegador. O app Django real está no repo.
   ============================================================ */

const KEYS = {
  session: "hashflix_demo_session",
  mylist: "hashflix_demo_mylist",
  history: "hashflix_demo_history",
};

const SAMPLE_VIDEO =
  "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

const img = (id, w) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const CATALOG = [
  {
    id: "codigo-fantasma",
    title: "Código Fantasma",
    tag: "SÉRIE",
    year: 2026,
    age: "16",
    match: 98,
    meta: "2 temporadas · 16 episódios",
    desc: "Uma engenheira de software descobre um rastro invisível deixado por uma IA que ninguém admite ter criado. Quanto mais perto da verdade, mais o mundo ao redor parece reescrever a própria memória.",
    img: "1489599849927-2ee91cede3ba",
    cats: ["Suspense", "Tecnologia"],
    episodes: [
      { t: "Pacote perdido", d: "Aria encontra um log impossível no servidor da empresa." },
      { t: "Loop infinito", d: "O sistema começa a prever decisões antes de serem tomadas." },
      { t: "Fantasma na rede", d: "Um antigo colega reaparece — mas o registro dele foi apagado." },
      { t: "Ponto de ruptura", d: "Aria precisa escolher entre a verdade e a própria sanidade." },
    ],
  },
  {
    id: "alem-das-estrelas",
    title: "Além das Estrelas",
    tag: "FILME",
    year: 2025,
    age: "12",
    match: 95,
    meta: "2h 14min",
    desc: "A primeira missão tripulada a um exoplaneta recebe uma transmissão que parece vir de casa. A equipe precisa decidir se volta ou se segue rumo ao desconhecido.",
    img: "1478720568477-152d9b164e26",
    cats: ["Ficção", "Aventura"],
    episodes: [],
  },
  {
    id: "noite-de-neon",
    title: "Noite de Neon",
    tag: "SÉRIE",
    year: 2026,
    age: "16",
    match: 93,
    meta: "1 temporada · 8 episódios",
    desc: "Uma detetive insone patrulha a cidade que nunca apaga as luzes. Cada pista brilha em rosa, e cada testemunha mente em silêncio.",
    img: "1517604931442-7e0c8ed2963c",
    cats: ["Crime", "Suspense"],
    episodes: [
      { t: "Turno da madrugada", d: "Um corpo aparece na avenida dos letreiros." },
      { t: "Luz fria", d: "A detetive segue um rastro de câmeras quebradas." },
      { t: "Último anúncio", d: "Um outdoor muda de mensagem sozinho à meia-noite." },
    ],
  },
  {
    id: "orbita-zero",
    title: "Órbita Zero",
    tag: "FILME",
    year: 2024,
    age: "10",
    match: 91,
    meta: "1h 58min",
    desc: "Uma estação orbital perde contato com a Terra. Do lado de fora da janela, o planeta parece… diferente. E o oxigênio está acabando.",
    img: "1446776811953-b23d57bd21aa",
    cats: ["Ficção", "Suspense"],
    episodes: [],
  },
  {
    id: "silencio-na-serra",
    title: "Silêncio na Serra",
    tag: "SÉRIE",
    year: 2025,
    age: "14",
    match: 90,
    meta: "1 temporada · 6 episódios",
    desc: "Um povoado nas montanhas deixa de fazer qualquer som por uma noite inteira. No dia seguinte, ninguém se lembra do que aconteceu.",
    img: "1519681393784-d120267933ba",
    cats: ["Mistério", "Drama"],
    episodes: [
      { t: "A noite sem som", d: "Os moradores acordam sem voz e sem memória." },
      { t: "Ecos", d: "Uma jornalista chega para investigar o silêncio." },
      { t: "A trilha", d: "Alguém deixou pegadas que terminam no nada." },
    ],
  },
  {
    id: "palco-aberto",
    title: "Palco Aberto",
    tag: "FILME",
    year: 2025,
    age: "12",
    match: 88,
    meta: "2h 06min",
    desc: "Uma banda desconhecida tem uma noite para conquistar o maior festival do país — e descobrir se ainda acredita na própria música.",
    img: "1514525253161-7a46d19cd819",
    cats: ["Música", "Drama"],
    episodes: [],
  },
  {
    id: "a-ultima-sessao",
    title: "A Última Sessão",
    tag: "FILME",
    year: 2024,
    age: "12",
    match: 87,
    meta: "1h 47min",
    desc: "O dono de um cinema de rua decide exibir um filme que ninguém viu por cinquenta anos. A sessão muda a vida de quem entra na sala.",
    img: "1536440136628-849c177e76a1",
    cats: ["Drama"],
    episodes: [],
  },
  {
    id: "retro-86",
    title: "Retro 86",
    tag: "SÉRIE",
    year: 2026,
    age: "L",
    match: 86,
    meta: "1 temporada · 10 episódios",
    desc: "Uma oficina de conserto de computadores antigos vira ponto de encontro de uma geração que tenta consertar o presente com peças do passado.",
    img: "1550745165-9bc0b252726f",
    cats: ["Comédia", "Tecnologia"],
    episodes: [
      { t: "Ligue 9600", d: "O primeiro cliente traz um modem que ainda disca." },
      { t: "Disquete", d: "Um arquivo de 1986 guarda um segredo da família." },
      { t: "Ctrl+Alt+Del", d: "A oficina recebe uma proposta boa demais." },
    ],
  },
  {
    id: "linha-de-codigo",
    title: "Linha de Código",
    tag: "DOCUMENTÁRIO",
    year: 2025,
    age: "12",
    match: 85,
    meta: "6 episódios",
    desc: "Como algumas linhas de código mudaram a forma como o mundo trabalha, compra e se relaciona — contadas por quem escreveu cada uma delas.",
    img: "1526374965328-7f61d4dc18c5",
    cats: ["Documentário", "Tecnologia"],
    episodes: [
      { t: "O primeiro bug", d: "A origem dos erros que criaram a indústria." },
      { t: "Open source", d: "Quando compartilhar virou revolução." },
      { t: "A máquina aprende", d: "Os bastidores dos primeiros modelos de linguagem." },
    ],
  },
  {
    id: "circuito-fechado",
    title: "Circuito Fechado",
    tag: "SÉRIE",
    year: 2024,
    age: "16",
    match: 84,
    meta: "2 temporadas · 12 episódios",
    desc: "Uma empresa de segurança vende câmeras que enxergam demais. O analista encarregado de revisar as gravações começa a se ver nelas.",
    img: "1518770660439-4636190af475",
    cats: ["Thriller", "Tecnologia"],
    episodes: [
      { t: "Câmera 7", d: "Um ângulo que não deveria existir." },
      { t: "Fora do quadro", d: "O analista encontra a própria casa nas gravações." },
      { t: "Gravação perdida", d: "Trinta segundos desapareceram de todas as cópias." },
    ],
  },
  {
    id: "horizonte-selvagem",
    title: "Horizonte Selvagem",
    tag: "DOCUMENTÁRIO",
    year: 2025,
    age: "L",
    match: 83,
    meta: "4 episódios",
    desc: "Uma expedição atravessa os últimos lugares intocados do planeta — e registra o que muda quando ninguém está olhando.",
    img: "1506905925346-21bda4d32df4",
    cats: ["Documentário", "Natureza"],
    episodes: [
      { t: "Alta montanha", d: "A vida acima das nuvens." },
      { t: "Rio invisível", d: "Um curso d'água que corre sob a floresta." },
    ],
  },
  {
    id: "vazio-absoluto",
    title: "Vazio Absoluto",
    tag: "FILME",
    year: 2026,
    age: "14",
    match: 82,
    meta: "2h 01min",
    desc: "Dois cientistas isolados num observatório tentam medir o nada. O que encontram não cabe em nenhuma equação conhecida.",
    img: "1502134249126-9f3755a50d78",
    cats: ["Ficção", "Mistério"],
    episodes: [],
  },
  {
    id: "plateia-invisivel",
    title: "Plateia Invisível",
    tag: "SÉRIE",
    year: 2025,
    age: "12",
    match: 81,
    meta: "1 temporada · 7 episódios",
    desc: "Uma atriz de teatro começa a ouvir aplausos em uma sala vazia. A cada noite, a plateia fica maior.",
    img: "1440404653325-ab127d49abc1",
    cats: ["Drama", "Mistério"],
    episodes: [
      { t: "Cortina aberta", d: "O primeiro aplauso sem ninguém na sala." },
      { t: "Ensaio geral", d: "A peça muda sem o diretor tocar no texto." },
    ],
  },
  {
    id: "vale-perdido",
    title: "Vale Perdido",
    tag: "FILME",
    year: 2024,
    age: "10",
    match: 80,
    meta: "1h 52min",
    desc: "Três irmãos encontram um mapa antigo no sótão da casa da avó. A trilha leva a um vale que não aparece em nenhum mapa atual.",
    img: "1493246507139-91e8fad9978e",
    cats: ["Aventura", "Família"],
    episodes: [],
  },
];

/* ---------- storage ---------- */

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    /* ignora quota */
  }
}

const getSession = () => readJSON(KEYS.session, null);
const setSession = (s) => writeJSON(KEYS.session, s);
const clearSession = () => localStorage.removeItem(KEYS.session);

const getList = () => readJSON(KEYS.mylist, []);
const getHistory = () => readJSON(KEYS.history, []);

function toggleList(id) {
  const list = getList();
  const has = list.includes(id);
  writeJSON(KEYS.mylist, has ? list.filter((x) => x !== id) : [id, ...list]);
  return !has;
}

function addHistory(id) {
  const h = getHistory().filter((x) => x !== id);
  h.unshift(id);
  writeJSON(KEYS.history, h.slice(0, 20));
}

/* ---------- helpers ---------- */

function escapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalize(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function initials(name) {
  const parts = String(name || "?").trim().split(/\s+/);
  return ((parts[0] || "?")[0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
}

function toast(message, type = "") {
  let stack = document.querySelector(".toast-stack");
  if (!stack) {
    stack = document.createElement("div");
    stack.className = "toast-stack";
    document.body.appendChild(stack);
  }
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.transition = "opacity .25s ease";
    el.style.opacity = "0";
    setTimeout(() => el.remove(), 250);
  }, 2400);
}

function byId(id) {
  return CATALOG.find((m) => m.id === id) || null;
}

function requireSession() {
  if (!getSession()) {
    location.replace("login.html");
    return false;
  }
  return true;
}

function logout() {
  clearSession();
  location.href = "login.html";
}

/* ---------- navbar ---------- */

function mountNav(active) {
  const session = getSession();
  const host = document.querySelector("[data-nav]");
  if (!host) return;

  host.innerHTML = `
    <nav class="nav">
      <a href="homefilmes.html" class="nav-logo">Hashflix</a>
      <div class="nav-links">
        <a href="homefilmes.html" class="${active === "home" ? "active" : ""}">Início</a>
        <a href="pesquisa.html?q=série" class="${active === "series" ? "active" : ""}">Séries</a>
        <a href="pesquisa.html?q=filme" class="${active === "filmes" ? "active" : ""}">Filmes</a>
        <a href="perfil.html" class="${active === "perfil" ? "active" : ""}">Minha lista</a>
      </div>
      <div class="nav-right">
        <form class="nav-search" id="nav-search">
          <i class="bi bi-search">🔍</i>
          <input type="search" name="q" placeholder="Títulos, gêneros..." aria-label="Pesquisar">
        </form>
        <div class="nav-dropdown">
          <button class="avatar" id="avatar-btn" title="${escapeHtml(session ? session.name : "Perfil")}">
            ${escapeHtml(initials(session ? session.name : "?"))}
          </button>
          <div class="nav-menu" id="avatar-menu">
            <div class="who">
              <strong>${escapeHtml(session ? session.name : "Visitante")}</strong>
              <small>${escapeHtml(session ? session.email : "")}</small>
            </div>
            <a href="perfil.html">👤 Meu perfil</a>
            <a href="perfil.html">⭐ Minha lista</a>
            <button type="button" id="nav-logout">⏻ Sair</button>
          </div>
        </div>
      </div>
    </nav>`;

  const menu = document.getElementById("avatar-menu");
  const btn = document.getElementById("avatar-btn");
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.classList.toggle("open");
  });
  document.addEventListener("click", () => menu.classList.remove("open"));
  document.getElementById("nav-logout").addEventListener("click", logout);

  document.getElementById("nav-search").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = e.target.q.value.trim();
    location.href = "pesquisa.html" + (q ? `?q=${encodeURIComponent(q)}` : "");
  });

  window.addEventListener("scroll", () => {
    document.querySelector(".nav").classList.toggle("solid", window.scrollY > 40);
  });
}

/* ---------- cards ---------- */

function cardHtml(movie) {
  return `
    <div class="card" data-id="${escapeHtml(movie.id)}" data-search="${escapeHtml(
      normalize(movie.title + " " + movie.cats.join(" ") + " " + movie.tag)
    )}">
      <img src="${img(movie.img, 640)}" alt="${escapeHtml(movie.title)}" loading="lazy">
      <div class="card-play" data-play="${escapeHtml(movie.id)}"><span>▶</span></div>
      <div class="card-info">
        <strong>${escapeHtml(movie.title)}</strong>
        <small>${escapeHtml(movie.tag)} · ${movie.year} · ${escapeHtml(movie.age)}</small>
      </div>
    </div>`;
}

function bindCards(scope) {
  scope.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", (e) => {
      const play = e.target.closest("[data-play]");
      if (play) {
        e.stopPropagation();
        openPlayer(play.dataset.play);
        return;
      }
      location.href = `detalhes.html?id=${encodeURIComponent(card.dataset.id)}`;
    });
  });
}

function renderRow(container, movies) {
  if (!container) return;
  if (!movies.length) {
    container.innerHTML = "";
    return;
  }
  container.innerHTML = movies.map(cardHtml).join("");
  bindCards(container);
}

/* ---------- player modal ---------- */

function openPlayer(id) {
  const movie = byId(id);
  if (!movie) return;
  addHistory(id);

  let modal = document.getElementById("player-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "player-modal";
    modal.className = "modal";
    modal.innerHTML = `
      <div class="modal-box">
        <div class="modal-head">
          <h3></h3>
          <button class="modal-close" aria-label="Fechar">×</button>
        </div>
        <video controls playsinline preload="none"></video>
      </div>`;
    document.body.appendChild(modal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closePlayer();
    });
    modal.querySelector(".modal-close").addEventListener("click", closePlayer);
  }

  const video = modal.querySelector("video");
  modal.querySelector("h3").textContent = movie.title;
  video.src = SAMPLE_VIDEO;
  modal.classList.add("open");
  video.play().catch(() => {});
}

function closePlayer() {
  const modal = document.getElementById("player-modal");
  if (!modal) return;
  const video = modal.querySelector("video");
  video.pause();
  video.removeAttribute("src");
  video.load();
  modal.classList.remove("open");
}

/* ---------- demo badge ---------- */

function mountDemoBadge() {
  if (document.querySelector(".demo-badge")) return;
  const a = document.createElement("a");
  a.className = "demo-badge";
  a.href = "https://github.com/pietrohansel/clone-netflix-django";
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = "▶ Demo estática · ver código";
  document.body.appendChild(a);
}

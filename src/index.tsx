import { Hono } from 'hono'
import { cors } from 'hono/cors'
import api from './routes/api'

const app = new Hono()

app.use('/api/*', cors())
app.route('/api', api)

// Inline favicon
app.get('/favicon.svg', (c) => {
  return c.body(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#1a1f2e"/><path d="M16 4L4 12v16h8v-8h8v8h8V12L16 4z" fill="#c9a84c"/></svg>',
    200,
    { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public,max-age=86400' }
  )
})

// Serve the main SPA
app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ArchiManager — Gestion d'Agence d'Architecture</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.0/css/all.min.css" />
  <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/dayjs@1.11.10/dayjs.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/dayjs@1.11.10/locale/fr.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
  <style>
    :root {
      --arch-dark: #1a1f2e;
      --arch-darker: #0f1117;
      --arch-surface: #242936;
      --arch-card: #2d3347;
      --arch-border: #3a4058;
      --arch-accent: #c9a84c;
      --arch-accent2: #e8c97a;
      --arch-blue: #4a90d9;
      --arch-green: #2ec27e;
      --arch-red: #e05252;
      --arch-purple: #8b5cf6;
      --arch-text: #e8eaf0;
      --arch-muted: #8892a4;
    }
    /* ===== LIGHT THEME ===== */
    body.light {
      --arch-dark: #f0f2f7;
      --arch-darker: #e4e8f0;
      --arch-surface: #ffffff;
      --arch-card: #ffffff;
      --arch-border: #d1d8e8;
      --arch-accent: #b8922a;
      --arch-accent2: #c9a84c;
      --arch-blue: #2176c7;
      --arch-green: #1a9e5e;
      --arch-red: #c93a3a;
      --arch-purple: #7c3aed;
      --arch-text: #1e2433;
      --arch-muted: #6b7a96;
    }
    body.light ::-webkit-scrollbar-track { background: #e4e8f0; }
    body.light ::-webkit-scrollbar-thumb { background: #c0c8d8; }
    body.light .modal-overlay { background: rgba(0,0,0,0.4); }
    body.light select.input-field option { background: #ffffff; color: #1e2433; }
    /* Theme switch button */
    .theme-switch { display:flex; align-items:center; gap:8px; padding:6px 10px; border-radius:8px; cursor:pointer; border:1px solid var(--arch-border); background:var(--arch-surface); color:var(--arch-muted); font-size:13px; transition:all 0.2s; }
    .theme-switch:hover { border-color:var(--arch-accent); color:var(--arch-accent); }
    .theme-switch .switch-track { width:34px; height:18px; border-radius:9px; background:var(--arch-border); position:relative; transition:background 0.2s; flex-shrink:0; }
    .theme-switch .switch-thumb { width:14px; height:14px; border-radius:50%; background:var(--arch-muted); position:absolute; top:2px; left:2px; transition:all 0.2s; }
    body.light .theme-switch .switch-track { background:var(--arch-accent); }
    body.light .theme-switch .switch-thumb { left:18px; background:#fff; }
    * { box-sizing: border-box; }
    body { font-family: 'Segoe UI', system-ui, sans-serif; background: var(--arch-darker); color: var(--arch-text); margin: 0; min-height: 100vh; transition: background 0.3s, color 0.3s; }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: var(--arch-dark); }
    ::-webkit-scrollbar-thumb { background: var(--arch-border); border-radius: 3px; }
    .sidebar { background: var(--arch-dark); border-right: 1px solid var(--arch-border); width: 260px; min-height: 100vh; position: fixed; left: 0; top: 0; z-index: 100; transition: transform 0.3s; }
    .main-content { margin-left: 260px; min-height: 100vh; }
    .nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-radius: 8px; cursor: pointer; transition: all 0.2s; color: var(--arch-muted); margin: 2px 8px; font-size: 14px; }
    .nav-item:hover { background: var(--arch-surface); color: var(--arch-text); }
    .nav-item.active { background: rgba(201,168,76,0.15); color: var(--arch-accent); border-left: 3px solid var(--arch-accent); margin-left: 5px; }
    .nav-item i { width: 18px; text-align: center; }
    .card { background: var(--arch-card); border: 1px solid var(--arch-border); border-radius: 12px; padding: 20px; }
    .card-sm { background: var(--arch-card); border: 1px solid var(--arch-border); border-radius: 10px; padding: 14px; }
    .btn { display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: 500; cursor: pointer; border: none; transition: all 0.2s; }
    .btn-primary { background: var(--arch-accent); color: #1a1200; }
    .btn-primary:hover { background: var(--arch-accent2); }
    .btn-secondary { background: var(--arch-surface); color: var(--arch-text); border: 1px solid var(--arch-border); }
    .btn-secondary:hover { background: var(--arch-border); }
    .btn-danger { background: rgba(224,82,82,0.15); color: var(--arch-red); border: 1px solid rgba(224,82,82,0.3); }
    .btn-danger:hover { background: rgba(224,82,82,0.25); }
    .btn-sm { padding: 5px 10px; font-size: 12px; }
    .badge { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
    .input-field { background: var(--arch-surface); border: 1px solid var(--arch-border); border-radius: 8px; padding: 8px 12px; color: var(--arch-text); font-size: 13px; width: 100%; outline: none; transition: border 0.2s; }
    .input-field:focus { border-color: var(--arch-accent); }
    .input-field::placeholder { color: var(--arch-muted); }
    select.input-field option { background: var(--arch-surface); }
    textarea.input-field { resize: vertical; min-height: 80px; }
    .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; }
    .modal { background: var(--arch-card); border: 1px solid var(--arch-border); border-radius: 16px; width: 100%; max-width: 640px; max-height: 90vh; overflow-y: auto; }
    .modal-lg { max-width: 900px; }
    .modal-header { padding: 20px 24px 0; display: flex; justify-content: space-between; align-items: center; }
    .modal-body { padding: 20px 24px; }
    .modal-footer { padding: 0 24px 20px; display: flex; gap: 10px; justify-content: flex-end; }
    .stat-card { background: var(--arch-card); border: 1px solid var(--arch-border); border-radius: 12px; padding: 18px; }
    .gantt-bar { height: 32px; border-radius: 4px; position: absolute; opacity: 0.85; cursor: pointer; transition: opacity 0.2s; display: flex; align-items: center; padding: 0 8px; font-size: 11px; font-weight: 600; white-space: nowrap; overflow: hidden; }
    .gantt-bar:hover { opacity: 1; }
    .progress-bar { height: 4px; background: var(--arch-border); border-radius: 2px; overflow: hidden; }
    .progress-fill { height: 100%; border-radius: 2px; transition: width 0.3s; }
    .tag { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 4px; font-size: 11px; background: var(--arch-surface); color: var(--arch-muted); border: 1px solid var(--arch-border); }
    .avatar { width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; flex-shrink: 0; }
    .table-row { border-bottom: 1px solid var(--arch-border); }
    .table-row:hover { background: rgba(255,255,255,0.02); }
    .section-title { font-size: 18px; font-weight: 700; color: var(--arch-text); }
    .label { font-size: 12px; color: var(--arch-muted); font-weight: 500; margin-bottom: 4px; }
    .divider { border: none; border-top: 1px solid var(--arch-border); margin: 16px 0; }
    .toast { position: fixed; bottom: 20px; right: 20px; background: var(--arch-card); border: 1px solid var(--arch-border); border-radius: 10px; padding: 12px 20px; font-size: 13px; z-index: 9999; animation: slideIn 0.3s ease; max-width: 320px; }
    @keyframes slideIn { from { transform: translateX(100px); opacity: 0; } to { transform: none; opacity: 1; } }
    .gantt-container { overflow-x: auto; }
    .gantt-grid { position: relative; }
    .milestone-diamond { width: 16px; height: 16px; background: var(--arch-accent); transform: rotate(45deg); border: 2px solid #fff; }
    .spinner { width: 24px; height: 24px; border: 3px solid var(--arch-border); border-top-color: var(--arch-accent); border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .nav-section { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: var(--arch-muted); padding: 8px 16px 4px; margin-top: 8px; }
    .page { display: none; animation: fadeIn 0.2s ease; }
    .page.active { display: block; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
    .reminder-badge { background: rgba(201,168,76,0.2); color: var(--arch-accent); }
    .spec-section { background: var(--arch-surface); border: 1px solid var(--arch-border); border-radius: 8px; padding: 14px; margin-bottom: 10px; }
    .gantt-row { display: flex; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.04); }
    .gantt-label { width: 280px; flex-shrink: 0; padding: 6px 12px; font-size: 12px; }
    .gantt-track { flex: 1; height: 44px; position: relative; }
    .rss-card { background: var(--arch-card); border: 1px solid var(--arch-border); border-radius: 10px; padding: 14px 16px; transition: border-color 0.2s; }
    .rss-card:hover { border-color: var(--arch-accent); }
    .rss-card.new-item { border-left: 3px solid var(--arch-accent); }
    .tab-btn { padding: 8px 18px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; border: none; transition: all 0.2s; color: var(--arch-muted); background: transparent; }
    .tab-btn.active { background: var(--arch-card); color: var(--arch-text); }
    .tab-btn:hover:not(.active) { color: var(--arch-text); }
    .source-card { background: var(--arch-card); border: 1px solid var(--arch-border); border-radius: 10px; padding: 14px 16px; }
    .source-card.disabled { opacity: 0.5; }
    .source-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .feed-skeleton { background: linear-gradient(90deg, var(--arch-surface) 25%, var(--arch-border) 50%, var(--arch-surface) 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; border-radius: 6px; }
    @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
    .keyword-chip { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 12px; font-size: 11px; background: rgba(201,168,76,0.15); color: var(--arch-accent); border: 1px solid rgba(201,168,76,0.3); }
    .cat-badge { display: inline-flex; padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
  </style>
</head>
<body>
  <!-- Sidebar -->
  <aside class="sidebar flex flex-col" id="sidebar">
    <div class="p-5 border-b" style="border-color:var(--arch-border)">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-lg flex items-center justify-center" style="background:var(--arch-accent)">
          <i class="fas fa-drafting-compass text-black text-base"></i>
        </div>
        <div>
          <div class="font-bold text-sm" style="color:var(--arch-accent)">ArchiManager</div>
          <div class="text-xs" style="color:var(--arch-muted)">Gestion d'agence</div>
        </div>
      </div>
    </div>
    <nav class="flex-1 py-3 overflow-y-auto">
      <div class="nav-section">Vue d'ensemble</div>
      <div class="nav-item active" onclick="showPage('dashboard')"><i class="fas fa-chart-pie"></i> Tableau de bord</div>
      
      <div class="nav-section">Projets & Affaires</div>
      <div class="nav-item" onclick="showPage('projects')"><i class="fas fa-building"></i> Projets</div>
      <div class="nav-item" onclick="showPage('tenders')"><i class="fas fa-file-contract"></i> Appels d'offres</div>
      <div class="nav-item" onclick="showPage('specs')"><i class="fas fa-clipboard-list"></i> Spécifications</div>
      
      <div class="nav-section">Planning & Équipe</div>
      <div class="nav-item" onclick="showPage('gantt')"><i class="fas fa-calendar-alt"></i> Planning Gantt</div>
      <div class="nav-item" onclick="showPage('team')"><i class="fas fa-users"></i> Équipe</div>
      
      <div class="nav-section">Carnet d'adresses</div>
      <div class="nav-item" onclick="showPage('contacts')"><i class="fas fa-address-book"></i> Contacts</div>

      <div class="nav-section">Configuration</div>
      <div class="nav-item" onclick="showPage('settings')"><i class="fas fa-cog"></i> Paramètres</div>
    </nav>
    <div class="p-4 border-t" style="border-color:var(--arch-border)">
      <div class="flex items-center gap-3">
        <div class="avatar" style="background:rgba(201,168,76,0.2);color:var(--arch-accent)">SA</div>
        <div>
          <div class="text-xs font-semibold">Sophie Archambault</div>
          <div class="text-xs" style="color:var(--arch-muted)">Architecte Principale</div>
        </div>
      </div>
    </div>
  </aside>

  <!-- Main Content -->
  <main class="main-content">
    <!-- Header -->
    <header class="sticky top-0 z-50 px-6 py-3 flex items-center justify-between" style="background:var(--arch-darker);border-bottom:1px solid var(--arch-border)">
      <div>
        <h1 class="text-lg font-bold" id="page-title">Tableau de bord</h1>
        <p class="text-xs" style="color:var(--arch-muted)" id="page-subtitle">Vue d'ensemble de l'agence</p>
      </div>
      <div class="flex items-center gap-3">
        <div class="relative">
          <i class="fas fa-bell text-sm cursor-pointer" style="color:var(--arch-muted)" id="bell-icon"></i>
          <span class="absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs flex items-center justify-center font-bold" style="background:var(--arch-accent);color:#000" id="reminder-count">0</span>
        </div>
        <!-- Theme switch -->
        <button class="theme-switch" onclick="toggleTheme()" title="Basculer thème clair/sombre" id="theme-toggle-btn">
          <i class="fas fa-sun text-xs" id="theme-icon"></i>
          <div class="switch-track"><div class="switch-thumb"></div></div>
          <span id="theme-label" class="hidden sm:inline">Clair</span>
        </button>
        <button class="btn btn-primary btn-sm" id="header-add-btn" onclick="handleHeaderAdd()">
          <i class="fas fa-plus"></i> <span id="header-add-label">Nouveau</span>
        </button>
      </div>
    </header>

    <div class="p-6">
      <!-- DASHBOARD -->
      <div class="page active" id="page-dashboard"></div>

      <!-- PROJECTS -->
      <div class="page" id="page-projects"></div>

      <!-- TENDERS -->
      <div class="page" id="page-tenders"></div>

      <!-- SPECS -->
      <div class="page" id="page-specs"></div>

      <!-- GANTT -->
      <div class="page" id="page-gantt"></div>

      <!-- TEAM -->
      <div class="page" id="page-team"></div>

      <!-- CONTACTS -->
      <div class="page" id="page-contacts"></div>

      <!-- SETTINGS -->
      <div class="page" id="page-settings"></div>
    </div>
  </main>

  <!-- Modal Container -->
  <div id="modal-container"></div>
  <!-- Toast Container -->
  <div id="toast-container"></div>

  <script>
  // ============================================================
  // THEME MANAGEMENT
  // ============================================================
  function initTheme() {
    const saved = localStorage.getItem('arch-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isLight = saved ? saved === 'light' : !prefersDark;
    if (isLight) {
      document.body.classList.add('light');
    } else {
      document.body.classList.remove('light');
    }
    updateThemeUI();
  }

  function toggleTheme() {
    const isLight = document.body.classList.toggle('light');
    localStorage.setItem('arch-theme', isLight ? 'light' : 'dark');
    updateThemeUI();
    // Re-render current page to update chart colors
    if (currentPage === 'dashboard') renderDashboard();
  }

  function updateThemeUI() {
    const isLight = document.body.classList.contains('light');
    const icon = document.getElementById('theme-icon');
    const label = document.getElementById('theme-label');
    if (icon) {
      icon.className = isLight ? 'fas fa-moon text-xs' : 'fas fa-sun text-xs';
    }
    if (label) {
      label.textContent = isLight ? 'Sombre' : 'Clair';
    }
  }

  // ============================================================
  // STATE & UTILS
  // ============================================================
  let currentPage = 'dashboard';
  let state = { projects: [], tenders: [], specs: [], team: [], tasks: [], contacts: [], stats: null, rssSources: [] };
  let charts = {};

  const API = '/api';
  const ax = axios.create({ baseURL: API });

  function showToast(msg, type = 'success') {
    const t = document.createElement('div');
    const colors = { success: 'var(--arch-green)', error: 'var(--arch-red)', warning: 'var(--arch-accent)' };
    t.className = 'toast';
    t.style.borderColor = colors[type] || colors.success;
    t.innerHTML = \`<i class="fas fa-\${type==='success'?'check-circle':type==='error'?'times-circle':'exclamation-triangle'} mr-2" style="color:\${colors[type]}"></i>\${msg}\`;
    document.getElementById('toast-container').appendChild(t);
    setTimeout(() => t.remove(), 3000);
  }

  function formatDate(d) { if (!d) return '—'; return new Date(d).toLocaleDateString('fr-FR'); }
  function formatCurrency(n) { return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n || 0); }
  function formatDateInput(d) { if (!d) return ''; return d.substring(0, 10); }
  
  const STATUS_COLORS = {
    prospect: '#8892a4', tender: '#f59e0b', design: '#4a90d9', permits: '#8b5cf6',
    construction: '#f97316', completed: '#2ec27e', archived: '#8892a4',
    draft: '#8892a4', submitted: '#4a90d9', won: '#2ec27e', lost: '#e05252', pending: '#f59e0b',
    'not-started': '#8892a4', 'in-progress': '#4a90d9', delayed: '#e05252', 'on-hold': '#f59e0b',
    approved: '#2ec27e', review: '#4a90d9', issued: '#8b5cf6',
    available: '#2ec27e', busy: '#f97316', 'on-leave': '#8892a4',
    client: '#4a90d9', contractor: '#f97316', consultant: '#8b5cf6', supplier: '#2ec27e', authority: '#c9a84c', other: '#8892a4'
  };

  const STATUS_LABELS = {
    prospect: "Prospect", tender: "Appel d'offres", design: "Conception", permits: "Permis",
    construction: "Chantier", completed: "Livré", archived: "Archivé",
    draft: "Brouillon", submitted: "Soumis", won: "Gagné", lost: "Perdu", pending: "En attente",
    residential: "Résidentiel", commercial: "Commercial", industrial: "Industriel", public: "Public",
    renovation: "Rénovation", other: "Autre",
    "not-started": "Non démarré", "in-progress": "En cours", delayed: "En retard", "on-hold": "En pause",
    principal: "Architecte Principal", architect: "Architecte", designer: "Designer",
    engineer: "Ingénieur", intern: "Stagiaire", admin: "Administratif", consultant: "Consultant",
    available: "Disponible", busy: "Occupé", "on-leave": "En congé",
    client: "Client", contractor: "Entreprise", supplier: "Fournisseur",
    authority: "Administration",
    approved: "Approuvé", review: "En révision", issued: "Émis",
    "pre-design": "Pré-conception", schematic: "ESQ/APS", "design-development": "APD",
    "construction-docs": "PRO/DCE", bidding: "Consultation",
    "post-construction": "Post-chantier",
    general: "Généralités", structural: "Structure", architectural: "Architecture",
    mechanical: "CVC", electrical: "Électricité", plumbing: "Plomberie",
    finishes: "Finitions", exterior: "Façades", site: "Aménagement ext."
  };

  function badge(status, size = '') {
    const color = STATUS_COLORS[status] || '#8892a4';
    const label = STATUS_LABELS[status] || status;
    return \`<span class="badge \${size}" style="background:\${color}22;color:\${color};border:1px solid \${color}44">\${label}</span>\`;
  }

  function avatarBg(str) {
    const colors = ['#4a90d9','#8b5cf6','#2ec27e','#f97316','#c9a84c','#e05252'];
    let h = 0; for (const c of str) h = (h * 31 + c.charCodeAt(0)) % colors.length;
    return colors[h];
  }

  function openModal(html) {
    const mc = document.getElementById('modal-container');
    mc.innerHTML = html;
    mc.querySelector('.modal-overlay').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeModal(); });
  }
  function closeModal() { document.getElementById('modal-container').innerHTML = ''; }

  async function loadAll() {
    const [p, te, sp, tm, ta, co, st, rs] = await Promise.all([
      ax.get('/projects'), ax.get('/tenders'), ax.get('/specs'),
      ax.get('/team'), ax.get('/tasks'), ax.get('/contacts'), ax.get('/stats'),
      ax.get('/rss/sources')
    ]);
    state.projects = p.data.data;
    state.tenders = te.data.data;
    state.specs = sp.data.data;
    state.team = tm.data.data;
    state.tasks = ta.data.data;
    state.contacts = co.data.data;
    state.stats = st.data.data;
    state.rssSources = rs.data.data;
    updateReminderCount();
  }

  function updateReminderCount() {
    const count = state.stats ? state.stats.tasks.reminders : 0;
    document.getElementById('reminder-count').textContent = count;
  }

  function showPage(page) {
    currentPage = page;
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const el = document.getElementById('page-' + page);
    if (el) el.classList.add('active');
    document.querySelectorAll('.nav-item').forEach(n => {
      if (n.getAttribute('onclick')?.includes("'" + page + "'")) n.classList.add('active');
    });
    const titles = {
      dashboard: ["Tableau de bord", "Vue d'ensemble de l'agence"],
      projects: ["Projets", "Gestion des projets architecturaux"],
      tenders: ["Appels d'offres", "Suivi des réponses aux appels d'offres"],
      specs: ["Spécifications", "Créateur de CCTP et spécifications techniques"],
      gantt: ["Planning Gantt", "Planification et jalons des projets"],
      team: ["Équipe", "Membres de l'équipe de conception"],
      contacts: ["Contacts", "Carnet d'adresses et partenaires"],
      settings: ["Paramètres", "Configuration des sources RSS et préférences"]
    };
    const [title, sub] = titles[page] || ['', ''];
    document.getElementById('page-title').textContent = title;
    document.getElementById('page-subtitle').textContent = sub;
    renderPage(page);
  }

  function handleHeaderAdd() {
    const actions = {
      dashboard: () => showPage('projects'),
      projects: () => openProjectModal(),
      tenders: () => openTenderModal(),
      specs: () => openSpecModal(),
      gantt: () => openTaskModal(),
      team: () => openTeamModal(),
      contacts: () => openContactModal(),
      settings: () => openRssSourceModal()
    };
    (actions[currentPage] || (() => {}))();
  }

  const ADD_LABELS = {
    dashboard: 'Nouveau projet', projects: 'Nouveau projet', tenders: 'Nouvel A/O',
    specs: 'Nouvelle spec', gantt: 'Nouvelle tâche', team: 'Nouveau membre',
    contacts: 'Nouveau contact', settings: 'Nouvelle source RSS'
  };

  function renderPage(page) {
    const renders = {
      dashboard: renderDashboard,
      projects: renderProjects,
      tenders: renderTenders,
      specs: renderSpecs,
      gantt: renderGantt,
      team: renderTeam,
      contacts: renderContacts,
      settings: renderSettings
    };
    document.getElementById('header-add-label').textContent = ADD_LABELS[page] || 'Nouveau';
    if (renders[page]) renders[page]();
  }

  // ============================================================
  // DASHBOARD
  // ============================================================
  function renderDashboard() {
    const s = state.stats;
    if (!s) return;
    const now = new Date();
    const upcomingReminders = state.tasks.filter(t => {
      if (!t.reminderDate) return false;
      const rem = new Date(t.reminderDate);
      const diff = (rem - now) / (1000*60*60*24);
      return diff >= 0 && diff <= 14;
    }).slice(0, 5);

    const recentProjects = [...state.projects]
      .sort((a,b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      .slice(0, 4);

    document.getElementById('page-dashboard').innerHTML = \`
      <div class="grid grid-cols-2 gap-4 mb-6" style="grid-template-columns:repeat(4,1fr)">
        <div class="stat-card">
          <div class="flex items-center justify-between mb-3">
            <div class="text-xs font-semibold uppercase tracking-wide" style="color:var(--arch-muted)">Projets actifs</div>
            <i class="fas fa-building" style="color:var(--arch-blue)"></i>
          </div>
          <div class="text-3xl font-bold">\${s.projects.active}</div>
          <div class="text-xs mt-1" style="color:var(--arch-muted)">\${s.projects.total} au total</div>
          <div class="progress-bar mt-2"><div class="progress-fill" style="width:\${s.projects.total?s.projects.active/s.projects.total*100:0}%;background:var(--arch-blue)"></div></div>
        </div>
        <div class="stat-card">
          <div class="flex items-center justify-between mb-3">
            <div class="text-xs font-semibold uppercase tracking-wide" style="color:var(--arch-muted)">Budget total</div>
            <i class="fas fa-euro-sign" style="color:var(--arch-accent)"></i>
          </div>
          <div class="text-2xl font-bold">\${formatCurrency(s.projects.totalBudget)}</div>
          <div class="text-xs mt-1" style="color:var(--arch-muted)">Projets en cours</div>
        </div>
        <div class="stat-card">
          <div class="flex items-center justify-between mb-3">
            <div class="text-xs font-semibold uppercase tracking-wide" style="color:var(--arch-muted)">Taux de succès A/O</div>
            <i class="fas fa-trophy" style="color:var(--arch-green)"></i>
          </div>
          <div class="text-3xl font-bold" style="color:var(--arch-green)">\${s.tenders.winRate}%</div>
          <div class="text-xs mt-1" style="color:var(--arch-muted)">\${s.tenders.won} gagnés / \${s.tenders.won+s.tenders.lost} répondus</div>
          <div class="progress-bar mt-2"><div class="progress-fill" style="width:\${s.tenders.winRate}%;background:var(--arch-green)"></div></div>
        </div>
        <div class="stat-card">
          <div class="flex items-center justify-between mb-3">
            <div class="text-xs font-semibold uppercase tracking-wide" style="color:var(--arch-muted)">Rappels à venir</div>
            <i class="fas fa-bell" style="color:var(--arch-accent)"></i>
          </div>
          <div class="text-3xl font-bold" style="color:var(--arch-accent)">\${s.tasks.reminders}</div>
          <div class="text-xs mt-1" style="color:var(--arch-muted)">Dans les 14 prochains jours</div>
        </div>
      </div>

      <div class="grid gap-6" style="grid-template-columns:2fr 1fr">
        <!-- Projets récents -->
        <div class="card">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-bold text-base">Projets récents</h3>
            <button class="btn btn-secondary btn-sm" onclick="showPage('projects')">Voir tout <i class="fas fa-arrow-right ml-1"></i></button>
          </div>
          \${recentProjects.map(p => \`
            <div class="table-row py-3 flex items-center gap-4 cursor-pointer" onclick="openProjectDetail('\${p.id}')">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style="background:rgba(74,144,217,0.15)">
                <i class="fas fa-\${p.type==='residential'?'home':p.type==='commercial'?'store':p.type==='industrial'?'industry':p.type==='public'?'landmark':'building'} text-sm" style="color:var(--arch-blue)"></i>
              </div>
              <div class="flex-1 min-w-0">
                <div class="font-semibold text-sm truncate">\${p.name}</div>
                <div class="text-xs truncate" style="color:var(--arch-muted)">\${p.client}</div>
              </div>
              <div>\${badge(p.status)}</div>
              <div class="text-sm font-medium">\${formatCurrency(p.budget)}</div>
            </div>
          \`).join('')}
        </div>

        <!-- Statuts projets + rappels -->
        <div class="flex flex-col gap-4">
          <div class="card">
            <h3 class="font-bold text-base mb-3">Statuts des projets</h3>
            <canvas id="statusChart" height="180"></canvas>
          </div>
          <div class="card">
            <h3 class="font-bold text-base mb-3"><i class="fas fa-bell mr-2" style="color:var(--arch-accent)"></i>Prochains rappels</h3>
            \${upcomingReminders.length === 0 ? '<p class="text-xs" style="color:var(--arch-muted)">Aucun rappel dans les 14 prochains jours</p>' :
              upcomingReminders.map(t => \`
                <div class="flex items-start gap-3 mb-3">
                  <div class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style="background:rgba(201,168,76,0.15)">
                    <i class="fas fa-\${t.milestone?'diamond':'clock'} text-xs" style="color:var(--arch-accent)"></i>
                  </div>
                  <div>
                    <div class="text-xs font-semibold">\${t.title}</div>
                    <div class="text-xs" style="color:var(--arch-muted)">\${t.reminder}</div>
                    <div class="text-xs mt-0.5" style="color:var(--arch-accent)">\${formatDate(t.reminderDate)}</div>
                  </div>
                </div>
              \`).join('')}
          </div>
        </div>
      </div>

      <div class="grid gap-4 mt-6" style="grid-template-columns:repeat(3,1fr)">
        <div class="card">
          <h3 class="font-bold text-base mb-3">Équipe</h3>
          \${state.team.slice(0,4).map(m => \`
            <div class="flex items-center gap-3 mb-3">
              <div class="avatar text-white text-xs" style="background:\${avatarBg(m.avatar||m.firstName)}">\${m.avatar||m.firstName[0]+m.lastName[0]}</div>
              <div class="flex-1 min-w-0">
                <div class="text-sm font-medium truncate">\${m.firstName} \${m.lastName}</div>
                <div class="text-xs" style="color:var(--arch-muted)">\${STATUS_LABELS[m.role]||m.role}</div>
              </div>
              \${badge(m.availability)}
            </div>
          \`).join('')}
          <button class="btn btn-secondary btn-sm w-full mt-1" onclick="showPage('team')">Voir toute l'équipe</button>
        </div>
        <div class="card">
          <h3 class="font-bold text-base mb-3">Appels d'offres</h3>
          <div class="grid grid-cols-2 gap-3 mb-3">
            <div class="card-sm text-center"><div class="text-2xl font-bold" style="color:var(--arch-green)">\${s.tenders.won}</div><div class="text-xs" style="color:var(--arch-muted)">Gagnés</div></div>
            <div class="card-sm text-center"><div class="text-2xl font-bold" style="color:var(--arch-red)">\${s.tenders.lost}</div><div class="text-xs" style="color:var(--arch-muted)">Perdus</div></div>
            <div class="card-sm text-center"><div class="text-2xl font-bold" style="color:var(--arch-accent)">\${s.tenders.pending}</div><div class="text-xs" style="color:var(--arch-muted)">En cours</div></div>
            <div class="card-sm text-center"><div class="text-2xl font-bold">\${s.tenders.total}</div><div class="text-xs" style="color:var(--arch-muted)">Total</div></div>
          </div>
          <button class="btn btn-secondary btn-sm w-full" onclick="showPage('tenders')">Gérer les A/O</button>
        </div>
        <div class="card">
          <h3 class="font-bold text-base mb-3">Contacts</h3>
          <div class="space-y-2">
            \${Object.entries(s.contacts.byType).filter(([k,v])=>v>0).map(([k,v]) => \`
              <div class="flex items-center justify-between">
                <span class="text-sm">\${badge(k)}</span>
                <span class="font-bold text-sm">\${v}</span>
              </div>
            \`).join('')}
          </div>
          <button class="btn btn-secondary btn-sm w-full mt-3" onclick="showPage('contacts')">Voir les contacts</button>
        </div>
      </div>
    \`;
    // Pie chart
    setTimeout(() => {
      const ctx = document.getElementById('statusChart');
      if (!ctx) return;
      if (charts.statusChart) charts.statusChart.destroy();
      const byStatus = s.projects.byStatus;
      const labels = Object.keys(byStatus).filter(k => byStatus[k] > 0).map(k => STATUS_LABELS[k]||k);
      const data = Object.keys(byStatus).filter(k => byStatus[k] > 0).map(k => byStatus[k]);
      const colors = Object.keys(byStatus).filter(k => byStatus[k] > 0).map(k => STATUS_COLORS[k]||'#888');
      const isLight = document.body.classList.contains('light');
      const legendColor = isLight ? '#6b7a96' : '#8892a4';
      const chartBg = isLight ? '#ffffff' : '#2d3347';
      charts.statusChart = new Chart(ctx, {
        type: 'doughnut',
        data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 2, borderColor: chartBg, borderRadius: 4 }] },
        options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { color: legendColor, font: { size: 11 }, padding: 8 } } }, cutout: '65%' }
      });
    }, 100);
  }

  // ============================================================
  // PROJECTS
  // ============================================================
  let projectFilter = '';
  function renderProjects() {
    const filtered = state.projects.filter(p =>
      !projectFilter || p.status === projectFilter ||
      p.name.toLowerCase().includes(projectFilter.toLowerCase()) ||
      p.client.toLowerCase().includes(projectFilter.toLowerCase())
    );
    document.getElementById('page-projects').innerHTML = \`
      <div class="flex items-center gap-3 mb-5">
        <input type="text" class="input-field" style="max-width:280px" placeholder="Rechercher un projet..." oninput="projectFilter=this.value;renderProjects()" value="\${projectFilter}">
        <select class="input-field" style="max-width:180px" onchange="projectFilter=this.value;renderProjects()">
          <option value="">Tous les statuts</option>
          \${['prospect','tender','design','permits','construction','completed','archived'].map(s=>\`<option value="\${s}" \${projectFilter===s?'selected':''}>\${STATUS_LABELS[s]}</option>\`).join('')}
        </select>
        <div style="flex:1"></div>
        <button class="btn btn-primary" onclick="openProjectModal()"><i class="fas fa-plus"></i> Nouveau projet</button>
      </div>
      <div class="grid gap-4" style="grid-template-columns:repeat(auto-fill,minmax(340px,1fr))">
        \${filtered.map(p => \`
          <div class="card cursor-pointer hover:border-opacity-60" style="border-color:var(--arch-border);transition:border 0.2s" onclick="openProjectDetail('\${p.id}')">
            <div class="flex items-start justify-between mb-3">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-lg flex items-center justify-center" style="background:rgba(74,144,217,0.15)">
                  <i class="fas fa-\${p.type==='residential'?'home':p.type==='commercial'?'store':p.type==='industrial'?'industry':p.type==='public'?'landmark':'building'} text-sm" style="color:var(--arch-blue)"></i>
                </div>
                <div>
                  <div class="font-bold text-sm">\${p.name}</div>
                  <div class="text-xs" style="color:var(--arch-muted)">\${p.client}</div>
                </div>
              </div>
              \${badge(p.status)}
            </div>
            <div class="text-xs mb-3 line-clamp-2" style="color:var(--arch-muted)">\${p.description}</div>
            <div class="grid grid-cols-2 gap-2 text-xs mb-3">
              <div><span style="color:var(--arch-muted)">Budget:</span> <span class="font-medium">\${formatCurrency(p.budget)}</span></div>
              <div><span style="color:var(--arch-muted)">Type:</span> <span>\${badge(p.type)}</span></div>
              <div><span style="color:var(--arch-muted)">Début:</span> <span>\${formatDate(p.startDate)}</span></div>
              <div><span style="color:var(--arch-muted)">Fin:</span> <span>\${formatDate(p.endDate)}</span></div>
            </div>
            <div class="flex items-center gap-2">
              <div class="flex -space-x-2">
                \${p.teamIds.slice(0,3).map(tid => {
                  const m = state.team.find(t => t.id === tid);
                  return m ? \`<div class="avatar w-7 h-7 text-xs border-2 text-white" style="background:\${avatarBg(m.avatar||m.firstName)};border-color:var(--arch-card)">\${m.avatar||m.firstName[0]+m.lastName[0]}</div>\` : '';
                }).join('')}
                \${p.teamIds.length > 3 ? \`<div class="avatar w-7 h-7 text-xs border-2" style="background:var(--arch-surface);border-color:var(--arch-card);color:var(--arch-muted)">+\${p.teamIds.length-3}</div>\` : ''}
              </div>
              <div style="flex:1"></div>
              <button class="btn btn-secondary btn-sm" onclick="event.stopPropagation();openProjectModal('\${p.id}')"><i class="fas fa-edit"></i></button>
              <button class="btn btn-danger btn-sm" onclick="event.stopPropagation();deleteProject('\${p.id}')"><i class="fas fa-trash"></i></button>
            </div>
          </div>
        \`).join('')}
        \${filtered.length === 0 ? '<div class="card text-center py-12" style="grid-column:1/-1"><i class="fas fa-building text-4xl mb-3" style="color:var(--arch-border)"></i><p style="color:var(--arch-muted)">Aucun projet trouvé</p></div>' : ''}
      </div>
    \`;
  }

  function openProjectDetail(id) {
    const p = state.projects.find(pr => pr.id === id);
    if (!p) return;
    const members = state.team.filter(m => p.teamIds.includes(m.id));
    const pts = state.tasks.filter(t => t.projectId === id);
    openModal(\`
      <div class="modal-overlay">
        <div class="modal modal-lg">
          <div class="modal-header">
            <div>
              <h2 class="font-bold text-xl">\${p.name}</h2>
              <div class="flex items-center gap-2 mt-1">\${badge(p.type)} \${badge(p.status)}</div>
            </div>
            <button onclick="closeModal()" class="btn btn-secondary btn-sm"><i class="fas fa-times"></i></button>
          </div>
          <div class="modal-body">
            <div class="grid gap-4" style="grid-template-columns:1fr 1fr">
              <div><div class="label">Client</div><div class="font-medium">\${p.client}</div></div>
              <div><div class="label">Budget</div><div class="font-bold text-lg" style="color:var(--arch-accent)">\${formatCurrency(p.budget)}</div></div>
              <div><div class="label">Adresse</div><div class="text-sm">\${p.address}</div></div>
              <div><div class="label">Période</div><div class="text-sm">\${formatDate(p.startDate)} → \${formatDate(p.endDate)}</div></div>
            </div>
            <hr class="divider">
            <div><div class="label">Description</div><div class="text-sm">\${p.description}</div></div>
            <hr class="divider">
            <div><div class="label mb-2">Équipe (\${members.length} membres)</div>
              <div class="flex flex-wrap gap-2">
                \${members.map(m => \`<div class="flex items-center gap-2 card-sm py-2"><div class="avatar w-8 h-8 text-xs text-white" style="background:\${avatarBg(m.avatar)}">\${m.avatar}</div><div><div class="text-xs font-medium">\${m.firstName} \${m.lastName}</div><div class="text-xs" style="color:var(--arch-muted)">\${STATUS_LABELS[m.role]}</div></div></div>\`).join('')}
              </div>
            </div>
            \${pts.length > 0 ? \`<hr class="divider"><div><div class="label mb-2">Tâches (\${pts.length})</div>
              \${pts.slice(0,4).map(t => \`<div class="flex items-center gap-3 mb-2"><span class="text-xs w-4">\${t.milestone?'💎':''}</span><div style="flex:1"><div class="text-xs font-medium">\${t.title}</div><div class="progress-bar mt-1" style="height:3px"><div class="progress-fill" style="width:\${t.progress}%;background:\${STATUS_COLORS[t.status]||'#888'}"></div></div></div>\${badge(t.status)}</div>\`).join('')}
            </div>\` : ''}
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="closeModal()">Fermer</button>
            <button class="btn btn-primary" onclick="closeModal();openProjectModal('\${p.id}')"><i class="fas fa-edit"></i> Modifier</button>
          </div>
        </div>
      </div>
    \`);
  }

  function openProjectModal(id = null) {
    const p = id ? state.projects.find(pr => pr.id === id) : null;
    const members = state.team;
    openModal(\`
      <div class="modal-overlay">
        <div class="modal">
          <div class="modal-header"><h2 class="font-bold text-lg">\${p ? 'Modifier le projet' : 'Nouveau projet'}</h2>
            <button onclick="closeModal()" class="btn btn-secondary btn-sm"><i class="fas fa-times"></i></button></div>
          <div class="modal-body">
            <form id="project-form">
              <div class="grid gap-4" style="grid-template-columns:1fr 1fr">
                <div style="grid-column:1/-1"><div class="label">Nom du projet *</div><input class="input-field" name="name" required value="\${p?.name||''}"></div>
                <div><div class="label">Client *</div><input class="input-field" name="client" required value="\${p?.client||''}"></div>
                <div><div class="label">Budget (€)</div><input class="input-field" type="number" name="budget" value="\${p?.budget||''}"></div>
                <div><div class="label">Type</div><select class="input-field" name="type">
                  \${['residential','commercial','industrial','public','renovation','other'].map(t=>\`<option value="\${t}" \${(p?.type||'residential')===t?'selected':''}>\${STATUS_LABELS[t]||t}</option>\`).join('')}
                </select></div>
                <div><div class="label">Statut</div><select class="input-field" name="status">
                  \${['prospect','tender','design','permits','construction','completed','archived'].map(s=>\`<option value="\${s}" \${(p?.status||'prospect')===s?'selected':''}>\${STATUS_LABELS[s]}</option>\`).join('')}
                </select></div>
                <div><div class="label">Date de début</div><input class="input-field" type="date" name="startDate" value="\${formatDateInput(p?.startDate)}"></div>
                <div><div class="label">Date de fin</div><input class="input-field" type="date" name="endDate" value="\${formatDateInput(p?.endDate)}"></div>
                <div style="grid-column:1/-1"><div class="label">Adresse</div><input class="input-field" name="address" value="\${p?.address||''}"></div>
                <div style="grid-column:1/-1"><div class="label">Description</div><textarea class="input-field" name="description">\${p?.description||''}</textarea></div>
                <div style="grid-column:1/-1"><div class="label">Membres de l'équipe</div>
                  <div class="flex flex-wrap gap-2">
                    \${members.map(m => \`<label class="flex items-center gap-2 cursor-pointer p-2 rounded" style="background:var(--arch-surface)">
                      <input type="checkbox" name="teamIds" value="\${m.id}" \${(p?.teamIds||[]).includes(m.id)?'checked':''}>
                      <div class="avatar w-6 h-6 text-xs text-white" style="background:\${avatarBg(m.avatar)}">\${m.avatar}</div>
                      <span class="text-xs">\${m.firstName} \${m.lastName}</span>
                    </label>\`).join('')}
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="closeModal()">Annuler</button>
            <button class="btn btn-primary" onclick="saveProject('\${id||''}')"><i class="fas fa-save"></i> Enregistrer</button>
          </div>
        </div>
      </div>
    \`);
  }

  async function saveProject(id) {
    const form = document.getElementById('project-form');
    const data = Object.fromEntries(new FormData(form));
    const teamIds = [...form.querySelectorAll('[name=teamIds]:checked')].map(c => c.value);
    const payload = { ...data, budget: parseFloat(data.budget)||0, teamIds, contactIds: [] };
    try {
      if (id) { const r = await ax.put('/projects/'+id, payload); state.projects = state.projects.map(p => p.id === id ? r.data.data : p); }
      else { const r = await ax.post('/projects', payload); state.projects.push(r.data.data); }
      await reloadStats(); closeModal(); renderProjects(); showToast(id ? 'Projet modifié' : 'Projet créé avec succès');
    } catch(e) { showToast('Erreur lors de la sauvegarde', 'error'); }
  }

  async function deleteProject(id) {
    if (!confirm("Supprimer ce projet ?")) return;
    await ax.delete('/projects/'+id);
    state.projects = state.projects.filter(p => p.id !== id);
    await reloadStats(); renderProjects(); showToast('Projet supprimé', 'warning');
  }

  // ============================================================
  // TENDERS  (avec onglets Mes A/O + Flux RSS)
  // ============================================================
  let tenderTab = 'myao'; // 'myao' | 'rss'

  function renderTenders() {
    const container = document.getElementById('page-tenders');
    if (tenderTab === 'rss') {
      renderTendersRss(container);
    } else {
      renderTendersMyAO(container);
    }
  }

  function tenderTabHeader(active) {
    return \`
      <div class="flex items-center gap-1 mb-5 p-1 rounded-xl" style="background:var(--arch-surface);display:inline-flex">
        <button class="tab-btn \${active==='myao'?'active':''}" onclick="tenderTab='myao';renderTenders()">
          <i class="fas fa-file-contract mr-2"></i>Mes appels d'offres
        </button>
        <button class="tab-btn \${active==='rss'?'active':''}" onclick="tenderTab='rss';renderTenders()">
          <i class="fas fa-rss mr-2" style="color:var(--arch-accent)"></i>Flux d'annonces RSS
          <span class="ml-2 px-2 py-0.5 rounded-full text-xs font-bold" style="background:rgba(201,168,76,0.2);color:var(--arch-accent)">\${state.rssSources.filter(s=>s.active).length} actif(s)</span>
        </button>
      </div>
    \`;
  }

  function renderTendersMyAO(container) {
    const cols = {
      draft: state.tenders.filter(t=>t.status==='draft'),
      submitted: state.tenders.filter(t=>t.status==='submitted'),
      pending: state.tenders.filter(t=>t.status==='pending'),
      won: state.tenders.filter(t=>t.status==='won'),
      lost: state.tenders.filter(t=>t.status==='lost')
    };
    container.innerHTML = tenderTabHeader('myao') + \`
      <div class="flex justify-between items-center mb-5">
        <div class="flex gap-3">
          <div class="card-sm text-center px-4"><div class="text-xl font-bold" style="color:var(--arch-green)">\${cols.won.length}</div><div class="text-xs" style="color:var(--arch-muted)">Gagnés</div></div>
          <div class="card-sm text-center px-4"><div class="text-xl font-bold" style="color:var(--arch-red)">\${cols.lost.length}</div><div class="text-xs" style="color:var(--arch-muted)">Perdus</div></div>
          <div class="card-sm text-center px-4"><div class="text-xl font-bold" style="color:var(--arch-accent)">\${cols.draft.length+cols.submitted.length+cols.pending.length}</div><div class="text-xs" style="color:var(--arch-muted)">En cours</div></div>
        </div>
        <button class="btn btn-primary" onclick="openTenderModal()"><i class="fas fa-plus"></i> Nouvel appel d'offres</button>
      </div>
      <div class="grid gap-4" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">
        \${state.tenders.map(t => \`
          <div class="card">
            <div class="flex items-start justify-between mb-3">
              <div>
                <div class="font-bold text-sm">\${t.projectName}</div>
                <div class="text-xs" style="color:var(--arch-muted)">\${t.client}</div>
              </div>
              \${badge(t.status)}
            </div>
            <div class="grid grid-cols-2 gap-2 text-xs mb-3">
              <div><span style="color:var(--arch-muted)">Honoraires:</span><div class="font-bold text-sm" style="color:var(--arch-accent)">\${formatCurrency(t.estimatedFee)}</div></div>
              <div><span style="color:var(--arch-muted)">Limite:</span><div class="font-medium">\${formatDate(t.deadline)}</div></div>
              <div><span style="color:var(--arch-muted)">Concurrents:</span><div>\${t.competitorCount > 0 ? t.competitorCount + ' agences' : 'N/A'}</div></div>
              <div><span style="color:var(--arch-muted)">Soumis le:</span><div>\${t.submissionDate ? formatDate(t.submissionDate) : '—'}</div></div>
            </div>
            \${t.notes ? \`<div class="text-xs mb-3 p-2 rounded" style="background:var(--arch-surface);color:var(--arch-muted)"><i class="fas fa-sticky-note mr-1"></i>\${t.notes.substring(0,100)}\${t.notes.length>100?'...':''}</div>\` : ''}
            \${t.documents.length > 0 ? \`<div class="flex flex-wrap gap-1 mb-3">\${t.documents.map(d=>\`<span class="tag"><i class="fas fa-file-alt mr-1"></i>\${d}</span>\`).join('')}</div>\` : ''}
            <div class="flex gap-2">
              <button class="btn btn-secondary btn-sm flex-1" onclick="openTenderModal('\${t.id}')"><i class="fas fa-edit"></i> Modifier</button>
              <div class="relative inline-block">
                <select class="btn btn-secondary btn-sm" style="cursor:pointer" onchange="updateTenderStatus('\${t.id}',this.value)">
                  \${['draft','submitted','pending','won','lost'].map(s=>\`<option value="\${s}" \${t.status===s?'selected':''}>\${STATUS_LABELS[s]}</option>\`).join('')}
                </select>
              </div>
              <button class="btn btn-danger btn-sm" onclick="deleteTender('\${t.id}')"><i class="fas fa-trash"></i></button>
            </div>
          </div>
        \`).join('')}
      </div>
    \`;
  }

  // ============================================================
  // RSS FEED — Appels d'offres en ligne
  // ============================================================
  let rssFeedData = { items: [], loading: false, lastFetch: null, errors: [], sources: [] };
  let rssFilterSource = '';
  let rssSearchTerm = '';
  let rssAutoRefresh = false;
  let rssRefreshTimer = null;

  const CAT_RSS_COLORS = {
    boamp: '#3b82f6', ted: '#8b5cf6', 'marches-publics': '#2ec27e',
    region: '#f97316', collectivite: '#c9a84c', autre: '#8892a4'
  };
  const CAT_RSS_LABELS = {
    boamp: 'BOAMP', ted: 'TED / UE', 'marches-publics': 'Marchés pub.',
    region: 'Région', collectivite: 'Collectivité', autre: 'Autre'
  };

  function renderTendersRss(container) {
    const activeSources = state.rssSources.filter(s => s.active);
    const items = rssFeedData.items;

    // Apply filters
    let displayed = items;
    if (rssFilterSource) displayed = displayed.filter(i => i.sourceId === rssFilterSource);
    if (rssSearchTerm) {
      const q = rssSearchTerm.toLowerCase();
      displayed = displayed.filter(i =>
        i.title.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.location.toLowerCase().includes(q)
      );
    }

    const lastFetchStr = rssFeedData.lastFetch
      ? 'Mis à jour ' + new Date(rssFeedData.lastFetch).toLocaleString('fr-FR')
      : 'Non chargé';

    container.innerHTML = tenderTabHeader('rss') + \`
      <!-- Toolbar -->
      <div class="flex flex-wrap items-center gap-3 mb-4">
        <div class="flex items-center gap-2 p-1 rounded-lg" style="background:var(--arch-surface)">
          <button class="btn btn-sm \${rssFeedData.loading ? 'btn-secondary opacity-50' : 'btn-primary'}" onclick="loadRssFeed()" \${rssFeedData.loading?'disabled':''}>
            <i class="fas fa-sync-alt \${rssFeedData.loading ? 'fa-spin' : ''}"></i>
            \${rssFeedData.loading ? 'Chargement...' : 'Actualiser'}
          </button>
          <label class="flex items-center gap-2 px-3 text-xs cursor-pointer" style="color:var(--arch-muted)">
            <input type="checkbox" \${rssAutoRefresh?'checked':''} onchange="toggleAutoRefresh(this.checked)">
            Auto (5 min)
          </label>
        </div>
        <select class="input-field" style="max-width:220px;flex:1" onchange="rssFilterSource=this.value;renderTenders()">
          <option value="">Toutes les sources (\${activeSources.length})</option>
          \${activeSources.map(s => \`<option value="\${s.id}" \${rssFilterSource===s.id?'selected':''}>\${s.name}</option>\`).join('')}
        </select>
        <input type="text" class="input-field" style="max-width:240px;flex:1" placeholder="Filtrer les annonces..."
          value="\${rssSearchTerm}" oninput="rssSearchTerm=this.value;renderTenders()">
        <div style="flex:1"></div>
        <span class="text-xs" style="color:var(--arch-muted)">\${lastFetchStr}</span>
        <button class="btn btn-secondary btn-sm" onclick="showPage('settings')">
          <i class="fas fa-cog mr-1"></i> Sources
        </button>
      </div>

      <!-- Erreurs éventuelles -->
      \${rssFeedData.errors.length > 0 ? \`
        <div class="mb-4 p-3 rounded-lg" style="background:rgba(224,82,82,0.1);border:1px solid rgba(224,82,82,0.3)">
          <div class="flex items-center gap-2 mb-2">
            <i class="fas fa-exclamation-triangle text-xs" style="color:var(--arch-red)"></i>
            <span class="text-xs font-bold" style="color:var(--arch-red)">\${rssFeedData.errors.length} source(s) en erreur</span>
          </div>
          \${rssFeedData.errors.map(e => \`
            <div class="text-xs" style="color:var(--arch-muted)">
              <span class="font-medium" style="color:var(--arch-red)">\${e.source}</span> — \${e.error}
            </div>
          \`).join('')}
        </div>
      \` : ''}

      <!-- Pas de sources actives -->
      \${activeSources.length === 0 ? \`
        <div class="card text-center py-16">
          <i class="fas fa-rss text-5xl mb-4" style="color:var(--arch-border)"></i>
          <h3 class="font-bold text-base mb-2">Aucune source RSS active</h3>
          <p class="text-sm mb-4" style="color:var(--arch-muted)">Configurez vos sources d'annonces dans les paramètres pour recevoir les flux en temps réel.</p>
          <button class="btn btn-primary" onclick="showPage('settings')"><i class="fas fa-cog mr-2"></i>Configurer les sources</button>
        </div>
      \` : rssFeedData.loading ? \`
        <!-- Skeletons -->
        <div class="grid gap-3">
          \${[1,2,3,4,5].map(() => \`
            <div class="rss-card" style="padding:16px">
              <div class="flex gap-3 items-start">
                <div class="feed-skeleton w-16 h-5 rounded flex-shrink-0"></div>
                <div style="flex:1">
                  <div class="feed-skeleton h-4 rounded mb-2" style="width:70%"></div>
                  <div class="feed-skeleton h-3 rounded mb-1" style="width:100%"></div>
                  <div class="feed-skeleton h-3 rounded" style="width:50%"></div>
                </div>
              </div>
            </div>
          \`).join('')}
        </div>
      \` : items.length === 0 ? \`
        <div class="card text-center py-16">
          <i class="fas fa-inbox text-5xl mb-4" style="color:var(--arch-border)"></i>
          <h3 class="font-bold text-base mb-2">Aucune annonce chargée</h3>
          <p class="text-sm mb-4" style="color:var(--arch-muted)">Cliquez sur "Actualiser" pour récupérer les dernières annonces.</p>
          <button class="btn btn-primary" onclick="loadRssFeed()"><i class="fas fa-sync-alt mr-2"></i>Charger les annonces</button>
        </div>
      \` : \`
        <!-- Stats bar -->
        <div class="flex items-center gap-4 mb-4 text-xs" style="color:var(--arch-muted)">
          <span><i class="fas fa-list mr-1"></i><strong style="color:var(--arch-text)">\${displayed.length}</strong> annonce(s)\${rssFilterSource||rssSearchTerm?' filtrées':''}</span>
          \${rssFeedData.sources.map(s => \`
            <span class="flex items-center gap-1">
              <span class="source-dot" style="background:\${CAT_RSS_COLORS[state.rssSources.find(r=>r.id===s.id)?.category||'autre']||'#888'}"></span>
              \${s.name}
            </span>
          \`).join('')}
        </div>

        <!-- Feed list -->
        <div class="grid gap-3">
          \${displayed.length === 0 ? \`
            <div class="card text-center py-8">
              <i class="fas fa-search text-3xl mb-2" style="color:var(--arch-border)"></i>
              <p style="color:var(--arch-muted)">Aucun résultat pour votre recherche</p>
            </div>
          \` : displayed.map((item, idx) => {
            const src = state.rssSources.find(s => s.id === item.sourceId);
            const catColor = CAT_RSS_COLORS[src?.category||'autre'] || '#888';
            const catLabel = CAT_RSS_LABELS[src?.category||'autre'] || 'Autre';
            const isNew = item.pubDate && (Date.now() - new Date(item.pubDate).getTime()) < 86400000 * 3;
            const pubAgo = item.pubDate ? formatPubAgo(item.pubDate) : '';
            return \`
              <div class="rss-card \${isNew ? 'new-item' : ''}" id="rss-item-\${idx}">
                <div class="flex items-start gap-3">
                  <!-- Source badge -->
                  <div class="flex-shrink-0 mt-0.5">
                    <span class="cat-badge" style="background:\${catColor}22;color:\${catColor};border:1px solid \${catColor}44">\${catLabel}</span>
                  </div>
                  <!-- Content -->
                  <div style="flex:1;min-width:0">
                    <div class="flex items-start justify-between gap-2 mb-1">
                      <a href="\${item.link}" target="_blank" rel="noopener" class="font-semibold text-sm hover:underline" style="color:var(--arch-text);line-height:1.4">
                        \${isNew ? '<span class="inline-block px-1.5 py-0.5 rounded text-xs font-bold mr-1" style="background:rgba(201,168,76,0.2);color:var(--arch-accent)">NOUVEAU</span>' : ''}
                        \${item.title}
                      </a>
                      <div class="flex gap-2 flex-shrink-0">
                        \${item.link ? \`<a href="\${item.link}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" title="Voir l'annonce"><i class="fas fa-external-link-alt"></i></a>\` : ''}
                        <button class="btn btn-primary btn-sm" onclick="createTenderFromRss(\${idx})" title="Créer un A/O depuis cette annonce"><i class="fas fa-plus"></i></button>
                      </div>
                    </div>
                    <p class="text-xs mb-2 leading-relaxed" style="color:var(--arch-muted)">\${item.description.substring(0, 200)}\${item.description.length > 200 ? '...' : ''}</p>
                    <div class="flex flex-wrap items-center gap-3 text-xs" style="color:var(--arch-muted)">
                      \${pubAgo ? \`<span><i class="fas fa-clock mr-1"></i>\${pubAgo}</span>\` : ''}
                      \${item.location ? \`<span><i class="fas fa-map-marker-alt mr-1"></i>\${item.location}</span>\` : ''}
                      \${item.budget ? \`<span><i class="fas fa-euro-sign mr-1" style="color:var(--arch-accent)"></i><strong style="color:var(--arch-accent)">\${item.budget}</strong></span>\` : ''}
                      \${item.deadline ? \`<span><i class="fas fa-hourglass-half mr-1" style="color:var(--arch-red)"></i>Limite: \${formatDate(item.deadline)}</span>\` : ''}
                      \${item.reference ? \`<span style="font-family:monospace;opacity:0.7">Réf: \${item.reference}</span>\` : ''}
                      <span class="ml-auto" style="opacity:0.6">\${item.sourceName}</span>
                    </div>
                  </div>
                </div>
              </div>
            \`;
          }).join('')}
        </div>
      \`}
    \`;

    // Store items in closure for createTenderFromRss
    window._rssDisplayedItems = displayed;
  }

  function formatPubAgo(dateStr) {
    try {
      const d = new Date(dateStr);
      const diffMs = Date.now() - d.getTime();
      const diffH = Math.floor(diffMs / 3600000);
      if (diffH < 1) return "Il y a moins d'1h";
      if (diffH < 24) return \`Il y a \${diffH}h\`;
      const diffD = Math.floor(diffH / 24);
      if (diffD === 1) return 'Hier';
      if (diffD < 7) return \`Il y a \${diffD} jours\`;
      return formatDate(dateStr);
    } catch { return ''; }
  }

  async function loadRssFeed() {
    if (rssFeedData.loading) return;
    rssFeedData.loading = true;
    renderTenders();

    try {
      const r = await ax.get('/rss/feed', { timeout: 30000 });
      rssFeedData.items = r.data.data || [];
      rssFeedData.errors = r.data.errors || [];
      rssFeedData.sources = r.data.sources || [];
      rssFeedData.lastFetch = r.data.fetchedAt;
      // Refresh sources lastFetched
      if (r.data.sources) {
        r.data.sources.forEach(s => {
          const idx = state.rssSources.findIndex(rs => rs.id === s.id);
          if (idx !== -1) state.rssSources[idx].lastFetched = s.lastFetched;
        });
      }
      showToast(\`\${rssFeedData.items.length} annonce(s) récupérée(s)\`);
    } catch(e) {
      rssFeedData.errors = [{ source: 'Global', error: e.message }];
      showToast('Erreur lors du chargement du flux RSS', 'error');
    } finally {
      rssFeedData.loading = false;
      renderTenders();
    }
  }

  function toggleAutoRefresh(enabled) {
    rssAutoRefresh = enabled;
    if (rssRefreshTimer) clearInterval(rssRefreshTimer);
    if (enabled) {
      rssRefreshTimer = setInterval(() => {
        if (currentPage === 'tenders' && tenderTab === 'rss') loadRssFeed();
      }, 5 * 60 * 1000);
      showToast('Actualisation automatique activée (5 min)');
    }
    renderTenders();
  }

  function createTenderFromRss(idx) {
    const item = (window._rssDisplayedItems || [])[idx];
    if (!item) return;
    // Pre-fill tender modal with RSS data
    const prefill = {
      projectName: item.title.substring(0, 80),
      client: item.sourceName,
      notes: [
        item.description.substring(0, 300),
        item.reference ? 'Référence: ' + item.reference : '',
        item.location ? 'Localisation: ' + item.location : '',
        item.link ? 'Source: ' + item.link : ''
      ].filter(Boolean).join('\\n'),
      deadline: item.deadline || '',
      status: 'draft'
    };
    openTenderModal(null, prefill);
    showToast("Formulaire pré-rempli depuis l'annonce RSS");
  }

  function openTenderModal(id = null, prefill = null) {
    const t = id ? state.tenders.find(te => te.id === id) : null;
    const pf = prefill || {};
    openModal(\`
      <div class="modal-overlay">
        <div class="modal">
          <div class="modal-header"><h2 class="font-bold text-lg">\${t ? "Modifier l'appel d'offres" : "Nouvel appel d'offres"}</h2>
            <button onclick="closeModal()" class="btn btn-secondary btn-sm"><i class="fas fa-times"></i></button></div>
          <div class="modal-body">
            <form id="tender-form">
              <div class="grid gap-4" style="grid-template-columns:1fr 1fr">
                <div style="grid-column:1/-1"><div class="label">Nom du projet *</div><input class="input-field" name="projectName" required value="\${t?.projectName||pf.projectName||''}"></div>
                <div style="grid-column:1/-1"><div class="label">Client *</div><input class="input-field" name="client" required value="\${t?.client||pf.client||''}"></div>
                <div><div class="label">Honoraires estimés (€)</div><input class="input-field" type="number" name="estimatedFee" value="\${t?.estimatedFee||''}"></div>
                <div><div class="label">Nombre de concurrents</div><input class="input-field" type="number" name="competitorCount" value="\${t?.competitorCount||0}"></div>
                <div><div class="label">Date limite</div><input class="input-field" type="date" name="deadline" value="\${formatDateInput(t?.deadline||pf.deadline)}"></div>
                <div><div class="label">Date de soumission</div><input class="input-field" type="date" name="submissionDate" value="\${formatDateInput(t?.submissionDate)}"></div>
                <div><div class="label">Statut</div><select class="input-field" name="status">
                  \${['draft','submitted','pending','won','lost'].map(s=>\`<option value="\${s}" \${(t?.status||pf.status||'draft')===s?'selected':''}>\${STATUS_LABELS[s]}</option>\`).join('')}
                </select></div>
                <div><div class="label">Projet lié</div><select class="input-field" name="projectId">
                  <option value="">Aucun</option>
                  \${state.projects.map(p=>\`<option value="\${p.id}" \${t?.projectId===p.id?'selected':''}>\${p.name}</option>\`).join('')}
                </select></div>
                <div style="grid-column:1/-1"><div class="label">Notes</div><textarea class="input-field" name="notes">\${t?.notes||pf.notes||''}</textarea></div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="closeModal()">Annuler</button>
            <button class="btn btn-primary" onclick="saveTender('\${id||''}')"><i class="fas fa-save"></i> Enregistrer</button>
          </div>
        </div>
      </div>
    \`);
  }

  async function saveTender(id) {
    const form = document.getElementById('tender-form');
    const data = Object.fromEntries(new FormData(form));
    const payload = { ...data, estimatedFee: parseFloat(data.estimatedFee)||0, competitorCount: parseInt(data.competitorCount)||0, documents: [] };
    try {
      if (id) { const r = await ax.put('/tenders/'+id, payload); state.tenders = state.tenders.map(t => t.id === id ? r.data.data : t); }
      else { const r = await ax.post('/tenders', payload); state.tenders.push(r.data.data); }
      await reloadStats(); closeModal(); renderTenders(); showToast(id ? 'A/O modifié' : 'A/O créé');
    } catch(e) { showToast('Erreur', 'error'); }
  }

  async function updateTenderStatus(id, status) {
    await ax.put('/tenders/'+id, { status });
    state.tenders = state.tenders.map(t => t.id === id ? {...t, status} : t);
    await reloadStats(); renderTenders();
  }

  async function deleteTender(id) {
    if (!confirm("Supprimer cet appel d'offres ?")) return;
    await ax.delete('/tenders/'+id);
    state.tenders = state.tenders.filter(t => t.id !== id);
    await reloadStats(); renderTenders(); showToast('A/O supprimé', 'warning');
  }

  // ============================================================
  // BUILDING SPECS
  // ============================================================
  let currentSpec = null;
  function renderSpecs() {
    document.getElementById('page-specs').innerHTML = \`
      <div class="flex justify-between items-center mb-5">
        <div class="text-sm" style="color:var(--arch-muted)">\${state.specs.length} document(s) de spécifications</div>
        <button class="btn btn-primary" onclick="openSpecModal()"><i class="fas fa-plus"></i> Nouvelle spécification</button>
      </div>
      <div class="grid gap-4" style="grid-template-columns:repeat(auto-fill,minmax(340px,1fr))">
        \${state.specs.map(s => \`
          <div class="card">
            <div class="flex items-start justify-between mb-3">
              <div>
                <div class="font-bold text-sm">\${s.title}</div>
                <div class="text-xs" style="color:var(--arch-muted)">\${s.projectName}</div>
              </div>
              <div class="flex flex-col items-end gap-1">
                \${badge(s.status)}
                <span class="text-xs" style="color:var(--arch-muted)">v\${s.version}</span>
              </div>
            </div>
            <div class="flex flex-wrap gap-1 mb-3">
              \${s.sections.map(sec => \`<span class="tag">\${STATUS_LABELS[sec.category]||sec.category}</span>\`).join('')}
            </div>
            <div class="text-xs mb-3" style="color:var(--arch-muted)">
              <i class="fas fa-user mr-1"></i>\${s.createdBy} — \${s.sections.length} section(s)
            </div>
            <div class="flex gap-2">
              <button class="btn btn-secondary btn-sm flex-1" onclick="openSpecEditor('\${s.id}')"><i class="fas fa-edit"></i> Éditer</button>
              <button class="btn btn-danger btn-sm" onclick="deleteSpec('\${s.id}')"><i class="fas fa-trash"></i></button>
            </div>
          </div>
        \`).join('')}
      </div>
    \`;
  }

  function openSpecModal(id = null) {
    const s = id ? state.specs.find(sp => sp.id === id) : null;
    openModal(\`
      <div class="modal-overlay">
        <div class="modal">
          <div class="modal-header"><h2 class="font-bold text-lg">\${s ? 'Modifier' : 'Nouvelle spécification'}</h2>
            <button onclick="closeModal()" class="btn btn-secondary btn-sm"><i class="fas fa-times"></i></button></div>
          <div class="modal-body">
            <form id="spec-form">
              <div class="grid gap-4">
                <div><div class="label">Titre *</div><input class="input-field" name="title" required value="\${s?.title||''}"></div>
                <div><div class="label">Projet lié</div><select class="input-field" name="projectId" onchange="document.getElementById('spec-project-name').value=this.options[this.selectedIndex].text">
                  <option value="">Aucun</option>
                  \${state.projects.map(p=>\`<option value="\${p.id}" \${s?.projectId===p.id?'selected':''}>\${p.name}</option>\`).join('')}
                </select><input type="hidden" id="spec-project-name" value="\${s?.projectName||''}"></div>
                <div class="grid gap-4" style="grid-template-columns:1fr 1fr">
                  <div><div class="label">Version</div><input class="input-field" name="version" value="\${s?.version||'1.0'}"></div>
                  <div><div class="label">Statut</div><select class="input-field" name="status">
                    \${['draft','review','approved','issued'].map(st=>\`<option value="\${st}" \${(s?.status||'draft')===st?'selected':''}>\${STATUS_LABELS[st]||st}</option>\`).join('')}
                  </select></div>
                  <div><div class="label">Créé par</div><input class="input-field" name="createdBy" value="\${s?.createdBy||''}"></div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="closeModal()">Annuler</button>
            <button class="btn btn-primary" onclick="saveSpec('\${id||''}')"><i class="fas fa-save"></i> Enregistrer</button>
          </div>
        </div>
      </div>
    \`);
  }

  async function saveSpec(id) {
    const form = document.getElementById('spec-form');
    const data = Object.fromEntries(new FormData(form));
    const pSelect = form.querySelector('[name=projectId]');
    const projectName = pSelect.options[pSelect.selectedIndex]?.text || '';
    const payload = { ...data, projectName: projectName === 'Aucun' ? '' : projectName, sections: id ? state.specs.find(s=>s.id===id)?.sections||[] : [] };
    try {
      if (id) { const r = await ax.put('/specs/'+id, payload); state.specs = state.specs.map(s => s.id === id ? r.data.data : s); }
      else { const r = await ax.post('/specs', payload); state.specs.push(r.data.data); }
      closeModal(); renderSpecs(); showToast(id ? 'Spec modifiée' : 'Spec créée');
    } catch(e) { showToast('Erreur', 'error'); }
  }

  async function deleteSpec(id) {
    if (!confirm("Supprimer cette spécification ?")) return;
    await ax.delete('/specs/'+id);
    state.specs = state.specs.filter(s => s.id !== id);
    renderSpecs(); showToast('Spec supprimée', 'warning');
  }

  function openSpecEditor(id) {
    currentSpec = state.specs.find(s => s.id === id);
    if (!currentSpec) return;
    openModal(\`
      <div class="modal-overlay">
        <div class="modal modal-lg">
          <div class="modal-header">
            <div><h2 class="font-bold text-lg">\${currentSpec.title}</h2>
              <div class="flex items-center gap-2 mt-1">\${badge(currentSpec.status)} <span class="text-xs" style="color:var(--arch-muted)">v\${currentSpec.version} — \${currentSpec.projectName}</span></div>
            </div>
            <button onclick="closeModal()" class="btn btn-secondary btn-sm"><i class="fas fa-times"></i></button>
          </div>
          <div class="modal-body">
            <div class="flex justify-between items-center mb-4">
              <h3 class="font-semibold">Sections (\${currentSpec.sections.length})</h3>
              <button class="btn btn-primary btn-sm" onclick="openSectionModal()"><i class="fas fa-plus"></i> Ajouter une section</button>
            </div>
            <div id="spec-sections-list">
              \${renderSpecSections(currentSpec)}
            </div>
          </div>
        </div>
      </div>
    \`);
  }

  function renderSpecSections(spec) {
    if (spec.sections.length === 0) return '<p class="text-sm text-center py-8" style="color:var(--arch-muted)">Aucune section. Ajoutez votre première section.</p>';
    return spec.sections.sort((a,b)=>a.order-b.order).map(sec => \`
      <div class="spec-section">
        <div class="flex items-center justify-between mb-2">
          <div class="flex items-center gap-2">
            <span class="tag">\${STATUS_LABELS[sec.category]||sec.category}</span>
            <span class="font-semibold text-sm">\${sec.title}</span>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-secondary btn-sm" onclick="openSectionModal('\${sec.id}')"><i class="fas fa-edit"></i></button>
            <button class="btn btn-danger btn-sm" onclick="deleteSection('\${sec.id}')"><i class="fas fa-trash"></i></button>
          </div>
        </div>
        <p class="text-xs leading-relaxed" style="color:var(--arch-muted)">\${sec.content.substring(0, 200)}\${sec.content.length>200?'...':''}</p>
      </div>
    \`).join('');
  }

  function openSectionModal(sectionId = null) {
    const sec = sectionId ? currentSpec.sections.find(s => s.id === sectionId) : null;
    const cats = ['general','structural','architectural','mechanical','electrical','plumbing','finishes','exterior','site'];
    openModal(\`
      <div class="modal-overlay">
        <div class="modal">
          <div class="modal-header"><h2 class="font-bold text-lg">\${sec ? 'Modifier la section' : 'Nouvelle section'}</h2>
            <button onclick="reopenSpecEditor()" class="btn btn-secondary btn-sm"><i class="fas fa-arrow-left"></i></button></div>
          <div class="modal-body">
            <form id="section-form">
              <div class="grid gap-4">
                <div><div class="label">Titre *</div><input class="input-field" name="title" required value="\${sec?.title||''}"></div>
                <div class="grid gap-4" style="grid-template-columns:1fr 1fr">
                  <div><div class="label">Catégorie</div><select class="input-field" name="category">
                    \${cats.map(c=>\`<option value="\${c}" \${(sec?.category||'general')===c?'selected':''}>\${STATUS_LABELS[c]||c}</option>\`).join('')}
                  </select></div>
                  <div><div class="label">Ordre</div><input class="input-field" type="number" name="order" value="\${sec?.order||currentSpec.sections.length+1}"></div>
                </div>
                <div><div class="label">Contenu</div><textarea class="input-field" name="content" style="min-height:150px">\${sec?.content||''}</textarea></div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="reopenSpecEditor()">Annuler</button>
            <button class="btn btn-primary" onclick="saveSection('\${sectionId||''}')"><i class="fas fa-save"></i> Enregistrer</button>
          </div>
        </div>
      </div>
    \`);
  }

  function reopenSpecEditor() { openSpecEditor(currentSpec.id); }

  async function saveSection(sectionId) {
    const form = document.getElementById('section-form');
    const data = Object.fromEntries(new FormData(form));
    const payload = { ...data, order: parseInt(data.order)||1 };
    try {
      if (sectionId) {
        const r = await ax.put(\`/specs/\${currentSpec.id}/sections/\${sectionId}\`, payload);
        currentSpec.sections = currentSpec.sections.map(s => s.id === sectionId ? r.data.data : s);
        state.specs = state.specs.map(s => s.id === currentSpec.id ? currentSpec : s);
      } else {
        const r = await ax.post(\`/specs/\${currentSpec.id}/sections\`, payload);
        currentSpec.sections.push(r.data.data);
        state.specs = state.specs.map(s => s.id === currentSpec.id ? currentSpec : s);
      }
      reopenSpecEditor(); showToast('Section sauvegardée');
    } catch(e) { showToast('Erreur', 'error'); }
  }

  async function deleteSection(sectionId) {
    if (!confirm("Supprimer cette section ?")) return;
    await ax.delete(\`/specs/\${currentSpec.id}/sections/\${sectionId}\`);
    currentSpec.sections = currentSpec.sections.filter(s => s.id !== sectionId);
    state.specs = state.specs.map(s => s.id === currentSpec.id ? currentSpec : s);
    document.getElementById('spec-sections-list').innerHTML = renderSpecSections(currentSpec);
    showToast('Section supprimée', 'warning');
  }

  // ============================================================
  // TEAM
  // ============================================================
  function renderTeam() {
    document.getElementById('page-team').innerHTML = \`
      <div class="flex justify-between items-center mb-5">
        <div class="text-sm" style="color:var(--arch-muted)">\${state.team.length} membre(s) dans l'équipe</div>
        <button class="btn btn-primary" onclick="openTeamModal()"><i class="fas fa-plus"></i> Nouveau membre</button>
      </div>
      <div class="grid gap-4" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
        \${state.team.map(m => {
          const memberProjects = state.projects.filter(p => m.projectIds.includes(p.id));
          return \`
            <div class="card text-center">
              <div class="avatar mx-auto mb-3 text-lg text-white" style="width:64px;height:64px;background:\${avatarBg(m.avatar)};font-size:20px">\${m.avatar}</div>
              <div class="font-bold">\${m.firstName} \${m.lastName}</div>
              <div class="text-xs mt-1 mb-2" style="color:var(--arch-muted)">\${STATUS_LABELS[m.role]||m.role}</div>
              <div class="flex justify-center gap-2 mb-3">\${badge(m.availability)}</div>
              <div class="text-xs mb-3" style="color:var(--arch-muted)">\${m.specialization}</div>
              <div class="text-xs mb-3">
                <a href="mailto:\${m.email}" class="text-blue-400 hover:underline">\${m.email}</a><br>
                <span style="color:var(--arch-muted)">\${m.phone}</span>
              </div>
              <div class="flex flex-wrap justify-center gap-1 mb-3">
                \${memberProjects.slice(0,3).map(p=>\`<span class="tag">\${p.name.substring(0,20)}\${p.name.length>20?'...':''}</span>\`).join('')}
              </div>
              <div class="flex gap-2">
                <button class="btn btn-secondary btn-sm flex-1" onclick="openTeamModal('\${m.id}')"><i class="fas fa-edit"></i> Modifier</button>
                <button class="btn btn-danger btn-sm" onclick="deleteMember('\${m.id}')"><i class="fas fa-trash"></i></button>
              </div>
            </div>
          \`;
        }).join('')}
      </div>
    \`;
  }

  function openTeamModal(id = null) {
    const m = id ? state.team.find(tm => tm.id === id) : null;
    openModal(\`
      <div class="modal-overlay">
        <div class="modal">
          <div class="modal-header"><h2 class="font-bold text-lg">\${m ? 'Modifier le membre' : 'Nouveau membre'}</h2>
            <button onclick="closeModal()" class="btn btn-secondary btn-sm"><i class="fas fa-times"></i></button></div>
          <div class="modal-body">
            <form id="team-form">
              <div class="grid gap-4" style="grid-template-columns:1fr 1fr">
                <div><div class="label">Prénom *</div><input class="input-field" name="firstName" required value="\${m?.firstName||''}"></div>
                <div><div class="label">Nom *</div><input class="input-field" name="lastName" required value="\${m?.lastName||''}"></div>
                <div><div class="label">Rôle</div><select class="input-field" name="role">
                  \${['principal','architect','designer','engineer','intern','admin','consultant'].map(r=>\`<option value="\${r}" \${(m?.role||'architect')===r?'selected':''}>\${STATUS_LABELS[r]||r}</option>\`).join('')}
                </select></div>
                <div><div class="label">Disponibilité</div><select class="input-field" name="availability">
                  \${['available','busy','on-leave'].map(a=>\`<option value="\${a}" \${(m?.availability||'available')===a?'selected':''}>\${STATUS_LABELS[a]||a}</option>\`).join('')}
                </select></div>
                <div><div class="label">Email</div><input class="input-field" type="email" name="email" value="\${m?.email||''}"></div>
                <div><div class="label">Téléphone</div><input class="input-field" name="phone" value="\${m?.phone||''}"></div>
                <div style="grid-column:1/-1"><div class="label">Spécialisation</div><input class="input-field" name="specialization" value="\${m?.specialization||''}"></div>
                <div style="grid-column:1/-1"><div class="label">Initiales (avatar)</div><input class="input-field" name="avatar" maxlength="2" value="\${m?.avatar||''}" placeholder="ex: SA"></div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="closeModal()">Annuler</button>
            <button class="btn btn-primary" onclick="saveMember('\${id||''}')"><i class="fas fa-save"></i> Enregistrer</button>
          </div>
        </div>
      </div>
    \`);
  }

  async function saveMember(id) {
    const form = document.getElementById('team-form');
    const data = Object.fromEntries(new FormData(form));
    const payload = { ...data, projectIds: id ? state.team.find(m=>m.id===id)?.projectIds||[] : [] };
    try {
      if (id) { const r = await ax.put('/team/'+id, payload); state.team = state.team.map(m => m.id === id ? r.data.data : m); }
      else { const r = await ax.post('/team', payload); state.team.push(r.data.data); }
      closeModal(); renderTeam(); showToast(id ? 'Membre modifié' : 'Membre ajouté');
    } catch(e) { showToast('Erreur', 'error'); }
  }

  async function deleteMember(id) {
    if (!confirm("Supprimer ce membre ?")) return;
    await ax.delete('/team/'+id);
    state.team = state.team.filter(m => m.id !== id);
    renderTeam(); showToast('Membre supprimé', 'warning');
  }

  // ============================================================
  // GANTT
  // ============================================================
  let ganttProjectFilter = '';
  function renderGantt() {
    const projects = state.projects.filter(p => !['completed','archived'].includes(p.status));
    const projectsWithTasks = ganttProjectFilter ? projects.filter(p => p.id === ganttProjectFilter) : projects;
    const filteredTasks = ganttProjectFilter ? state.tasks.filter(t => t.projectId === ganttProjectFilter) : state.tasks;

    // Calculate date range
    let minDate = new Date();
    let maxDate = new Date();
    if (filteredTasks.length > 0) {
      minDate = new Date(Math.min(...filteredTasks.map(t => new Date(t.startDate))));
      maxDate = new Date(Math.max(...filteredTasks.map(t => new Date(t.endDate))));
    }
    // Add padding
    minDate.setDate(minDate.getDate() - 7);
    maxDate.setDate(maxDate.getDate() + 14);
    const totalDays = Math.max(Math.ceil((maxDate - minDate) / (1000*60*60*24)), 60);

    // Group tasks by project
    const tasksByProject = {};
    filteredTasks.forEach(t => {
      if (!tasksByProject[t.projectId]) tasksByProject[t.projectId] = [];
      tasksByProject[t.projectId].push(t);
    });

    // Generate month headers
    const months = [];
    let d = new Date(minDate);
    while (d <= maxDate) {
      months.push({ year: d.getFullYear(), month: d.getMonth(), label: d.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) });
      d = new Date(d.getFullYear(), d.getMonth() + 1, 1);
    }

    const upcomingReminders = state.tasks.filter(t => {
      if (!t.reminderDate) return false;
      const now = new Date();
      const rem = new Date(t.reminderDate);
      const diff = (rem - now) / (1000*60*60*24);
      return diff >= -1 && diff <= 30;
    });

    document.getElementById('page-gantt').innerHTML = \`
      <div class="flex items-center gap-3 mb-5">
        <select class="input-field" style="max-width:260px" onchange="ganttProjectFilter=this.value;renderGantt()">
          <option value="">Tous les projets actifs</option>
          \${state.projects.map(p=>\`<option value="\${p.id}" \${ganttProjectFilter===p.id?'selected':''}>\${p.name}</option>\`).join('')}
        </select>
        <div style="flex:1"></div>
        \${upcomingReminders.length > 0 ? \`<div class="flex items-center gap-2 px-3 py-2 rounded" style="background:rgba(201,168,76,0.1);border:1px solid rgba(201,168,76,0.3)">
          <i class="fas fa-bell text-xs" style="color:var(--arch-accent)"></i>
          <span class="text-xs" style="color:var(--arch-accent)">\${upcomingReminders.length} rappel(s) ce mois</span>
        </div>\` : ''}
        <button class="btn btn-primary" onclick="openTaskModal()"><i class="fas fa-plus"></i> Nouvelle tâche</button>
      </div>

      \${upcomingReminders.length > 0 ? \`
        <div class="card mb-5" style="border-color:rgba(201,168,76,0.3)">
          <h3 class="font-bold text-sm mb-3" style="color:var(--arch-accent)"><i class="fas fa-bell mr-2"></i>Rappels et jalons</h3>
          <div class="grid gap-2" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
            \${upcomingReminders.map(t => \`
              <div class="flex items-start gap-3 p-2 rounded" style="background:var(--arch-surface)">
                <div class="w-7 h-7 rounded flex items-center justify-center flex-shrink-0 mt-0.5" style="background:rgba(201,168,76,0.2)">
                  <i class="fas fa-\${t.milestone?'gem':'clock'} text-xs" style="color:var(--arch-accent)"></i>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="text-xs font-bold truncate">\${t.title}</div>
                  <div class="text-xs truncate" style="color:var(--arch-muted)">\${t.reminder}</div>
                  <div class="text-xs mt-0.5" style="color:var(--arch-accent)"><i class="fas fa-calendar mr-1"></i>\${formatDate(t.reminderDate)}</div>
                </div>
              </div>
            \`).join('')}
          </div>
        </div>
      \` : ''}

      <div class="card p-0 overflow-hidden">
        <div class="gantt-container">
          <!-- Month headers -->
          <div class="flex" style="border-bottom:1px solid var(--arch-border)">
            <div style="width:280px;flex-shrink:0;padding:8px 12px;font-size:11px;font-weight:700;border-right:1px solid var(--arch-border)">TÂCHE</div>
            <div class="flex-1 flex" style="overflow:hidden">
              \${months.map(m => {
                const daysInMonth = new Date(m.year, m.month+1, 0).getDate();
                const width = daysInMonth / totalDays * 100;
                return \`<div style="min-width:\${width}%;padding:8px 4px;font-size:11px;font-weight:700;border-right:1px solid var(--arch-border);text-align:center;text-transform:capitalize">\${m.label}</div>\`;
              }).join('')}
            </div>
          </div>

          <!-- Tasks grouped by project -->
          \${Object.keys(tasksByProject).map(projectId => {
            const project = state.projects.find(p => p.id === projectId);
            const pTasks = tasksByProject[projectId].sort((a,b) => new Date(a.startDate) - new Date(b.startDate));
            return \`
              <div style="background:rgba(255,255,255,0.02);border-bottom:1px solid var(--arch-border)">
                <div class="flex" style="background:rgba(74,144,217,0.08)">
                  <div style="width:280px;flex-shrink:0;padding:8px 12px;border-right:1px solid var(--arch-border)">
                    <div class="text-xs font-bold" style="color:var(--arch-blue)">\${project?.name || 'Projet inconnu'}</div>
                  </div>
                  <div class="flex-1"></div>
                </div>
                \${pTasks.map(task => {
                  const taskStart = new Date(task.startDate);
                  const taskEnd = new Date(task.endDate);
                  const leftPct = Math.max(0, (taskStart - minDate) / (1000*60*60*24)) / totalDays * 100;
                  const widthPct = Math.max(0.5, (taskEnd - taskStart) / (1000*60*60*24) + 1) / totalDays * 100;
                  const color = task.color || STATUS_COLORS[task.status] || '#4a90d9';
                  const assignees = state.team.filter(m => task.assigneeIds.includes(m.id));
                  return \`
                    <div class="gantt-row">
                      <div class="gantt-label" style="border-right:1px solid var(--arch-border)">
                        <div class="flex items-center gap-2">
                          \${task.milestone ? '<i class="fas fa-gem text-xs" style="color:var(--arch-accent);flex-shrink:0"></i>' : '<div style="width:12px"></div>'}
                          <div class="flex-1 min-w-0">
                            <div class="text-xs font-medium truncate">\${task.title}</div>
                            <div class="text-xs" style="color:var(--arch-muted)">\${STATUS_LABELS[task.phase]||task.phase}</div>
                          </div>
                          \${badge(task.status)}
                        </div>
                      </div>
                      <div class="gantt-track" style="border-bottom:1px solid rgba(255,255,255,0.03)">
                        <div class="gantt-bar" style="left:\${leftPct}%;width:\${widthPct}%;background:\${color};min-width:\${task.milestone?'20px':'30px'}" onclick="openTaskModal('\${task.id}')" title="\${task.title}">
                          \${task.milestone ? '<div style="width:12px;height:12px;background:white;transform:rotate(45deg);margin:0 2px"></div>' : ''}
                          <span class="truncate" style="color:white;text-shadow:0 1px 2px rgba(0,0,0,0.5)">\${task.milestone ? '' : task.title}</span>
                        </div>
                        \${task.reminderDate ? \`<div class="absolute top-0 h-full border-l-2 border-dashed" style="left:\${Math.max(0,(new Date(task.reminderDate)-minDate)/(1000*60*60*24))/totalDays*100}%;border-color:var(--arch-accent);opacity:0.6" title="Rappel: \${task.reminder}"></div>\` : ''}
                      </div>
                    </div>
                  \`;
                }).join('')}
              </div>
            \`;
          }).join('')}
          
          \${Object.keys(tasksByProject).length === 0 ? \`
            <div class="py-12 text-center" style="color:var(--arch-muted)">
              <i class="fas fa-calendar-alt text-4xl mb-3" style="color:var(--arch-border)"></i>
              <p>Aucune tâche planifiée</p>
            </div>
          \` : ''}

          <!-- Today line indicator -->
          <div style="position:absolute;top:44px;bottom:0;left:calc(280px + \${(new Date()-minDate)/(1000*60*60*24)/totalDays*100}%);width:2px;background:var(--arch-red);opacity:0.6;z-index:10;pointer-events:none">
            <div style="background:var(--arch-red);color:white;font-size:10px;padding:2px 4px;border-radius:2px;white-space:nowrap;transform:translateX(-50%)">Auj.</div>
          </div>
        </div>
      </div>
    \`;
  }

  function openTaskModal(id = null) {
    const t = id ? state.tasks.find(ta => ta.id === id) : null;
    const phases = ['pre-design','schematic','design-development','construction-docs','bidding','construction','post-construction'];
    openModal(\`
      <div class="modal-overlay">
        <div class="modal modal-lg">
          <div class="modal-header"><h2 class="font-bold text-lg">\${t ? 'Modifier la tâche' : 'Nouvelle tâche'}</h2>
            <button onclick="closeModal()" class="btn btn-secondary btn-sm"><i class="fas fa-times"></i></button></div>
          <div class="modal-body">
            <form id="task-form">
              <div class="grid gap-4" style="grid-template-columns:1fr 1fr">
                <div style="grid-column:1/-1"><div class="label">Titre *</div><input class="input-field" name="title" required value="\${t?.title||''}"></div>
                <div><div class="label">Projet</div><select class="input-field" name="projectId">
                  <option value="">Aucun</option>
                  \${state.projects.map(p=>\`<option value="\${p.id}" \${t?.projectId===p.id?'selected':''}>\${p.name}</option>\`).join('')}
                </select></div>
                <div><div class="label">Phase</div><select class="input-field" name="phase">
                  \${phases.map(ph=>\`<option value="\${ph}" \${(t?.phase||'pre-design')===ph?'selected':''}>\${STATUS_LABELS[ph]||ph}</option>\`).join('')}
                </select></div>
                <div><div class="label">Date de début</div><input class="input-field" type="date" name="startDate" value="\${formatDateInput(t?.startDate||new Date().toISOString())}"></div>
                <div><div class="label">Date de fin</div><input class="input-field" type="date" name="endDate" value="\${formatDateInput(t?.endDate||new Date().toISOString())}"></div>
                <div><div class="label">Statut</div><select class="input-field" name="status">
                  \${['not-started','in-progress','completed','delayed','on-hold'].map(s=>\`<option value="\${s}" \${(t?.status||'not-started')===s?'selected':''}>\${STATUS_LABELS[s]||s}</option>\`).join('')}
                </select></div>
                <div><div class="label">Avancement (%)</div><input class="input-field" type="number" name="progress" min="0" max="100" value="\${t?.progress||0}"></div>
                <div class="flex items-center gap-3"><input type="checkbox" id="milestone-cb" name="milestone" \${t?.milestone?'checked':''}>
                  <label for="milestone-cb" class="label mb-0 cursor-pointer">C'est un jalon (milestone)</label></div>
                <div><div class="label">Couleur</div><input type="color" class="input-field" name="color" value="\${t?.color||'#4a90d9'}" style="height:40px;padding:4px"></div>
                <div style="grid-column:1/-1"><div class="label">Description</div><textarea class="input-field" name="description">\${t?.description||''}</textarea></div>
                <div style="grid-column:1/-1;border-top:1px solid var(--arch-border);padding-top:12px">
                  <div class="font-semibold text-sm mb-2" style="color:var(--arch-accent)"><i class="fas fa-bell mr-2"></i>Rappel / Alerte</div>
                  <div class="grid gap-4" style="grid-template-columns:1fr 1fr">
                    <div><div class="label">Date du rappel</div><input class="input-field" type="date" name="reminderDate" value="\${formatDateInput(t?.reminderDate)}"></div>
                    <div><div class="label">Message du rappel</div><input class="input-field" name="reminder" value="\${t?.reminder||''}" placeholder="ex: Préparer maquette 3D"></div>
                  </div>
                </div>
                <div style="grid-column:1/-1"><div class="label">Assignés</div>
                  <div class="flex flex-wrap gap-2">
                    \${state.team.map(m => \`<label class="flex items-center gap-2 cursor-pointer p-2 rounded" style="background:var(--arch-surface)">
                      <input type="checkbox" name="assigneeIds" value="\${m.id}" \${(t?.assigneeIds||[]).includes(m.id)?'checked':''}>
                      <div class="avatar w-6 h-6 text-xs text-white" style="background:\${avatarBg(m.avatar)}">\${m.avatar}</div>
                      <span class="text-xs">\${m.firstName} \${m.lastName}</span>
                    </label>\`).join('')}
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            \${t ? \`<button class="btn btn-danger" onclick="deleteTask('\${t.id}')"><i class="fas fa-trash"></i> Supprimer</button>\` : ''}
            <button class="btn btn-secondary" onclick="closeModal()">Annuler</button>
            <button class="btn btn-primary" onclick="saveTask('\${id||''}')"><i class="fas fa-save"></i> Enregistrer</button>
          </div>
        </div>
      </div>
    \`);
  }

  async function saveTask(id) {
    const form = document.getElementById('task-form');
    const data = Object.fromEntries(new FormData(form));
    const assigneeIds = [...form.querySelectorAll('[name=assigneeIds]:checked')].map(c => c.value);
    const milestone = form.querySelector('[name=milestone]')?.checked || false;
    const projectId = data.projectId;
    const project = state.projects.find(p => p.id === projectId);
    const payload = { ...data, progress: parseInt(data.progress)||0, assigneeIds, milestone, dependencies: [],
      projectName: project?.name || '', color: data.color || '#4a90d9' };
    try {
      if (id) { const r = await ax.put('/tasks/'+id, payload); state.tasks = state.tasks.map(t => t.id === id ? r.data.data : t); }
      else { const r = await ax.post('/tasks', payload); state.tasks.push(r.data.data); }
      await reloadStats(); closeModal(); renderGantt(); showToast(id ? 'Tâche modifiée' : 'Tâche créée');
    } catch(e) { showToast('Erreur', 'error'); }
  }

  async function deleteTask(id) {
    if (!confirm("Supprimer cette tâche ?")) return;
    await ax.delete('/tasks/'+id);
    state.tasks = state.tasks.filter(t => t.id !== id);
    await reloadStats(); closeModal(); renderGantt(); showToast('Tâche supprimée', 'warning');
  }

  // ============================================================
  // CONTACTS
  // ============================================================
  let contactSearch = '';
  let contactTypeFilter = '';
  function renderContacts() {
    let filtered = state.contacts;
    if (contactTypeFilter) filtered = filtered.filter(c => c.type === contactTypeFilter);
    if (contactSearch) {
      const q = contactSearch.toLowerCase();
      filtered = filtered.filter(c =>
        c.firstName.toLowerCase().includes(q) || c.lastName.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)
      );
    }
    document.getElementById('page-contacts').innerHTML = \`
      <div class="flex items-center gap-3 mb-5">
        <input type="text" class="input-field" style="max-width:280px" placeholder="Rechercher..." oninput="contactSearch=this.value;renderContacts()" value="\${contactSearch}">
        <select class="input-field" style="max-width:180px" onchange="contactTypeFilter=this.value;renderContacts()">
          <option value="">Tous les types</option>
          \${['client','contractor','consultant','supplier','authority','other'].map(t=>\`<option value="\${t}" \${contactTypeFilter===t?'selected':''}>\${STATUS_LABELS[t]||t}</option>\`).join('')}
        </select>
        <div style="flex:1"></div>
        <button class="btn btn-primary" onclick="openContactModal()"><i class="fas fa-plus"></i> Nouveau contact</button>
      </div>
      <div class="grid gap-3">
        \${filtered.map(c => \`
          <div class="card flex items-center gap-4">
            <div class="avatar text-white flex-shrink-0" style="background:\${avatarBg(c.firstName+c.lastName)}">\${(c.firstName[0]||'')+c.lastName[0]}</div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <div class="font-bold text-sm">\${c.firstName} \${c.lastName}</div>
                \${c.company ? \`<div class="text-xs" style="color:var(--arch-muted)">— \${c.company}</div>\` : ''}
                \${badge(c.type)}
              </div>
              <div class="flex items-center gap-4 mt-1 flex-wrap text-xs" style="color:var(--arch-muted)">
                \${c.email ? \`<a href="mailto:\${c.email}" class="text-blue-400 hover:underline">\${c.email}</a>\` : ''}
                \${c.phone ? \`<span><i class="fas fa-phone mr-1"></i>\${c.phone}</span>\` : ''}
                \${c.mobile ? \`<span><i class="fas fa-mobile-alt mr-1"></i>\${c.mobile}</span>\` : ''}
                \${c.city ? \`<span><i class="fas fa-map-marker-alt mr-1"></i>\${c.city}</span>\` : ''}
              </div>
              \${c.tags.length > 0 ? \`<div class="flex flex-wrap gap-1 mt-2">\${c.tags.map(tag=>\`<span class="tag">\${tag}</span>\`).join('')}</div>\` : ''}
            </div>
            <div class="flex flex-col gap-1 flex-shrink-0">
              <div class="text-xs text-right" style="color:var(--arch-muted)">\${c.projectIds.length} projet(s)</div>
              <div class="flex gap-2">
                <button class="btn btn-secondary btn-sm" onclick="openContactModal('\${c.id}')"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger btn-sm" onclick="deleteContact('\${c.id}')"><i class="fas fa-trash"></i></button>
              </div>
            </div>
          </div>
        \`).join('')}
        \${filtered.length === 0 ? '<div class="card text-center py-12"><i class="fas fa-address-book text-4xl mb-3" style="color:var(--arch-border)"></i><p style="color:var(--arch-muted)">Aucun contact trouvé</p></div>' : ''}
      </div>
    \`;
  }

  function openContactModal(id = null) {
    const c = id ? state.contacts.find(ct => ct.id === id) : null;
    openModal(\`
      <div class="modal-overlay">
        <div class="modal modal-lg">
          <div class="modal-header"><h2 class="font-bold text-lg">\${c ? 'Modifier le contact' : 'Nouveau contact'}</h2>
            <button onclick="closeModal()" class="btn btn-secondary btn-sm"><i class="fas fa-times"></i></button></div>
          <div class="modal-body">
            <form id="contact-form">
              <div class="grid gap-4" style="grid-template-columns:1fr 1fr">
                <div><div class="label">Prénom *</div><input class="input-field" name="firstName" required value="\${c?.firstName||''}"></div>
                <div><div class="label">Nom *</div><input class="input-field" name="lastName" required value="\${c?.lastName||''}"></div>
                <div style="grid-column:1/-1"><div class="label">Société</div><input class="input-field" name="company" value="\${c?.company||''}"></div>
                <div><div class="label">Type</div><select class="input-field" name="type">
                  \${['client','contractor','consultant','supplier','authority','other'].map(t=>\`<option value="\${t}" \${(c?.type||'client')===t?'selected':''}>\${STATUS_LABELS[t]||t}</option>\`).join('')}
                </select></div>
                <div><div class="label">Email</div><input class="input-field" type="email" name="email" value="\${c?.email||''}"></div>
                <div><div class="label">Téléphone</div><input class="input-field" name="phone" value="\${c?.phone||''}"></div>
                <div><div class="label">Mobile</div><input class="input-field" name="mobile" value="\${c?.mobile||''}"></div>
                <div><div class="label">Adresse</div><input class="input-field" name="address" value="\${c?.address||''}"></div>
                <div><div class="label">Ville</div><input class="input-field" name="city" value="\${c?.city||''}"></div>
                <div><div class="label">Pays</div><input class="input-field" name="country" value="\${c?.country||'France'}"></div>
                <div style="grid-column:1/-1"><div class="label">Tags (séparés par des virgules)</div><input class="input-field" name="tags" value="\${(c?.tags||[]).join(', ')}" placeholder="ex: VIP, Résidentiel, Fidèle"></div>
                <div style="grid-column:1/-1"><div class="label">Notes</div><textarea class="input-field" name="notes">\${c?.notes||''}</textarea></div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="closeModal()">Annuler</button>
            <button class="btn btn-primary" onclick="saveContact('\${id||''}')"><i class="fas fa-save"></i> Enregistrer</button>
          </div>
        </div>
      </div>
    \`);
  }

  async function saveContact(id) {
    const form = document.getElementById('contact-form');
    const data = Object.fromEntries(new FormData(form));
    const tags = data.tags ? data.tags.split(',').map(t=>t.trim()).filter(Boolean) : [];
    const payload = { ...data, tags, projectIds: id ? state.contacts.find(c=>c.id===id)?.projectIds||[] : [] };
    try {
      if (id) { const r = await ax.put('/contacts/'+id, payload); state.contacts = state.contacts.map(c => c.id === id ? r.data.data : c); }
      else { const r = await ax.post('/contacts', payload); state.contacts.push(r.data.data); }
      await reloadStats(); closeModal(); renderContacts(); showToast(id ? 'Contact modifié' : 'Contact créé');
    } catch(e) { showToast('Erreur', 'error'); }
  }

  async function deleteContact(id) {
    if (!confirm("Supprimer ce contact ?")) return;
    await ax.delete('/contacts/'+id);
    state.contacts = state.contacts.filter(c => c.id !== id);
    await reloadStats(); renderContacts(); showToast('Contact supprimé', 'warning');
  }

  // ============================================================
  // HELPERS
  // ============================================================
  async function reloadStats() {
    const r = await ax.get('/stats');
    state.stats = r.data.data;
    updateReminderCount();
  }

  // ============================================================
  // SETTINGS — Gestion des sources RSS
  // ============================================================
  const CAT_RSS_COLORS_S = {
    boamp: '#3b82f6', ted: '#8b5cf6', 'marches-publics': '#2ec27e',
    region: '#f97316', collectivite: '#c9a84c', autre: '#8892a4'
  };
  const CAT_RSS_LABELS_S = {
    boamp: 'BOAMP', ted: 'TED / UE', 'marches-publics': 'Marchés pub.',
    region: 'Région', collectivite: 'Collectivité', autre: 'Autre'
  };

  function renderSettings() {
    const sources = state.rssSources;
    document.getElementById('page-settings').innerHTML = \`
      <!-- Tabs -->
      <div class="flex items-center gap-1 mb-6 p-1 rounded-xl" style="background:var(--arch-surface);display:inline-flex">
        <button class="tab-btn active"><i class="fas fa-rss mr-2" style="color:var(--arch-accent)"></i>Sources RSS</button>
      </div>

      <!-- Header section -->
      <div class="flex items-start justify-between mb-5 gap-4">
        <div>
          <h2 class="font-bold text-base mb-1">Sources de flux RSS</h2>
          <p class="text-xs" style="color:var(--arch-muted)">
            Configurez les sources d'annonces d'appels d'offres. Les flux actifs sont récupérés automatiquement dans l'onglet <strong>Flux d'annonces RSS</strong> des appels d'offres.
          </p>
        </div>
        <button class="btn btn-primary flex-shrink-0" onclick="openRssSourceModal()">
          <i class="fas fa-plus"></i> Nouvelle source
        </button>
      </div>

      <!-- Info box -->
      <div class="mb-5 p-3 rounded-lg flex items-start gap-3" style="background:rgba(74,144,217,0.08);border:1px solid rgba(74,144,217,0.25)">
        <i class="fas fa-info-circle mt-0.5" style="color:#4a90d9;flex-shrink:0"></i>
        <div class="text-xs" style="color:var(--arch-muted)">
          <strong style="color:var(--arch-text)">Comment ça marche</strong> — Le serveur ArchiManager agit comme proxy pour récupérer les flux RSS des plateformes d'appels d'offres, en contournant les restrictions CORS des navigateurs. 
          Les annonces sont filtrées selon vos mots-clés, puis affichées dans l'onglet <em>Flux d'annonces RSS</em>.
          Vous pouvez convertir n'importe quelle annonce en appel d'offres d'un seul clic.
        </div>
      </div>

      <!-- Sources list -->
      <div class="grid gap-3">
        \${sources.length === 0 ? \`
          <div class="card text-center py-12">
            <i class="fas fa-rss text-4xl mb-3" style="color:var(--arch-border)"></i>
            <h3 class="font-bold mb-2">Aucune source configurée</h3>
            <p class="text-sm mb-4" style="color:var(--arch-muted)">Ajoutez des sources RSS pour recevoir les annonces d'appels d'offres.</p>
            <button class="btn btn-primary" onclick="openRssSourceModal()"><i class="fas fa-plus mr-2"></i>Ajouter une source</button>
          </div>
        \` : sources.map(src => {
          const catColor = CAT_RSS_COLORS_S[src.category] || '#888';
          const catLabel = CAT_RSS_LABELS_S[src.category] || 'Autre';
          return \`
            <div class="source-card \${src.active ? '' : 'disabled'}">
              <div class="flex items-start gap-4">
                <!-- Status indicator -->
                <div class="flex flex-col items-center gap-2 pt-1 flex-shrink-0">
                  <div class="source-dot" style="background:\${src.active ? catColor : '#3a4058'};box-shadow:\${src.active ? '0 0 8px '+catColor+'66' : 'none'}"></div>
                </div>
                <!-- Info -->
                <div style="flex:1;min-width:0">
                  <div class="flex items-center gap-2 flex-wrap mb-1">
                    <span class="font-bold text-sm">\${src.name}</span>
                    <span class="cat-badge" style="background:\${catColor}22;color:\${catColor};border:1px solid \${catColor}44">\${catLabel}</span>
                    \${src.active
                      ? '<span class="badge" style="background:rgba(46,194,126,0.15);color:#2ec27e;border:1px solid rgba(46,194,126,0.3)">Actif</span>'
                      : '<span class="badge" style="background:rgba(136,146,164,0.15);color:#8892a4">Inactif</span>'}
                  </div>
                  <div class="text-xs mb-2 truncate" style="color:var(--arch-muted);font-family:monospace">\${src.url}</div>
                  \${src.description ? \`<div class="text-xs mb-2" style="color:var(--arch-muted)">\${src.description}</div>\` : ''}
                  <div class="flex flex-wrap items-center gap-3 text-xs" style="color:var(--arch-muted)">
                    \${src.keywords.length > 0 ? \`
                      <div class="flex flex-wrap gap-1">
                        \${src.keywords.map(k => \`<span class="keyword-chip">\${k}</span>\`).join('')}
                      </div>
                    \` : '<span>Aucun filtre par mot-clé</span>'}
                    \${src.lastFetched ? \`<span><i class="fas fa-clock mr-1"></i>Dernière récup: \${new Date(src.lastFetched).toLocaleString('fr-FR')}</span>\` : \`<span style="opacity:0.6">Jamais récupéré</span>\`}
                  </div>
                </div>
                <!-- Actions -->
                <div class="flex flex-col gap-2 flex-shrink-0">
                  <button class="btn btn-secondary btn-sm" onclick="testRssSource('\${src.id}')" title="Tester la source">
                    <i class="fas fa-vial"></i> Tester
                  </button>
                  <button class="btn btn-secondary btn-sm" onclick="openRssSourceModal('\${src.id}')">
                    <i class="fas fa-edit"></i> Modifier
                  </button>
                  <button class="btn btn-sm \${src.active ? 'btn-danger' : ''}" style="\${!src.active ? 'background:rgba(46,194,126,0.15);color:#2ec27e;border:1px solid rgba(46,194,126,0.3)' : ''}" onclick="toggleRssSource('\${src.id}',\${!src.active})">
                    <i class="fas fa-\${src.active ? 'pause' : 'play'}"></i> \${src.active ? 'Désactiver' : 'Activer'}
                  </button>
                  <button class="btn btn-danger btn-sm" onclick="deleteRssSource('\${src.id}')">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          \`;
        }).join('')}
      </div>

      <!-- Predefined sources suggestion -->
      <div class="mt-6 card">
        <h3 class="font-bold text-sm mb-3"><i class="fas fa-lightbulb mr-2" style="color:var(--arch-accent)"></i>Sources suggérées pour les marchés d'architecture</h3>
        <div class="grid gap-2" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
          \${[
            { name: 'BOAMP - Marchés publics', url: 'https://www.boamp.fr/avis/flux-rss/avis-de-marche', cat: 'boamp', desc: 'Bulletin officiel des marchés publics' },
            { name: 'TED - UE Architecture', url: 'https://ted.europa.eu/api/v3.0/notices/search?q=architecture&format=RSS', cat: 'ted', desc: 'Journal officiel UE' },
            { name: 'e-marchespublics.com', url: 'https://www.e-marchespublics.com/rss/ao', cat: 'marches-publics', desc: 'Plateforme nationale' },
            { name: 'Achat Public', url: 'https://www.achatpublic.com/rss/avis', cat: 'marches-publics', desc: 'Annonces marchés publics' },
          ].filter(s => !sources.find(existing => existing.url === s.url)).map(s => \`
            <div class="flex items-center gap-3 p-3 rounded-lg" style="background:var(--arch-surface);border:1px solid var(--arch-border)">
              <div class="flex-1 min-w-0">
                <div class="text-xs font-bold truncate">\${s.name}</div>
                <div class="text-xs truncate" style="color:var(--arch-muted)">\${s.desc}</div>
              </div>
              <button class="btn btn-secondary btn-sm flex-shrink-0" onclick="addSuggestedSource('\${s.name.replace(/'/g,'')}','\${s.url}','\${s.cat}','\${s.desc.replace(/'/g,'')}')">
                <i class="fas fa-plus"></i>
              </button>
            </div>
          \`).join('')}
        </div>
        \${sources.length >= 4 ? '<p class="text-xs mt-2" style="color:var(--arch-muted)">Toutes les sources suggérées sont déjà configurées.</p>' : ''}
      </div>
    \`;
  }

  function openRssSourceModal(id = null) {
    const src = id ? state.rssSources.find(s => s.id === id) : null;
    const cats = ['boamp','ted','marches-publics','region','collectivite','autre'];
    openModal(\`
      <div class="modal-overlay">
        <div class="modal modal-lg">
          <div class="modal-header">
            <h2 class="font-bold text-lg">\${src ? 'Modifier la source RSS' : 'Nouvelle source RSS'}</h2>
            <button onclick="closeModal()" class="btn btn-secondary btn-sm"><i class="fas fa-times"></i></button>
          </div>
          <div class="modal-body">
            <form id="rss-source-form">
              <div class="grid gap-4">
                <div><div class="label">Nom de la source *</div>
                  <input class="input-field" name="name" required placeholder="ex: BOAMP - Marchés publics" value="\${src?.name||''}">
                </div>
                <div><div class="label">URL du flux RSS *</div>
                  <div class="flex gap-2">
                    <input class="input-field" name="url" required placeholder="https://..." value="\${src?.url||''}">
                    <button type="button" class="btn btn-secondary btn-sm flex-shrink-0" onclick="testRssSourceUrl()" style="white-space:nowrap">
                      <i class="fas fa-vial mr-1"></i> Tester
                    </button>
                  </div>
                  <div id="test-result" class="mt-2 text-xs" style="color:var(--arch-muted)"></div>
                </div>
                <div class="grid gap-4" style="grid-template-columns:1fr 1fr">
                  <div><div class="label">Catégorie</div>
                    <select class="input-field" name="category">
                      \${cats.map(c => \`<option value="\${c}" \${(src?.category||'autre')===c?'selected':''}>\${CAT_RSS_LABELS_S[c]||c}</option>\`).join('')}
                    </select>
                  </div>
                  <div class="flex items-center gap-3 pt-5">
                    <input type="checkbox" id="rss-active-cb" name="active" \${(src?.active ?? true) ? 'checked' : ''}>
                    <label for="rss-active-cb" class="label mb-0 cursor-pointer font-medium">Source active</label>
                  </div>
                </div>
                <div><div class="label">Description</div>
                  <input class="input-field" name="description" placeholder="Description optionnelle" value="\${src?.description||''}">
                </div>
                <div>
                  <div class="label">Mots-clés de filtrage</div>
                  <input class="input-field" name="keywords" placeholder="ex: architecture, maîtrise oeuvre, MOE (séparés par des virgules)" value="\${(src?.keywords||[]).join(', ')}">
                  <div class="text-xs mt-1" style="color:var(--arch-muted)">Seules les annonces contenant ces mots seront affichées. Laissez vide pour tout afficher.</div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" onclick="closeModal()">Annuler</button>
            <button class="btn btn-primary" onclick="saveRssSource('\${id||''}')"><i class="fas fa-save"></i> Enregistrer</button>
          </div>
        </div>
      </div>
    \`);
  }

  async function testRssSourceUrl() {
    const urlInput = document.querySelector('#rss-source-form [name=url]');
    const resultDiv = document.getElementById('test-result');
    if (!urlInput || !urlInput.value) { resultDiv.innerHTML = '<span style="color:var(--arch-red)">Veuillez saisir une URL</span>'; return; }
    resultDiv.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Test en cours...';
    try {
      const r = await ax.post('/rss/test', { url: urlInput.value }, { timeout: 20000 });
      if (r.data.valid) {
        resultDiv.innerHTML = \`<i class="fas fa-check-circle mr-1" style="color:var(--arch-green)"></i><span style="color:var(--arch-green)">Flux valide — \${r.data.itemCount} annonce(s) — "\${r.data.feedTitle||'Sans titre'}"</span>\`;
      } else {
        resultDiv.innerHTML = \`<i class="fas fa-times-circle mr-1" style="color:var(--arch-red)"></i><span style="color:var(--arch-red)">Erreur: \${r.data.error}</span>\`;
      }
    } catch(e) {
      resultDiv.innerHTML = \`<i class="fas fa-times-circle mr-1" style="color:var(--arch-red)"></i><span style="color:var(--arch-red)">Erreur réseau: \${e.message}</span>\`;
    }
  }

  async function testRssSource(id) {
    const src = state.rssSources.find(s => s.id === id);
    if (!src) return;
    showToast(\`Test de "\${src.name}"...\`, 'warning');
    try {
      const r = await ax.get('/rss/fetch/'+id, { timeout: 20000 });
      showToast(\`\${r.data.total} annonce(s) récupérée(s) depuis "\${src.name}"\`);
      // Update lastFetched
      const idx = state.rssSources.findIndex(s => s.id === id);
      if (idx !== -1) state.rssSources[idx].lastFetched = r.data.fetchedAt;
      renderSettings();
    } catch(e) {
      const msg = e.response?.data?.error || e.message;
      showToast(\`Erreur "\${src.name}": \${msg}\`, 'error');
    }
  }

  async function saveRssSource(id) {
    const form = document.getElementById('rss-source-form');
    const data = Object.fromEntries(new FormData(form));
    const active = form.querySelector('[name=active]')?.checked ?? true;
    const keywords = data.keywords ? data.keywords.split(',').map(k => k.trim()).filter(Boolean) : [];
    const payload = { ...data, active, keywords };
    try {
      if (id) {
        const r = await ax.put('/rss/sources/'+id, payload);
        state.rssSources = state.rssSources.map(s => s.id === id ? r.data.data : s);
        showToast('Source modifiée');
      } else {
        const r = await ax.post('/rss/sources', payload);
        state.rssSources.push(r.data.data);
        showToast('Source ajoutée');
      }
      closeModal(); renderSettings();
    } catch(e) { showToast('Erreur lors de la sauvegarde', 'error'); }
  }

  async function toggleRssSource(id, active) {
    await ax.put('/rss/sources/'+id, { active });
    state.rssSources = state.rssSources.map(s => s.id === id ? {...s, active} : s);
    renderSettings();
    showToast(active ? 'Source activée' : 'Source désactivée');
  }

  async function deleteRssSource(id) {
    if (!confirm("Supprimer cette source RSS ?")) return;
    await ax.delete('/rss/sources/'+id);
    state.rssSources = state.rssSources.filter(s => s.id !== id);
    renderSettings();
    showToast('Source supprimée', 'warning');
  }

  async function addSuggestedSource(name, url, category, description) {
    try {
      const r = await ax.post('/rss/sources', { name, url, category, description, active: true, keywords: ['architecture', 'maîtrise oeuvre'] });
      state.rssSources.push(r.data.data);
      renderSettings();
      showToast(\`Source "\${name}" ajoutée\`);
    } catch(e) { showToast('Erreur', 'error'); }
  }

  // ============================================================
  // INIT
  // ============================================================
  (async () => {
    initTheme();
    await loadAll();
    renderDashboard();
  })();
  </script>
</body>
</html>`)
})

export default app

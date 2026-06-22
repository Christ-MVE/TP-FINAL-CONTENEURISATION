const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const DATA_DIR = "/app/data";
const DATA_FILE = path.join(DATA_DIR, "messages.json");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function lireMessages() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch {
    return [];
  }
}

function ajouterMessage(texte) {
  const messages = lireMessages();
  messages.push({ texte, date: new Date().toLocaleString("fr-FR") });
  fs.writeFileSync(DATA_FILE, JSON.stringify(messages, null, 2));
}

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");

  if (req.method === "POST" && req.url === "/ajouter") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const params = new URLSearchParams(body);
      ajouterMessage(params.get("message") || "(vide)");
      res.writeHead(302, { Location: "/" });
      res.end();
    });
    return;
  }

  if (req.url === "/") {
    const messages = lireMessages();
    const hostname = process.env.HOSTNAME || "inconnu";

    const liste = messages.length === 0
      ? `<div class="empty-state">
           <div class="empty-icon">💬</div>
           <p class="empty-text">Aucun message pour l'instant.<br>Sois le premier à écrire.</p>
         </div>`
      : [...messages].reverse().map((m, i) => `
          <div class="msg-card">
            <div class="msg-text">${m.texte}</div>
            <div class="msg-meta">
              <span class="msg-index">#${messages.length - i}</span>
              <span class="msg-date">${m.date}</span>
            </div>
          </div>`
      ).join("");

    res.writeHead(200);
    res.end(`<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>TP1 Docker</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #f7f7f6;
      --surface: #ffffff;
      --surface-subtle: #f3f3f1;
      --border: #e8e8e5;
      --border-strong: #d0d0cb;
      --text-primary: #1a1a18;
      --text-secondary: #5c5c57;
      --text-tertiary: #a0a09a;
      --accent: #1a73e8;
      --accent-hover: #1558c0;
      --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
      --shadow-md: 0 4px 20px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04);
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 18px;
    }

    html { font-size: 16px; }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif;
      background: var(--bg);
      background-image: radial-gradient(circle at 1px 1px, rgba(0,0,0,0.028) 1px, transparent 0);
      background-size: 24px 24px;
      color: var(--text-primary);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 52px 16px 80px;
      -webkit-font-smoothing: antialiased;
    }

    .wrapper { width: 100%; max-width: 600px; }

    /* ── Topbar ── */
    .topbar {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: 28px;
      gap: 16px;
    }

    .header-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--text-tertiary);
      margin-bottom: 6px;
    }

    .eyebrow-dot {
      width: 6px; height: 6px;
      border-radius: 50%;
      background: var(--accent);
    }

    .header-title {
      font-size: 30px;
      font-weight: 750;
      letter-spacing: -0.035em;
      line-height: 1.1;
    }

    .header-sub {
      font-size: 13px;
      color: var(--text-tertiary);
      margin-top: 4px;
      font-weight: 430;
    }


    .github-link {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 9px 14px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      font-family: inherit;
      font-size: 13px;
      font-weight: 600;
      color: var(--text-primary);
      text-decoration: none;
      box-shadow: var(--shadow-sm);
      transition: border-color 0.15s, box-shadow 0.15s;
      white-space: nowrap;
    }

    .github-link:hover {
      border-color: var(--border-strong);
      box-shadow: 0 3px 10px rgba(0,0,0,0.1);
    }

    /* Container badge */
    .container-badge {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 9px 14px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      font-size: 12.5px;
      font-weight: 600;
      color: var(--text-secondary);
      box-shadow: var(--shadow-sm);
      flex-shrink: 0;
      margin-top: 2px;
      white-space: nowrap;
    }

    .container-dot {
      width: 7px; height: 7px;
      border-radius: 50%;
      background: #22c55e;
      box-shadow: 0 0 0 2.5px rgba(34,197,94,0.2);
      flex-shrink: 0;
    }

    /* ── Stats row ── */
    .stats-row {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      margin-bottom: 16px;
    }

    .stat-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 14px 16px;
      box-shadow: var(--shadow-sm);
    }

    .stat-label {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: var(--text-tertiary);
      margin-bottom: 6px;
    }

    .stat-value {
      font-size: 28px;
      font-weight: 700;
      letter-spacing: -0.04em;
      color: var(--text-primary);
      line-height: 1;
    }

    .stat-value.blue { color: var(--accent); }

    .stat-sub {
      font-size: 11.5px;
      color: var(--text-tertiary);
      margin-top: 4px;
      font-weight: 430;
    }

    /* ── Card ── */
    .card {
      background: var(--surface);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-md);
      border: 1px solid var(--border);
      overflow: hidden;
      margin-bottom: 16px;
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 15px 20px 13px;
      border-bottom: 1px solid var(--border);
      background: var(--surface-subtle);
    }

    .card-label {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: var(--text-tertiary);
    }

    /* ── Form ── */
    .input-zone { padding: 18px 18px 16px; }

    form {
      display: flex;
      gap: 10px;
      align-items: center;
    }

    input[name="message"] {
      flex: 1;
      padding: 11px 14px;
      font-family: inherit;
      font-size: 14px;
      font-weight: 450;
      color: var(--text-primary);
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      outline: none;
      transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
      caret-color: var(--accent);
    }

    input[name="message"]::placeholder { color: var(--text-tertiary); font-weight: 400; }

    input[name="message"]:focus {
      border-color: var(--accent);
      background: var(--surface);
      box-shadow: 0 0 0 3px rgba(26,115,232,0.12);
    }

    button[type="submit"] {
      font-family: inherit;
      font-size: 13.5px;
      font-weight: 600;
      border: none;
      border-radius: var(--radius-sm);
      cursor: pointer;
      padding: 11px 18px;
      background: var(--accent);
      color: white;
      box-shadow: 0 1px 4px rgba(26,115,232,0.3);
      transition: background 0.15s, transform 0.1s, box-shadow 0.15s;
      white-space: nowrap;
    }

    button[type="submit"]:hover {
      background: var(--accent-hover);
      box-shadow: 0 2px 10px rgba(26,115,232,0.38);
    }

    button[type="submit"]:active { transform: scale(0.97); }

    /* ── Messages list ── */
    .messages-card {
      background: var(--surface);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-md);
      border: 1px solid var(--border);
      overflow: hidden;
    }

    .messages-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 15px 20px 13px;
      border-bottom: 1px solid var(--border);
      background: var(--surface-subtle);
    }

    .messages-label {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: var(--text-tertiary);
    }

    .msg-count-badge {
      font-size: 11.5px;
      font-weight: 600;
      color: var(--text-tertiary);
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 2px 10px;
    }

    .messages-list { padding: 12px; }

    .empty-state {
      padding: 40px 16px;
      text-align: center;
    }

    .empty-icon { font-size: 32px; margin-bottom: 10px; opacity: 0.5; }

    .empty-text {
      font-size: 14px;
      color: var(--text-tertiary);
      font-weight: 430;
      line-height: 1.6;
    }

    .msg-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 13px 14px;
      margin-bottom: 8px;
      transition: border-color 0.15s, box-shadow 0.15s;
      animation: fadeIn 0.2s ease;
    }

    .msg-card:last-child { margin-bottom: 0; }

    .msg-card:hover {
      border-color: var(--border-strong);
      box-shadow: var(--shadow-sm);
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .msg-text {
      font-size: 14px;
      font-weight: 500;
      color: var(--text-primary);
      line-height: 1.5;
      margin-bottom: 6px;
      word-break: break-word;
    }

    .msg-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .msg-index {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: var(--accent);
      background: rgba(26,115,232,0.08);
      border: 1px solid rgba(26,115,232,0.18);
      border-radius: 20px;
      padding: 2px 8px;
    }

    .msg-date {
      font-size: 11.5px;
      color: var(--text-tertiary);
      font-weight: 430;
    }

    /* ── Footer ── */
    .footer {
      margin-top: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 12px;
      color: var(--text-tertiary);
      font-weight: 450;
    }

    .footer-sep { opacity: 0.35; }

    @media (max-width: 520px) {
      body { padding: 28px 12px 60px; }
      .header-title { font-size: 24px; }
      form { flex-direction: column; }
      button[type="submit"] { width: 100%; }
      .container-badge .cid { display: none; }
    }
  </style>
</head>
<body>
  <div class="wrapper">

    <!-- Topbar -->
    <div class="topbar">
      <div>
        <div class="header-eyebrow"><span class="eyebrow-dot"></span>TP1 · Docker</div>
        <h1 class="header-title">Messages</h1>
        <p class="header-sub">Stockage persistant sur volume</p>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;margin-top:2px">
        <a class="github-link" href="https://github.com/Christ-MVE/TP-FINAL-CONTENEURISATION" target="_blank" rel="noopener noreferrer"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23a11.51 11.51 0 013.003-.404c1.02.005 2.047.138 3.006.404 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.435.375.81 1.096.81 2.21 0 1.595-.015 2.88-.015 3.27 0 .315.21.69.825.57C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12z"/></svg><span>Christ-MVE</span></a>
        <div class="container-badge">
        <span class="container-dot"></span>
        <span>🐳</span>
        <span class="cid">${hostname.substring(0, 12)}</span>
        </div>
      </div>
    </div>

    <!-- Stats -->
    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-label">Messages</div>
        <div class="stat-value blue">${messages.length}</div>
        <div class="stat-sub">stockés sur volume</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Dernier message</div>
        <div class="stat-value" style="font-size:15px; padding-top:4px; color:var(--text-secondary)">
          ${messages.length > 0 ? messages[messages.length - 1].date : '—'}
        </div>
      </div>
    </div>

    <!-- Form card -->
    <div class="card">
      <div class="card-header">
        <span class="card-label">Nouveau message</span>
      </div>
      <div class="input-zone">
        <form method="POST" action="/ajouter">
          <input name="message" placeholder="Écris ton message…" autofocus autocomplete="off" />
          <button type="submit">Envoyer</button>
        </form>
      </div>
    </div>

    <!-- Messages list -->
    <div class="messages-card">
      <div class="messages-header">
        <span class="messages-label">Historique</span>
        <span class="msg-count-badge">${messages.length}</span>
      </div>
      <div class="messages-list">
        ${liste}
      </div>
    </div>

    <!-- Footer -->
    <footer class="footer">
      <span>MVE Christ</span>
      <span class="footer-sep">·</span>
      <a href="https://github.com/Christ-MVE/TP-FINAL-CONTENEURISATION" target="_blank" rel="noopener noreferrer" style="color:var(--text-tertiary);text-decoration:none;display:inline-flex;align-items:center;gap:4px;transition:color 0.15s"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23a11.51 11.51 0 013.003-.404c1.02.005 2.047.138 3.006.404 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.435.375.81 1.096.81 2.21 0 1.595-.015 2.88-.015 3.27 0 .315.21.69.825.57C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12z"/></svg>TP-FINAL-CONTENEURISATION</a>
      <span class="footer-sep">·</span>
      <span>TP1 Docker</span>
      <span class="footer-sep">·</span>
      <span>Node.js · Volume persistant</span>
    </footer>

  </div>
</body>
</html>`);
    return;
  }

  res.writeHead(404);
  res.end("<h1>404</h1>");
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
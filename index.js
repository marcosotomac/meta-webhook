const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

let lastEvent = null;

app.get('/', (_req, res) => {
    res.status(200).send(`<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>Pulse Bridge | Demo oficial</title>
  <style>
    :root {
      color-scheme: dark;
      --bg: #0b0f14;
      --panel: rgba(17, 23, 32, 0.78);
      --panel-strong: #101722;
      --text: #edf2f7;
      --muted: #90a4b8;
      --line: rgba(148, 163, 184, 0.18);
      --accent: #7cf7c0;
      --accent-2: #7aa7ff;
      --warn: #ffd36e;
      --shadow: 0 30px 90px rgba(0, 0, 0, 0.45);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      background:
        radial-gradient(circle at top left, rgba(122, 167, 255, 0.18), transparent 30%),
        radial-gradient(circle at top right, rgba(124, 247, 192, 0.14), transparent 24%),
        linear-gradient(180deg, #0a0d12 0%, #0b0f14 46%, #090c10 100%);
      color: var(--text);
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    .shell {
      max-width: 1120px;
      margin: 0 auto;
      padding: 32px 20px 48px;
    }
    .topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      margin-bottom: 28px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      font-size: 12px;
      color: var(--muted);
    }
    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      box-shadow: 0 0 0 6px rgba(124, 247, 192, 0.08);
    }
    .pill {
      padding: 10px 14px;
      border: 1px solid var(--line);
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.03);
      color: var(--muted);
      font-size: 13px;
    }
    .hero {
      display: grid;
      grid-template-columns: 1.3fr 0.9fr;
      gap: 20px;
      align-items: stretch;
    }
    .card {
      position: relative;
      overflow: hidden;
      background: linear-gradient(180deg, rgba(18, 24, 34, 0.96), rgba(13, 18, 26, 0.94));
      border: 1px solid var(--line);
      border-radius: 28px;
      box-shadow: var(--shadow);
    }
    .hero-main {
      padding: 38px;
      min-height: 420px;
    }
    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 18px;
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 0.16em;
      font-size: 12px;
    }
    h1 {
      margin: 0 0 16px;
      font-family: Georgia, "Times New Roman", serif;
      font-size: clamp(44px, 7vw, 78px);
      line-height: 0.95;
      letter-spacing: -0.04em;
      max-width: 10ch;
    }
    .lede {
      max-width: 58ch;
      color: var(--muted);
      font-size: 17px;
      line-height: 1.7;
      margin-bottom: 28px;
    }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 22px; }
    button, .link {
      appearance: none;
      border: 0;
      border-radius: 999px;
      padding: 14px 18px;
      font: inherit;
      cursor: pointer;
      text-decoration: none;
      transition: transform .2s ease, background .2s ease, border-color .2s ease;
    }
    .primary {
      background: linear-gradient(135deg, var(--accent), #a5ffd8);
      color: #04110b;
      font-weight: 700;
    }
    .secondary {
      background: rgba(255, 255, 255, 0.03);
      color: var(--text);
      border: 1px solid var(--line);
    }
    button:hover, .link:hover { transform: translateY(-1px); }
    .meta {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
    }
    .metric {
      padding: 16px;
      border: 1px solid var(--line);
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.03);
    }
    .metric strong { display: block; font-size: 20px; margin-bottom: 4px; }
    .metric span { color: var(--muted); font-size: 13px; }
    .side {
      display: grid;
      gap: 20px;
    }
    .panel {
      padding: 22px;
      border-radius: 24px;
      border: 1px solid var(--line);
      background: rgba(255, 255, 255, 0.03);
    }
    .panel h2 {
      margin: 0 0 10px;
      font-size: 18px;
      letter-spacing: -0.02em;
    }
    .panel p, .panel li { color: var(--muted); line-height: 1.6; }
    .panel ul { margin: 12px 0 0; padding-left: 18px; }
    .codebox {
      margin-top: 12px;
      padding: 14px;
      border-radius: 18px;
      background: #071016;
      border: 1px solid rgba(124, 247, 192, 0.18);
      color: #b5ffd9;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 13px;
      white-space: pre-wrap;
      word-break: break-word;
      min-height: 110px;
    }
    .footer {
      margin-top: 20px;
      color: var(--muted);
      font-size: 13px;
      text-align: center;
    }
    @media (max-width: 900px) {
      .hero { grid-template-columns: 1fr; }
      .meta { grid-template-columns: 1fr; }
      .topbar { flex-direction: column; align-items: flex-start; }
      .hero-main { padding: 28px; }
    }
  </style>
</head>
<body>
  <div class="shell">
    <div class="topbar">
      <div class="brand"><span class="dot"></span> Pulse Bridge · Business messaging MVP</div>
      <div class="pill">Webhook: /webhook · Status: live</div>
    </div>

    <section class="hero">
      <div class="card hero-main">
        <div class="eyebrow">Business messaging demo</div>
        <h1>Atención automática para contactos entrantes.</h1>
        <p class="lede">Este MVP muestra un flujo realista: verificación del webhook, recepción de eventos y respuesta trazable. Está diseñado para revisión de Meta con un propósito claro y coherente.</p>
        <div class="actions">
          <button class="primary" id="simulateBtn">Simular evento</button>
          <a class="link secondary" href="/privacy" target="_blank" rel="noreferrer">Política de privacidad</a>
        </div>
        <div class="meta">
          <div class="metric"><strong id="eventCount">0</strong><span>eventos simulados</span></div>
          <div class="metric"><strong>200 OK</strong><span>respuesta esperada del webhook</span></div>
          <div class="metric"><strong>HTTPS</strong><span>callback público vía túnel</span></div>
        </div>
      </div>

      <div class="side">
        <div class="panel">
          <h2>Qué revisa Meta</h2>
          <p>Que exista una experiencia funcional, con finalidad concreta, sin pedir datos innecesarios y con una política pública accesible.</p>
          <ul>
            <li>Verificación del webhook con `hub.challenge`.</li>
            <li>Recepción de eventos `POST`.</li>
            <li>Política de privacidad y uso responsable.</li>
          </ul>
        </div>
        <div class="panel">
          <h2>Último evento</h2>
          <div class="codebox" id="lastEventBox">Aún no hay eventos. Pulsa "Simular evento" para generar uno.</div>
        </div>
      </div>
    </section>

    <div class="footer">Callback URL: /webhook · Verify Token: mi_token_secreto_2024 · No se recolectan datos sensibles</div>
  </div>

  <script>
    const lastEventBox = document.getElementById('lastEventBox');
    const eventCount = document.getElementById('eventCount');
    const simulateBtn = document.getElementById('simulateBtn');

    async function refreshStatus() {
      const res = await fetch('/status');
      const data = await res.json();
      eventCount.textContent = data.eventCount;
      lastEventBox.textContent = data.lastEvent ? JSON.stringify(data.lastEvent, null, 2) : 'Aún no hay eventos. Pulsa "Simular evento" para generar uno.';
    }

    simulateBtn.addEventListener('click', async () => {
      simulateBtn.disabled = true;
      simulateBtn.textContent = 'Enviando...';
      await fetch('/demo/simulate', { method: 'POST' });
      await refreshStatus();
      simulateBtn.disabled = false;
      simulateBtn.textContent = 'Simular evento';
    });

    refreshStatus();
    setInterval(refreshStatus, 4000);
  </script>
</body>
</html>`);
});

app.get('/status', (_req, res) => {
    res.json({
        ok: true,
        eventCount: lastEvent ? 1 : 0,
        lastEvent,
    });
});

app.get('/privacy', (_req, res) => {
    res.status(200).send(`<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Política de privacidad</title>
  <style>
    body { margin: 0; font-family: system-ui, sans-serif; background: #0b0f14; color: #edf2f7; }
    main { max-width: 760px; margin: 0 auto; padding: 40px 20px; line-height: 1.7; }
    h1 { font-size: 40px; margin-bottom: 16px; }
    p, li { color: #b7c4d4; }
    a { color: #7cf7c0; }
  </style>
</head>
<body>
  <main>
    <h1>Política de Privacidad</h1>
    <p>Pulse Bridge es un MVP de mensajería que utiliza los webhooks de Meta para recibir eventos entrantes y demostrar un flujo de atención automatizada.</p>
    <p>No almacenamos contraseñas, números de tarjeta, ni datos sensibles. Solo procesamos la información necesaria para mostrar la demo y depurar el webhook.</p>
    <ul>
      <li>Datos procesados: eventos técnicos del webhook.</li>
      <li>Finalidad: verificación y demostración de integración con Meta.</li>
      <li>Retención: temporal, solo para pruebas y revisión.</li>
      <li>Contacto: reemplaza este texto por tu correo de soporte.</li>
    </ul>
    <p><a href="/">Volver al prototipo</a></p>
  </main>
</body>
</html>`);
});

// 1. Este es el token que inventamos. Debe coincidir con el que pongas en el panel de Meta.
const VERIFY_TOKEN = "mi_token_secreto_2024";

// 2. Endpoint para VERIFICAR el Webhook (Meta hace una petición GET aquí)
app.get('/webhook', (req, res) => {
    let mode = req.query['hub.mode'];
    let token = req.query['hub.verify_token'];
    let challenge = req.query['hub.challenge'];

    console.log('Verificacion webhook:', { mode, token, challenge });

    if (mode && token) {
        if (mode === 'subscribe' && String(token).trim() === VERIFY_TOKEN) {
            console.log('WEBHOOK VERIFICADO CORRECTAMENTE por Meta \u2705');
            return res.status(200).send(challenge);
        } else {
            console.log('Fallo la verificación. Token incorrecto. \u274c');
            return res.sendStatus(403);
        }
    } else {
        return res.status(400).send('Faltan parámetros de verificación');
    }
});

// 3. Endpoint para RECIBIR los mensajes (Meta hace una petición POST aquí)
app.post('/webhook', (req, res) => {
    let body = req.body;

    console.log('\n--- \uD83D\uDCE9 NUEVO MENSAJE RECIBIDO DE META ---');
    console.log(JSON.stringify(body, null, 2));

    lastEvent = body;

    // Es muy importante responder siempre con 200 OK para que Meta sepa que lo recibimos
    res.sendStatus(200);
});

app.post('/demo/simulate', (_req, res) => {
    lastEvent = {
        source: 'prototype',
        type: 'message',
        receivedAt: new Date().toISOString(),
        text: 'Evento simulado para revisión de Meta',
    };

    console.log('\n--- \uD83D\uDE80 EVENTO DEMO SIMULADO ---');
    console.log(JSON.stringify(lastEvent, null, 2));

    res.json({ ok: true, lastEvent });
});

// 4. Iniciamos el servidor en el puerto 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\uD83D\uDE80 Servidor webhook escuchando en el puerto ${PORT}`);
    console.log(`\uD83D\uDD11 Tu Verify Token es: ${VERIFY_TOKEN}`);
});

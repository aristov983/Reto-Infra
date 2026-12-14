// ============================================================================
//  app/server.js · Página de mantenimiento de Pan Comido
// ----------------------------------------------------------------------------
//  La publica el equipo de DevOps en pan-comido.up.railway.app mientras la
//  aplicación de desarrollo no se puede desplegar. Node puro, sin dependencias.
//
//  Rutas:
//    GET /        → página "estamos en el horno" (HTML)
//    GET /health  → estado en JSON: versión publicada y si la base responde
//    cualquier otra ruta → 503 (la API real todavía no está publicada)
//
//  Además de avisar, demuestra que la infraestructura funciona: el servicio de
//  Railway arranca, recibe tráfico y llega a Postgres por la red privada.
// ============================================================================

const http = require('http');
const net = require('net');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 3000;
const inicio = Date.now();

// El pipeline de deploy escribe el commit en app/version.txt antes de subir.
// En local o en el CI no existe: entonces la versión es "local".
function leerVersion() {
  try {
    return fs.readFileSync(path.join(__dirname, 'version.txt'), 'utf8').trim() || 'local';
  } catch {
    return 'local';
  }
}
const VERSION = leerVersion();

function log(nivel, msg) {
  const linea = `${new Date().toISOString()} [${nivel}] ${msg}`;
  nivel === 'ERROR' ? console.error(linea) : console.log(linea);
}

// ¿La base responde? Solo abrimos una conexión TCP a PGHOST:PGPORT (las
// mismas variables que usa la API real). No necesita usuario ni contraseña,
// y no lee ni escribe nada.
function chequearBase(timeoutMs = 2000) {
  const host = process.env.PGHOST;
  const port = Number(process.env.PGPORT) || 5432;
  if (!host) return Promise.resolve({ estado: 'sin configurar' });
  return new Promise((resolve) => {
    const t0 = Date.now();
    const sock = net.connect({ host, port });
    const fin = (estado) => { sock.destroy(); resolve({ estado, ms: Date.now() - t0 }); };
    sock.setTimeout(timeoutMs, () => fin('no responde'));
    sock.once('connect', () => fin('alcanzable'));
    sock.once('error', () => fin('no responde'));
  });
}

function escapar(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function pagina(base) {
  const baseOk = base.estado === 'alcanzable';
  const fila = (icono, titulo, detalle, clase) =>
    `<li class="${clase}"><span class="i">${icono}</span><div><b>${titulo}</b><small>${detalle}</small></div></li>`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Pan Comido · En el horno</title>
<style>
  :root{--pan:#b4652a;--miga:#fbf4ea;--tinta:#2d2418;--gris:#7a6e60;--ok:#2f8f4e;--esp:#c58a12;--borde:#eadcc8}
  *{box-sizing:border-box;margin:0}
  body{min-height:100vh;display:grid;place-items:center;padding:24px;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:radial-gradient(900px 500px at 80% 10%,#f6e4cc,transparent),var(--miga);color:var(--tinta)}
  main{max-width:620px;width:100%;background:#fff;border:1px solid var(--borde);border-radius:20px;padding:40px 36px;box-shadow:0 20px 50px rgba(120,80,30,.12)}
  .pan{font-size:56px;line-height:1;animation:sube 2.4s ease-in-out infinite}
  @keyframes sube{50%{transform:translateY(-6px)}}
  @media (prefers-reduced-motion:reduce){.pan{animation:none}}
  .marca{margin-top:14px;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--pan)}
  h1{margin-top:6px;font-size:34px;line-height:1.15}
  p.lead{margin-top:12px;color:var(--gris);font-size:17px;line-height:1.55}
  ul{list-style:none;padding:0;margin-top:26px;display:grid;gap:10px}
  li{display:flex;gap:14px;align-items:center;border:1px solid var(--borde);border-radius:12px;padding:12px 16px}
  li .i{font-size:22px}
  li b{display:block;font-size:15px}
  li small{display:block;color:var(--gris);font-size:13px;margin-top:2px}
  li.ok{border-left:4px solid var(--ok)} li.esp{border-left:4px solid var(--esp)}
  footer{margin-top:26px;font-size:12px;color:var(--gris);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
  code{font-family:ui-monospace,"JetBrains Mono",Consolas,monospace}
</style>
</head>
<body>
<main>
  <div class="pan" aria-hidden="true">🥖</div>
  <div class="marca">Pan Comido · Pedidos</div>
  <h1>Estamos en el horno</h1>
  <p class="lead">El sistema de pedidos todavía se está terminando. La infraestructura ya está lista y, en cuanto la aplicación pase todos los controles, se va a publicar en esta misma dirección.</p>
  <ul>
    ${fila('✅', 'Servidor en línea', 'El servicio responde desde Railway', 'ok')}
    ${baseOk
      ? fila('✅', 'Base de datos alcanzable', `Postgres responde por la red privada (${base.ms} ms)`, 'ok')
      : fila('⏳', 'Base de datos', `Estado: ${escapar(base.estado)}`, 'esp')}
    ${fila('✅', 'Pipeline de CI/CD activo', 'Cada cambio pasa por controles de seguridad, tests y compilación', 'ok')}
    ${fila('⏳', 'Aplicación', 'En desarrollo: se publica sola cuando pase el pipeline', 'esp')}
  </ul>
  <footer><span>Página de mantenimiento · equipo de DevOps</span><span>versión <code>${escapar(VERSION.slice(0, 7))}</code></span></footer>
</main>
</body>
</html>`;
}

function enviar(res, codigo, tipo, cuerpo, extra = {}) {
  res.writeHead(codigo, {
    'Content-Type': tipo,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    // Marca para el smoke de pan-comido: si después de desplegar la app real
    // todavía ve este encabezado, el deploy no reemplazó a esta página.
    'X-Pan-Comido-Mantenimiento': '1',
    ...extra,
  });
  res.end(cuerpo);
}

const server = http.createServer(async (req, res) => {
  const ruta = new URL(req.url, 'http://x').pathname;
  log('INFO', `${req.method} ${ruta}`);

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return enviar(res, 405, 'application/json', JSON.stringify({ error: 'método no permitido' }) + '\n', { Allow: 'GET, HEAD' });
  }

  if (ruta === '/health') {
    const base = await chequearBase();
    return enviar(res, 200, 'application/json', JSON.stringify({
      status: 'ok',
      app: 'pan-comido-mantenimiento',
      version: VERSION,
      uptime: Math.round((Date.now() - inicio) / 1000),
      base,
    }, null, 2) + '\n');
  }

  if (ruta === '/') {
    const base = await chequearBase();
    return enviar(res, 200, 'text/html; charset=utf-8', pagina(base));
  }

  // Cualquier otra ruta es de la API real, que todavía no está publicada.
  // 503 + Retry-After: "servicio no disponible por ahora", no "no existe".
  return enviar(res, 503, 'application/json', JSON.stringify({
    error: 'Pan Comido está en mantenimiento: la API todavía no está publicada.',
  }) + '\n', { 'Retry-After': '3600' });
});

// Exportamos el servidor para los tests; solo escuchamos si se ejecuta directo.
if (require.main === module) {
  server.listen(PORT, '0.0.0.0', () =>
    log('INFO', `Mantenimiento escuchando en el puerto ${PORT} (versión ${VERSION})`));

  // Railway manda SIGTERM al reemplazar el contenedor: cerramos prolijamente.
  const apagar = (senal) => {
    log('INFO', `${senal} recibido, cerrando...`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 5000).unref();
  };
  process.on('SIGTERM', () => apagar('SIGTERM'));
  process.on('SIGINT', () => apagar('SIGINT'));
}

module.exports = { server, chequearBase };

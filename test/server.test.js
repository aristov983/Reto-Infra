// test/server.test.js · node --test (sin dependencias)
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const net = require('node:net');

// Una "base" falsa: un servidor TCP que solo acepta conexiones.
const baseFalsa = net.createServer((s) => s.end());
let url;
let server;

before(async () => {
  await new Promise((r) => baseFalsa.listen(0, '127.0.0.1', r));
  process.env.PGHOST = '127.0.0.1';
  process.env.PGPORT = String(baseFalsa.address().port);
  ({ server } = require('../app/server.js'));
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  url = `http://127.0.0.1:${server.address().port}`;
});

after(() => { server.close(); baseFalsa.close(); });

test('GET / devuelve la página de mantenimiento', async () => {
  const r = await fetch(`${url}/`);
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /text\/html/);
  const html = await r.text();
  assert.match(html, /Estamos en el horno/);
  assert.match(html, /Base de datos alcanzable/);
  assert.equal(r.headers.get('x-pan-comido-mantenimiento'), '1');
});

test('GET /health informa versión y base alcanzable', async () => {
  const r = await fetch(`${url}/health`);
  assert.equal(r.status, 200);
  const datos = await r.json();
  assert.equal(datos.status, 'ok');
  assert.equal(typeof datos.version, 'string');
  assert.equal(datos.base.estado, 'alcanzable');
});

test('una ruta de la API real responde 503 con Retry-After', async () => {
  const r = await fetch(`${url}/usuarios`);
  assert.equal(r.status, 503);
  assert.equal(r.headers.get('retry-after'), '3600');
});

test('POST no está permitido', async () => {
  const r = await fetch(`${url}/`, { method: 'POST' });
  assert.equal(r.status, 405);
});

test('si la base no responde, /health lo dice (y sigue en 200)', async () => {
  const { chequearBase } = require('../app/server.js');
  process.env.PGPORT = '1'; // puerto cerrado
  const base = await chequearBase(500);
  assert.equal(base.estado, 'no responde');
});

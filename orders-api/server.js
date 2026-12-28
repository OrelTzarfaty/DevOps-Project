const logger = require('pino')();

const http = require('node:http');

const port = process.env.PORT || 3000;

const { Pool } = require('pg');

// קורא לבד את PGHOST, PGUSER, PGPASSWORD ו-PGDATABASE מהסביבה
const pool = new Pool();
// בלי זה, ניתוק מה-db עלול להפיל את כל השרת
pool.on('error', (err) => logger.error(err, 'db connection lost'));
const server = http.createServer(async (req, res) => {
  // שורת log לכל בקשה
  logger.info({ method: req.method, url: req.url }, 'request');

  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;

  } else if (req.method === 'GET' && req.url === '/orders') {
    try {
      const result = await pool.query('SELECT id, item FROM orders ORDER BY id');
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result.rows));
    } catch (err) {
      logger.error(err, 'query failed');
      res.writeHead(503, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'database unavailable' }));
      }
    return;
    
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

server.listen(port, () => logger.info({ port }, 'listening'));
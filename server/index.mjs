import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { app } from './app.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT || 3001);

const distPath = path.join(rootDir, 'dist');
app.use(express.static(distPath));
app.get('/{*splat}', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) next();
  });
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Brandi Print API & Studio Engine listening on http://127.0.0.1:${PORT}`);
});

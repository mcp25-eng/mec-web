// Çevrimiçi yönetim servisini Cloudflare'e kurar veya günceller.
// Kullanım: node tools/yonetim-kur.mjs
// İlk kurulumda GITHUB_TOKEN ortam değişkeni gerekir (yalnızca bu depoya yazabilen ince ayarlı anahtar).
import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const CFG = path.join(ROOT, 'admin', 'worker', 'wrangler.toml');
const W = process.env.WRANGLER ? [process.execPath, process.env.WRANGLER] : ['npx', '--yes', 'wrangler@4'];
const wr = (args, input) => {
  const r = spawnSync(W[0], [...W.slice(1), ...args], { cwd: path.dirname(CFG), input, encoding: 'utf8', shell: W[0] === 'npx' && process.platform === 'win32' });
  return { ok: r.status === 0, out: (r.stdout || '') + (r.stderr || ''), stdout: r.stdout || '' };
};
const must = (r, what) => { if (!r.ok) { console.error(`${what} başarısız:\n${r.out}`); process.exit(1); } return r.out; };

const token = process.env.GITHUB_TOKEN;
if (token) {
  const r = await fetch('https://api.github.com/repos/mcp25-eng/mec-web', { headers: { authorization: `Bearer ${token}`, 'user-agent': 'mec-yonetim' } });
  if (!r.ok) { console.error(`GitHub anahtarı geçersiz (${r.status}).`); process.exit(1); }
}

const dep = must(wr(['deploy']), 'Yükleme');
const url = (dep.match(/https:\/\/[\w.-]+\.workers\.dev/) || [])[0];
if (!url) { console.error('Servis adresi bulunamadı:\n' + dep); process.exit(1); }

const listed = wr(['secret', 'list', '--format', 'json']);
must(listed, 'Gizli değer listesi');
const have = new Set(JSON.parse(listed.stdout.slice(listed.stdout.indexOf('['))).map((s) => s.name));
const secrets = {};
let code = '';
if (token) secrets.GITHUB_TOKEN = token;
else if (!have.has('GITHUB_TOKEN')) { console.error('GITHUB_TOKEN ortam değişkeni gerekli.'); process.exit(1); }
if (!have.has('SECRET')) secrets.SECRET = crypto.randomBytes(32).toString('hex');
if (!have.has('SETUP_CODE')) secrets.SETUP_CODE = code = crypto.randomBytes(9).toString('base64url');
if (Object.keys(secrets).length) must(wr(['secret', 'bulk'], JSON.stringify(secrets)), 'Gizli değer kaydı');

const conf = path.join(ROOT, 'src', 'config.mjs');
fs.writeFileSync(conf, fs.readFileSync(conf, 'utf8').replace(/process\.env\.ADMIN_API \|\| '[^']*'/, `process.env.ADMIN_API || '${url}'`));
console.log(`Servis hazır: ${url}`);
if (code) console.log(`Kurulum kodu: ${code}`);

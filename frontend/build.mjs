// Baut das komplette Frontend (Panel + Karte) in eine einzige Datei,
// die die Integration unter /plan3d_static/plan3d.js ausliefert.
import * as esbuild from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const watch = process.argv.includes('--watch');

const options = {
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'esm',
  target: 'es2021',
  minify: !watch,
  sourcemap: false,
  legalComments: 'none',
  outfile: '../custom_components/plan3d/frontend/plan3d.js',
  loader: { '.woff2': 'dataurl' },
  define: { __PLAN3D_VERSION__: JSON.stringify(process.env.npm_package_version || 'dev') },
  logLevel: 'info',
};

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
} else {
  await esbuild.build(options);
  // vorkomprimierte Fassung: aiohttp liefert sie automatisch an Browser mit gzip aus
  const out = options.outfile;
  const gz = gzipSync(readFileSync(out), { level: 9 });
  writeFileSync(`${out}.gz`, gz);
  console.log(`  ${out}.gz  ${(gz.length / 1024).toFixed(1)}kb`);
}

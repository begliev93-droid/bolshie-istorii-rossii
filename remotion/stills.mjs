// node stills.mjs 44 224 ...  → out/stills/f<N>.jpg (один бандл на все кадры)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const COMP = process.env.COMP || 'Banya01';
const frames = process.argv.slice(2).map(Number);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public')});
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const comp = await selectComposition({serveUrl, id: COMP, inputProps: {lang: 'ru', muted: true}, browserExecutable});
for (const f of frames) {
  await renderStill({composition: comp, serveUrl, frame: f, output: `out/stills/f${f}.jpg`, imageFormat: 'jpeg', jpegQuality: 80, inputProps: {lang: 'ru', muted: true}, browserExecutable, scale: 0.5,
    onBrowserLog: (l) => { if (l.type === 'warning' || l.type === 'error') console.log('[browser]', l.text); }});
  console.log('ok', f);
}

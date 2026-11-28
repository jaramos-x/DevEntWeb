import fs from 'node:fs/promises';
import path from 'node:path';
const { chromium } = await import('file:///C:/Program%20Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1119-907-0_26.1119.907.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright/index.mjs');
const root=process.cwd();
const out=path.join(root,'.codex-build','screens');
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1});
await page.goto('file:///'+root.replaceAll('\\','/')+'/index.html',{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
await page.waitForTimeout(5000);
await page.screenshot({path:path.join(out,'home.png')});
for (const [name,selector] of [['destinos','#destinos'],['paquetes','#paquetes'],['contacto','#contacto'],['nosotros','#nosotros'],['consejos','#blog']]) {
 const el=page.locator(selector); await el.evaluate(e=>window.scrollTo(0, e.getBoundingClientRect().top+window.scrollY-82)); await page.waitForTimeout(500);
 await page.screenshot({path:path.join(out,`${name}.png`)});
}
const hero=page.locator('.hero-photo'); await hero.screenshot({path:path.join(out,'hero-photo.png')});
await browser.close();
console.log(out);


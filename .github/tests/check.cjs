const assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),path=require('node:path');
const {chromium}=require(process.env.PW_LIB||'playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH||undefined,headless:true});
 const url=file=>process.env.SITE_URL?new URL(file,process.env.SITE_URL).href:pathToFileURL(path.resolve(file)).href;
 for(const [width,ru] of [[390,true],[1440,false],[320,true]]){
 const p=await browser.newPage({viewport:{width,height:844},locale:ru?'ru-RU':'en-US',reducedMotion:'reduce'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
 await p.route('**/*',r=>r.request().method()==='GET'&&['file:','https:'].includes(new URL(r.request().url()).protocol)&&['','0mrcraft0.github.io'].includes(new URL(r.request().url()).hostname)?r.continue():r.abort());
 const l=s=>p.locator(s).first(),click=s=>l(s).click(),text=s=>l(s).innerText();
 await p.goto(url('index.html'),{timeout:30000});
 assert.equal(await l('html').getAttribute('lang'),ru?'ru':'en');
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal scroll '+width);
 await click('.hero-actions a');
 await p.goto(url('projects.html'));
 await click('.screenshot-trigger');
 await p.keyboard.press('Escape');for(const key of ['nexus','velocity','travel','cyber','food']){await p.goto(url(key+'.html'));assert.equal(await p.locator('.case-card').count(),1);assert.ok((await l('.try-case').getAttribute('href')).includes('try='));assert.equal(await p.locator('video').count(),1)}
 assert.deepEqual(errors,[]);console.log(width,'OK');
 await p.close();
 }
 await browser.close()
})().catch(e=>{console.error(e);process.exit(1)});

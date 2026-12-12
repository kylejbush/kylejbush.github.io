const {chromium}=require('playwright');
const AxeBuilder=require('@axe-core/playwright').default;
const fs=require('fs');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const slugs=fs.readdirSync('_projects').filter(x=>x.endsWith('.md')).map(x=>x.slice(0,-3));
 const pages=['/','/portfolio/',...slugs.map(x=>'/projects/'+x+'/')];
 fs.mkdirSync('screenshots',{recursive:true});
 for(const width of [1440,768,390]){
  const context=await browser.newContext({viewport:{width,height:1000}});
  const page=await context.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+': '+r.status())});
  for(const route of pages){
   const response=await page.goto('http://127.0.0.1:4000'+route);
   if(response.status()!==200)throw Error(route);
   if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Overflow '+width+' '+route);
   if(await page.locator('h1').count()!==1)throw Error('Missing heading '+route);
   const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
   if(audit.violations.length)throw Error(JSON.stringify({route,width,violations:audit.violations}));
   await page.locator("main img[src]").evaluateAll(images=>Promise.all(images.map(img=>{img.loading="eager";return img.decode()})));
   await page.screenshot({path:'screenshots/'+width+'-'+(route==='/'?'home':route.replaceAll('/','-'))+'.png',fullPage:true});
  }
  await page.goto('http://127.0.0.1:4000/');
  if(await page.getByRole('heading',{name:/^(Engineering experience|Technical skills)$/i}).count())throw Error('Redundant homepage sections');
  const expectedPdf=fs.readFileSync('assets/documents/resume.pdf');
  const response=await context.request.get('http://127.0.0.1:4000/assets/documents/resume.pdf');
  if(response.status()!==200 || !response.headers()['content-type'].includes('application/pdf') || !(await response.body()).equals(expectedPdf))throw Error('Resume bytes or content type');
  for(const link of [page.locator('nav a').filter({hasText:'Resume'}),page.getByRole('link',{name:'View Resume',exact:false})]){
   if(await link.getAttribute('href')!=='/assets/documents/resume.pdf'||await link.getAttribute('target')!=='_blank')throw Error('Resume link configuration');
   const requestPromise=context.waitForEvent('request',r=>r.url()==='http://127.0.0.1:4000/assets/documents/resume.pdf');
   const popupPromise=page.waitForEvent('popup');
   await link.click();
   const popup=await popupPromise;
   await requestPromise;
   await popup.close();
  }
  const featured=page.locator('.featured .project-card>a');
  if(await featured.count()!==2)throw Error('Expected two featured projects');
  for(const card of await featured.all()){
   const href=await card.getAttribute('href');
   await card.click();
   if(new URL(page.url()).pathname!==href)throw Error('Featured project destination');
   await page.getByRole('link',{name:'Home',exact:true}).click();
  }
  await page.getByRole('link',{name:'View All Projects'}).click();
  if(!page.url().endsWith('/portfolio/'))throw Error('All projects CTA');
  await page.getByRole('link',{name:'Home',exact:true}).click();
  await page.getByRole('link',{name:'View Project Portfolio'}).click();
  if(!page.url().endsWith('/portfolio/'))throw Error('Portfolio CTA');
  const cards=page.locator('.project-card>a');
  if(await cards.count()!==slugs.length)throw Error('Project count');
  for(let i=0;i<slugs.length;i++){await cards.nth(i).click();await page.locator('.portfolio-return').click()}
  await page.getByRole('link',{name:'Home',exact:true}).click();
  if(errors.length)throw Error(errors.join('\n'));
  await context.close();
 }
 for(const width of [1440,390]){
  const context=await browser.newContext({viewport:{width:1400,height:1000}});
  const sheet=await context.newPage();
  const shots=fs.readdirSync('screenshots').filter(x=>x.startsWith(width+'-'));
  await sheet.setContent('<html><head><style>body{margin:0;background:#ccd4dc;font:16px Arial}.grid{display:grid;grid-template-columns:repeat(4,350px);align-items:start}figure{margin:0;padding:8px}img{width:334px;height:auto}figcaption{padding:8px;background:white}</style></head><body><div class="grid">'+shots.map(name=>'<figure><figcaption>'+name+'</figcaption><img src="data:image/png;base64,'+fs.readFileSync('screenshots/'+name).toString('base64')+'"></figure>').join('')+'</div></body></html>');
  await sheet.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
  const montage=await sheet.screenshot({type:'jpeg',quality:55,fullPage:true});
  fs.writeFileSync('screenshots/review-'+width+'.jpg',montage);
  console.log('REVIEW_IMAGE_'+width+'='+montage.toString('base64'));
  await context.close();
 }
 await browser.close();
 console.log('PASS: browser navigation, all project cards, desktop/tablet/mobile overflow, and WCAG automated audits');
})().catch(e=>{console.error(e);process.exit(1)});

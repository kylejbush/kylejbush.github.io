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
   await page.screenshot({path:'screenshots/'+width+'-'+(route==='/'?'home':route.replaceAll('/','-'))+'.png',fullPage:true});
  }
  await page.goto('http://127.0.0.1:4000/');
  await page.getByRole('link',{name:'Explore project portfolio'}).click();
  if(!page.url().endsWith('/portfolio/'))throw Error('Portfolio CTA');
  const cards=page.locator('.project-card>a');
  if(await cards.count()!==slugs.length)throw Error('Project count');
  for(let i=0;i<slugs.length;i++){await cards.nth(i).click();await page.getByRole('link',{name:'Return to Project Portfolio'}).click()}
  await page.getByRole('link',{name:'Home',exact:true}).click();
  if(errors.length)throw Error(errors.join('\n'));
  await context.close();
 }
 await browser.close();
 console.log('PASS: browser navigation, all project cards, desktop/tablet/mobile overflow, and WCAG automated audits');
})().catch(e=>{console.error(e);process.exit(1)});

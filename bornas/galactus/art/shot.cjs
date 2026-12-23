// render an html/svg file to png: node shot.cjs in.html out.png [w h]
const {chromium}=require('playwright');
(async()=>{const [,,i,o,w='1920',h='1080']=process.argv;const b=await chromium.launch();
const p=await b.newPage({viewport:{width:+w,height:+h}});await p.goto('file://'+i);await p.waitForTimeout(200);
await p.screenshot({path:o});await b.close()})();

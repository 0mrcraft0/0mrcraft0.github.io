(()=>{
 const projects=['nexus','velocity','travel','cyber','food'];
 function track(name,title){
  if(!window.goatcounter||typeof window.goatcounter.count!=='function')return;
  try{window.goatcounter.count({path:'portfolio/'+name,title,event:true})}catch{}
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a');if(!a)return;
  if(a.matches('a[href^="https://0mrcraft0.github.io/"]')){const href=a.getAttribute('href')||'',name=projects.find(n=>href.toLowerCase().includes(n));if(name)track('demo/'+name,'Demo: '+name)}
  else if(a.matches('.project-link,.case-read')){const name=projects.find(n=>(a.getAttribute('href')||'').includes(n+'.html'));if(name)track('case/'+name,'Case: '+name)}
 });
 document.addEventListener('portfolio:contact-success',()=>track('contact/success','Contact form accepted'));
})();
// Offline use, and how to put the app on the home screen or desktop.
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(console.error);
{const box=document.getElementById('get'),installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 if(!installed&&ios){box.textContent='To install: open this page in Safari, tap Share, then Add to Home Screen.';box.hidden=false}
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();const b=document.createElement('button');b.className='btn';b.textContent='Install as an app';b.onclick=async()=>{b.disabled=true;e.prompt();await e.userChoice;box.hidden=true};box.replaceChildren(b);box.hidden=false});
 addEventListener('appinstalled',()=>{box.hidden=true})}

/* Independent game install UI. No play, scoring, or saved-data mutations. */
(() => {
 const button=document.getElementById('install-app'), dialog=document.getElementById('pwa-help'),
       message=document.getElementById('pwa-instructions'), close=document.getElementById('pwa-close');
 if(!button || !dialog) return;
 const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 let pending=null;
 button.hidden=standalone();
 window.addEventListener('beforeinstallprompt',event=>{event.preventDefault(); pending=event; button.hidden=standalone();});
 window.addEventListener('appinstalled',()=>{pending=null;button.hidden=true;if(dialog.open)dialog.close();});
 const mode=window.matchMedia('(display-mode: standalone)');
 if(mode.addEventListener) mode.addEventListener('change',()=>{button.hidden=standalone();});
 function showHelp(){
  const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
  const android=/Android/i.test(navigator.userAgent);
  if(ios) message.textContent='On iPhone or iPad, open this game in Safari. Tap Share, then Add to Home Screen, and confirm. If you opened it inside another app, first choose Open in Safari.';
  else if(android) message.textContent='Open this game in Chrome. Tap the three-dot browser menu, then Install app or Add to Home screen. If you opened it inside another app, choose Open in browser first.';
  else message.textContent='In Chrome or Edge, use the install icon in the address bar, or the browser menu’s Install app option. If your browser has no install option, try Chrome or Edge.';
  if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
 }
 button.addEventListener('click',async()=>{
   if(standalone())return;
   if(!pending&&typeof navigator.install==='function'){
    try{await navigator.install();button.hidden=true;return}catch(error){if(error?.name==='AbortError')return;showHelp();return}
   }
   if(!pending){showHelp();return}
   const event=pending; pending=null;
   try{await event.prompt();const choice=await event.userChoice;if(choice?.outcome==='accepted')button.hidden=true;}catch(_){showHelp()}
 });
 close.addEventListener('click',()=>{if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open')});
 // Prevent game-wide key shortcuts while an install control/help dialog has focus.
 for(const target of [button,dialog]) for(const event of ['keydown','keyup']) target.addEventListener(event,ev=>ev.stopPropagation());
 dialog.addEventListener('close',()=>{if(!button.hidden)button.blur()});
})();

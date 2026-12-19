(()=>{
 const button=document.getElementById('email-copy');
 const status=document.getElementById('copy-status');
 if(!button||!status)return;
 let resetTimer;
 function fallbackCopy(text){
  const field=document.createElement('textarea');
  field.value=text;field.readOnly=true;
  field.style.position='fixed';field.style.left='-9999px';
  document.body.appendChild(field);field.select();
  const copied=document.execCommand('copy');field.remove();button.focus();
  if(!copied)throw new Error('Copy unavailable');
 }
 button.addEventListener('click',async()=>{
  const email=button.dataset.email;
  try{
   try{
    if(!navigator.clipboard?.writeText)throw new Error('Use fallback');
    await navigator.clipboard.writeText(email);
   }catch(_){fallbackCopy(email)}
   status.textContent='Email copied';button.title='Email copied';
  }catch(_){status.textContent=email;button.title=email}
  clearTimeout(resetTimer);
  resetTimer=setTimeout(()=>{status.textContent='';button.title='Copy email'},2000);
 });
})();

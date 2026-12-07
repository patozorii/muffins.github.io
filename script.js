document.querySelectorAll('.edition').forEach(card => {
 const form=card.querySelector('form'), status=card.querySelector('.status'), area=card.querySelector('textarea'), unlocked=card.querySelector('.unlocked'), submit=form.querySelector('button');
 form.addEventListener('submit', async event => {
  event.preventDefault();
  if(form.querySelector('input').value.trim().toLowerCase() !== 'illit'){status.textContent='Incorrect password. Try again!';return;}
  submit.disabled=true; status.textContent='Loading layout…';
  try { const response=await fetch(form.dataset.file); if(!response.ok) throw new Error('Load failed'); area.value=await response.text(); if(!area.value.trim().startsWith('<table')) throw new Error('Invalid layout'); unlocked.hidden=false; form.hidden=true; status.textContent='Unlocked! Your layout is ready to copy.'; }
  catch(error){status.textContent='Could not load the code. Please try again.';} finally{submit.disabled=false;}
 });
 function selectCode(){card.querySelector('details').open=true;area.focus();area.select();area.setSelectionRange(0,area.value.length);}
 card.querySelector('.select').addEventListener('click',()=>{selectCode();status.textContent='Code selected. Use your device’s Copy command.';});
 card.querySelector('.copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(area.value);status.textContent='Copied! Ready to paste into Quotev. ♡';}catch(error){selectCode();status.textContent='Automatic copying is unavailable. Use your device’s Copy command.';}});
});
(() => {
 const byId=id=>document.getElementById(id);
 const form=byId('request'), actions=byId('booking-actions'), button=byId('booking-continue');
 const status=byId('status'), popup=byId('contact-methods'), selectedGroup=byId('selected-method');
 const send=byId('booking-send'), arrow=byId('change-method'), selectedIcon=byId('selected-icon'), selectedLabel=byId('selected-label');
 const preview=byId('request-preview'), messageBox=byId('prepared-message'), copyStatus=byId('copy-status');
 const recipient='riyadrahadulislam3@gmail.com';
 const labels={linkedin:'LinkedIn',gmail:'Gmail',twitter:'Twitter / X',whatsapp:'WhatsApp'};
 const options=Object.keys(labels).map(id=>byId('method-'+id));
 let selected=null, links={};

 function hidePopup(restoreFocus=false){
   popup.hidden=true;
   button.setAttribute('aria-expanded','false');
   arrow.setAttribute('aria-expanded','false');
   if(restoreFocus)(selected?arrow:button).focus();
 }
 function reset(){
   hidePopup();
   selected=null;links={};
   messageBox.value='';
   preview.open=false;preview.hidden=true;
   copyStatus.textContent='';status.textContent='';
   selectedGroup.hidden=true;button.hidden=false;
   send.removeAttribute('href');
   options.forEach(o=>o.setAttribute('aria-pressed','false'));
 }
 function prepare(){
   const name=byId('name').value.trim(), date=byId('date').value, time=byId('time').value, topic=byId('topic').value.trim();
   status.textContent='';
   if(!name||name.length>80||!/[\p{L}]/u.test(name)||topic.length<5||topic.length>500||!/[\p{L}\p{N}]/u.test(topic)){
     status.textContent='Enter a valid name and a meaningful topic (at least 5 characters).';return false;
   }
   const timestamp=Date.parse(date+'T'+time+':00+06:00');
   if(!Number.isFinite(timestamp)||timestamp<=Date.now()){
     status.textContent='Choose a valid future date and time in Bangladesh.';return false;
   }
   const message='Hello Rahadul, I would like to request a meeting.\nName: '+name+'\nPreferred date: '+date+'\nPreferred time: '+time+' (Bangladesh, UTC+6)\nTopic: '+topic+'\nPlease let me know if you are available.';
   messageBox.value=message;
   const params=new URLSearchParams({view:'cm',fs:'1',to:recipient,su:'Meeting request from '+name,body:message});
   links={
     linkedin:'https://www.linkedin.com/in/rahadul231/',
     gmail:'https://mail.google.com/mail/?'+params.toString(),
     twitter:'https://x.com/rahadul231',
     whatsapp:'https://wa.me/8801883370975?text='+encodeURIComponent(message)
   };
   return true;
 }
 function showPopup(){
   popup.hidden=false;
   popup.dataset.placement='above';
   popup.style.maxHeight='';
   const rect=actions.getBoundingClientRect();
   const above=rect.top-14, below=window.innerHeight-rect.bottom-14;
   if(popup.offsetHeight>above&&below>above)popup.dataset.placement='below';
   popup.style.maxHeight=Math.max(96,Math.min(260,popup.dataset.placement==='above'?above:below))+'px';
   (selected?arrow:button).setAttribute('aria-expanded','true');
   (selected?byId('method-'+selected):options[0]).focus({preventScroll:true});
 }
 function selectMethod(id){
   if(!links[id])return;
   selected=id;
   const option=byId('method-'+id);
   options.forEach(o=>o.setAttribute('aria-pressed',String(o===option)));
   selectedIcon.className='method-'+id;
   selectedIcon.replaceChildren(option.querySelector('.method-icon').cloneNode(true));
   selectedLabel.textContent='Continue with '+labels[id];
   send.href=links[id];
   send.setAttribute('aria-label','Continue with '+labels[id]);
   selectedGroup.hidden=false;
   button.hidden=true;
   preview.hidden=!(id==='linkedin'||id==='twitter');
   preview.open=false;copyStatus.textContent='';
   hidePopup();
   send.focus({preventScroll:true});
 }
 button.disabled=false;
 form.addEventListener('input',reset);
 form.addEventListener('submit',event=>{
   event.preventDefault();
   if(!prepare()){resetSelectionOnly();return;}
   if(selected){send.href=links[selected];send.click();return;}
   if(!popup.hidden){hidePopup(true);return;}
   showPopup();
 });
 function resetSelectionOnly(){
   hidePopup();
   selected=null;links={};
   selectedGroup.hidden=true;button.hidden=false;
   send.removeAttribute('href');
   preview.hidden=true;messageBox.value='';copyStatus.textContent='';
   options.forEach(o=>o.setAttribute('aria-pressed','false'));
 }
 arrow.addEventListener('click',()=>{
   if(!popup.hidden){hidePopup(true);return;}
   if(!prepare()){resetSelectionOnly();button.focus();return;}
   showPopup();
 });
 for(const o of options)o.addEventListener('click',()=>selectMethod(o.dataset.method));
 document.addEventListener('click',event=>{if(!popup.hidden&&!actions.contains(event.target))hidePopup();});
 document.addEventListener('keydown',event=>{
   if(popup.hidden)return;
   if(event.key==='Escape'){event.preventDefault();hidePopup(true);return;}
   if(!popup.contains(document.activeElement))return;
   const current=options.indexOf(document.activeElement);
   const next=event.key==='ArrowDown'?(current+1)%options.length:event.key==='ArrowUp'?(current+options.length-1)%options.length:event.key==='Home'?0:event.key==='End'?options.length-1:null;
   if(next!==null){event.preventDefault();options[next].focus();}
 });
 actions.addEventListener('focusout',event=>{if(!popup.hidden&&event.relatedTarget&&!actions.contains(event.relatedTarget))hidePopup();});
 async function copyMessage(forProfile=false){
   if(!messageBox.value)return;
   try{
     if(!navigator.clipboard)throw new Error('Clipboard unavailable');
     await navigator.clipboard.writeText(messageBox.value);
     copyStatus.textContent=forProfile?'Message copied. Paste it into a private message on the profile.':'Meeting request copied.';
   }catch(error){
     preview.hidden=false;preview.open=true;
     messageBox.focus();messageBox.select();
     copyStatus.textContent='Select and copy the prepared message manually, then paste it into your message.';
   }
 }
 byId('copy-message').addEventListener('click',()=>copyMessage());
 send.addEventListener('click',event=>{
   if(!selected||!prepare()){event.preventDefault();resetSelectionOnly();button.focus();return;}
   send.href=links[selected];
   if(selected==='linkedin'||selected==='twitter')copyMessage(true);
 });
})();

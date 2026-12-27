(() => {
 const form=document.getElementById('request');
 const button=document.getElementById('booking-continue');
 const status=document.getElementById('status');
 const methods=document.getElementById('contact-methods');
 const title=document.getElementById('method-title');
 const preview=document.getElementById('request-preview');
 const messageBox=document.getElementById('prepared-message');
 const copyStatus=document.getElementById('copy-status');
 const gmail=document.getElementById('method-gmail');
 const whatsapp=document.getElementById('method-whatsapp');
 const recipient='riyadrahadulislam3@gmail.com';

 const clearMethods=()=>{
   methods.hidden=true;
   button.setAttribute('aria-expanded','false');
   messageBox.value='';
   gmail.removeAttribute('href');
   whatsapp.removeAttribute('href');
   preview.open=false;
   copyStatus.textContent='';
   status.textContent='';
 };
 button.disabled=false;
 form.addEventListener('input',clearMethods);
 form.addEventListener('submit',event=>{
   event.preventDefault();
   clearMethods();
   const name=document.getElementById('name').value.trim();
   const date=document.getElementById('date').value;
   const time=document.getElementById('time').value;
   const topic=document.getElementById('topic').value.trim();
   if(!name||name.length>80||!/[\p{L}]/u.test(name)||topic.length<5||topic.length>500||!/[\p{L}\p{N}]/u.test(topic)){
     status.textContent='Enter a valid name and a meaningful topic (at least 5 characters).';
     return;
   }
   const timestamp=Date.parse(date+'T'+time+':00+06:00');
   if(!Number.isFinite(timestamp)||timestamp<=Date.now()){
     status.textContent='Choose a valid future date and time in Bangladesh.';
     return;
   }
   const message='Hello Rahadul, I would like to request a meeting.\nName: '+name+'\nPreferred date: '+date+'\nPreferred time: '+time+' (Bangladesh, UTC+6)\nTopic: '+topic+'\nPlease let me know if you are available.';
   messageBox.value=message;
   const params=new URLSearchParams({view:'cm',fs:'1',to:recipient,su:'Meeting request from '+name,body:message});
   gmail.href='https://mail.google.com/mail/?'+params.toString();
   whatsapp.href='https://wa.me/8801883370975?text='+encodeURIComponent(message);
   methods.hidden=false;
   button.setAttribute('aria-expanded','true');
   title.focus();
 });

 async function copyMessage(forProfile=false){
   if(!messageBox.value)return;
   try{
     if(!navigator.clipboard)throw new Error('Clipboard unavailable');
     await navigator.clipboard.writeText(messageBox.value);
     copyStatus.textContent=forProfile?'Message copied. Paste it into a private message on the profile.':'Meeting request copied.';
   }catch(error){
     preview.open=true;
     messageBox.focus();
     messageBox.select();
     copyStatus.textContent='Select and copy the prepared message manually, then paste it into your message.';
   }
 }
 document.getElementById('copy-message').addEventListener('click',()=>copyMessage());
 for(const id of ['method-linkedin','method-twitter']){
   document.getElementById(id).addEventListener('click',()=>copyMessage(true));
 }
})();

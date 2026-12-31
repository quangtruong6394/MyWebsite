{
// Request form: prepares the text, the visitor sends it
$('chips').innerHTML=S.map(([k,n])=>`<label><input type="checkbox" id="s-${k}" value="${n}">${tr(n)}</label>`).join('');
// To receive requests by email, paste your Formspree form ID between the quotes (the last part of https://formspree.io/f/XXXXXXXX).
// While it is empty, visitors send the request from their own email app.
const FORM_ID='';
const colon=document.documentElement.lang==='fr'?'\u00a0: ':': ';
if(FORM_ID)$('go').textContent=tr('Send request');
const byHand=(t,why)=>{$('state').textContent=why;$('text').textContent=t;
 $('open').href=$('mail').href+'?subject='+encodeURIComponent(tr('Project request'))+'&body='+encodeURIComponent(t);
 $('copy').textContent=tr('Copy text');$('out').hidden=false;$('out').focus()};
$('form').onsubmit=async e=>{e.preventDefault();
 const v=i=>$(i).value.trim(),k=[...document.querySelectorAll('#chips :checked')].map(x=>x.value);
 const t=[`${tr('Name')}${colon}${v('name')}`,v('company')&&`${tr('Company')}${colon}${v('company')}`,`${tr('Reply to')}${colon}${v('reply')}`,`${tr('Services')}${colon}${k.map(tr).join(', ')||tr('Not sure yet')}`,v('more')&&'\n'+v('more')].filter(Boolean).join('\n');
 $('out').hidden=$('sent').hidden=true;
 if(!FORM_ID)return byHand(t,tr('Ready, but not sent yet. Open it in your email app, or copy it.'));
 const data={_subject:'Project request from '+v('name'),name:v('name'),company:v('company'),contact:v('reply'),services:k.join(', ')||'Not sure yet',language:document.documentElement.lang,message:v('more'),_gotcha:$('gotcha').value};
 if(/^\S+@\S+\.\S+$/.test(v('reply')))data.email=v('reply');
 $('go').disabled=true;$('go').textContent=tr('Sending…');
 try{const r=await fetch('https://formspree.io/f/'+FORM_ID,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(20000)});
  if(!r.ok)throw 0;$('form').reset();$('sent').hidden=false;$('sent').focus()}
 catch{byHand(t,tr('We could not confirm that your request was sent. Please send it from your email app, or copy it.'))}
 $('go').disabled=false;$('go').textContent=tr('Send request')};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('text').textContent);$('copy').textContent=tr('Copied')}catch{$('copy').textContent=tr('Select the text to copy')}};
// A link such as contact.html#pos or #restaurants arrives with those services chosen
const sets={'adult-daycare':'web sec it','restaurant-website':'web','sushi-website':'web','pos-website':'web pos','adult-daycare-website':'web',restaurants:'pos web net',retail:'pos web sec',offices:'it cloud sec',clinics:'web pos sec',warehouses:'net data sec'};
const choose=()=>{const hash=location.hash.slice(1);let found=false;
 for(const k of(sets[hash]||hash).split(' ')){const e=$('s-'+k);if(e)e.checked=found=true}
 if(hash.endsWith('-website')&&sets[hash]&&!$('more').value)$('more').value=tr('I’m interested in')+colon+tr({pos:'POS website',restaurant:'Restaurant website',sushi:'Sushi website','adult-daycare':'Adult daycare website'}[hash.slice(0,-8)]);
 return found};
choose();
addEventListener('hashchange',()=>{if(choose())$('form').scrollIntoView()});
}

// Shared by every page: helper, service list, phone menu
const $=i=>document.getElementById(i);
// Wording in the page's language (fr/words.js and vi/words.js); English when there is none
const tr=s=>(self.W||{})[s]||s;
const S=[['web','Websites and apps','Sites, online stores and mobile apps your customers reach from anywhere.'],['pos','POS and payments','Checkout, card readers, receipts and stock at the counter.'],['net','Networks and Wi-Fi','Cabling, access points and separate staff and guest networks.'],['sec','Security','Cameras and door access, plus protection for accounts, email and devices.'],['cloud','Cloud and backup','Email, files and servers moved online, with copies you can restore.'],['it','Managed IT','Computers set up, updated and supported by one help desk.'],['ai','AI and automation','Assistants that answer common questions and take over repeat tasks.'],['data','Data and dashboards','Sales, stock and staffing on one live screen.']];
$('mob').onclick=e=>{if(e.target.closest('div a'))$('mob').open=false};
// Dropdown menus: open on hover, or with the arrow button by touch and keyboard
for(const s of document.querySelectorAll('.sub')){const b=s.querySelector('button'),set=o=>{s.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.onclick=()=>set(!s.classList.contains('open'));
document.addEventListener('click',e=>{if(!s.contains(e.target)||e.target.closest('.drop a'))set(false)});
s.addEventListener('focusout',e=>{if(e.relatedTarget&&!s.contains(e.relatedTarget))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&s.classList.contains('open')){set(false);b.focus()}})}
// Changing language keeps the same place on the page
for(const a of document.querySelectorAll('.lang a'))a.addEventListener('click',()=>{a.hash=location.hash});
// Phone menu: fold each group open or closed
for(const b of document.querySelectorAll('.mrow button'))b.onclick=()=>{const g=b.parentElement.nextElementSibling;g.hidden=!g.hidden;b.setAttribute('aria-expanded',!g.hidden)};

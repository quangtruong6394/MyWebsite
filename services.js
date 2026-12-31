{
// Services and Industries: light the systems for the section in view
const all=[...document.querySelectorAll('article')];
const find=()=>{const y=innerHeight*.45;let a=all[0];for(const e of all)if(e.getBoundingClientRect().top<y)a=e;lightHouse(a.dataset.lit||a.id)};
addEventListener('scroll',find,{passive:true});addEventListener('resize',find);find();
$('house').onclick=e=>{const g=e.target.closest('[data-g]');if(!g)return;const a=$(g.dataset.g);a?a.scrollIntoView():location.href='services.html#'+g.dataset.g};
}

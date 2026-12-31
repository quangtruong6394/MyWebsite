// Industry pages: light this business's systems; a click opens the matching service
lightHouse($('house').dataset.lit);
$('house').onclick=e=>{const g=e.target.closest('[data-g]');if(g)location.href='services.html#'+g.dataset.g};

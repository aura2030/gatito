const $=s=>document.querySelector(s);
const slug=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const cardId=n=>"personagem-"+slug(n);
const esc=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const characterCode=c=>c.code==null?"":'<span class="character-code">#'+esc(c.code)+'</span>';
const byName=new Map(characters.map(c=>[c.name,c]));
const arcsById=new Map(playlists.map(p=>[p.id,p]));
function visual(c){return c.portrait?{src:c.portrait,label:"",kind:"portrait"}:c.referencePortrait?{src:c.referencePortrait,label:"",kind:"reference"}:c.scene?{src:c.scene,label:"",kind:"reference"}:{src:null,label:"",kind:"missing"};}
function art(c,dialog=false){const v=visual(c);const alt=v.kind==="portrait"?"Retrato individual de "+c.name:"Imagem de "+c.name;return v.src?`<img src="${esc(v.src)}" alt="${esc(alt)}" loading="lazy" onerror="this.hidden=true;this.parentNode.insertAdjacentHTML('beforeend','<span class=initial>${esc(c.name[0])}</span>')">`:`<span class="initial">${esc(c.name[0])}</span>`;}
let activeFilter="all",castExpanded=false;
const CAST_PREVIEW=12;
const mainCast=["Gatito","Kael","Kuro","Yoru","Lian"];
const rank=c=>c.unnamed?100:mainCast.includes(c.name)?mainCast.indexOf(c.name):10;
const ordered=[...characters].sort((a,b)=>rank(a)-rank(b)||a.name.localeCompare(b.name,"pt-BR"));
const galleryIcon='<svg class="gallery-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="1.6"/><path d="m3.5 16 4-4 3.5 3.5 4-5 5.5 6"/></svg>';
function renderCast(){
 const rawQuery=$("#search").value.trim();
 const query=slug(rawQuery);
 const codeQuery=rawQuery.match(/^#?\s*(\d+)$/);
 const filtered=ordered.filter(c=>(codeQuery?c.code===Number(codeQuery[1]):!query||slug([c.name,c.code,c.type,c.category,c.origem,c.nacionalidade,c.funcao,c.associated.join(" "),c.arcs.map(a=>arcsById.get(a).title).join(" ")].join(" ")).includes(query))&&(activeFilter==="all"||activeFilter==="arc"&&(c.arcs.length||c.chapterRefs.length)||activeFilter==="baby"&&c.role==="Filhote"||activeFilter==="human"&&c.type==="Humano"||activeFilter==="pet"&&c.type!=="Humano"));
 const compact=activeFilter==="all"&&!query&&!codeQuery;
 const shown=compact&&!castExpanded?filtered.slice(0,CAST_PREVIEW):filtered;
 $("#cast-more").hidden=!compact;$("#cast-more").textContent=castExpanded?"Mostrar menos":"Ver todos os "+filtered.length+" personagens";$("#cast-more").setAttribute("aria-expanded",castExpanded);
 $("#cast-grid").innerHTML=shown.map(c=>`<article class="character" id="${cardId(c.name)}" style="--card-color:${c.color}" tabindex="-1"><div class="card-art ${visual(c).kind}">${art(c)}</div><div class="card-content"><h3>${esc(c.name)} ${characterCode(c)}</h3><p class="type">${esc(c.type)}</p><div class="association">${c.spoiler?"História com spoilers":c.relationships.length?esc(c.relationships[0][1]+": "+c.relationships[0][0]):c.associated.length?"Em capítulos com "+esc(c.associated.slice(0,2).join(", ")):esc(c.funcao||c.category||c.role)}</div><div class="card-actions"><button class="card-btn" data-open="${esc(c.name)}">Ver ficha</button><button class="gallery-btn" data-gallery="${esc(c.name)}" aria-label="Abrir galeria de ${esc(c.name)}">${galleryIcon}<span>Galeria</span></button></div></div></article>`).join("");
 $("#results-count").textContent=filtered.length+" "+(filtered.length===1?"ficha":"fichas");$("#empty-state").hidden=filtered.length>0;
 document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openProfile(b.dataset.open)));
 document.querySelectorAll("[data-gallery]").forEach(b=>b.addEventListener("click",()=>openGallery(b.dataset.gallery)));
}
function selectFilter(value){activeFilter=value;document.querySelectorAll("[data-filter]").forEach(b=>{b.classList.toggle("active",b.dataset.filter===value);b.setAttribute("aria-pressed",b.dataset.filter===value?"true":"false")});renderCast()}
function goToCharacter(name){if(!byName.has(name))return;hideTip();$("#search").value="";castExpanded=true;selectFilter("all");let el=document.getElementById(cardId(name));if(!el)return;document.querySelectorAll(".highlighted").forEach(x=>x.classList.remove("highlighted"));el.classList.add("highlighted");el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});el.focus({preventScroll:true});history.replaceState(null,"","#"+cardId(name));setTimeout(()=>el.classList.remove("highlighted"),3000)}
function profileGallery(c){
 const items=c.gallery||[];
 return `<details class="profile-gallery"><summary>Galeria <span class="profile-gallery-count">(${items.length})</span></summary>${items.length?`<div class="profile-gallery-grid">${items.map((item,i)=>`<button type="button" class="profile-gallery-item" data-profile-gallery-index="${i}" aria-label="Abrir imagem: ${esc(item.label)}"><img src="${esc(item.src)}" alt="" loading="lazy"><span>${esc(item.label)}</span></button>`).join("")}</div>`:'<p class="profile-gallery-empty">Galeria sem imagens.</p>'}</details>`;
}
function profileMeta(c){
 const field=(label,value)=>value!==undefined&&value!==null&&value!==""?`<div><small>${esc(label)}</small>${esc(value)}</div>`:"";
 return field("Espécie",c.type)+field("Origem",c.origem)+field("Nacionalidade",c.nacionalidade)+field("Função",c.funcao)+(c.category===c.funcao?"":field("Categoria",c.category))+field("Papel",c.spoiler?"Ver história com spoilers":c.role)+field("Idade",c.age);
}
function openProfile(name){
 const c=byName.get(name);if(!c)return;hideTip();
 const arcs=c.arcs.map(id=>arcsById.get(id));
 const related=(n,label=n)=>`<a href="#${cardId(n)}" data-related="${esc(n)}">${esc(label)}</a>`;
 const observed=c.associated.filter(n=>!c.relationships.some(r=>r[0]===n));
 const narrative=`${c.description?"<p>"+esc(c.description)+"</p>":""}${c.relationships.length?'<h3>Vínculos</h3><div class="relation-list">'+c.relationships.map(([n,label])=>`<div>${related(n)} <span>${esc(label)}</span></div>`).join("")+'</div>':""}`;
 $("#dialog-body").innerHTML=`<div class="dialog-art ${visual(c).kind}" style="--card-color:${c.color}">${art(c,true)}</div><div class="dialog-body"><h2>${esc(c.name)} ${characterCode(c)}</h2><div class="detail-meta">${profileMeta(c)}</div>${c.spoiler?`<details class="spoiler"><summary>Revelar história (spoilers)</summary>${narrative}<p><b>Papel:</b> ${esc(c.role)}</p></details>`:narrative}${c.appearance?"<h3>Aparência</h3><p>"+esc(c.appearance)+"</p>":""}${observed.length?"<h3>Contracena com</h3><div class='related-links'>"+observed.map(n=>related(n)).join("")+"</div>":""}${arcs.length?"<h3>Playlists oficiais</h3><div class='related-links'>"+arcs.map(a=>`<a href="${a.url}" target="_blank" rel="noopener">${esc(a.title)} · ${a.count} vídeos</a>`).join("")+"</div>":""}${c.chapterRefs.length?"<h3>Episódios</h3><div class='related-links'>"+c.chapterRefs.map(e=>`<a href="${e.url}" target="_blank" rel="noopener">${e.number?"EP "+e.number+" · ":""}${esc(e.title)}</a>`).join("")+"</div>":""}${profileGallery(c)}</div>`;
 document.querySelectorAll("[data-profile-gallery-index]").forEach(b=>b.addEventListener("click",()=>openGallery(c.name,Number(b.dataset.profileGalleryIndex))));
 document.querySelectorAll("[data-related]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();$("#detail-dialog").close();goToCharacter(a.dataset.related)}));$("#detail-dialog").showModal()
}
const galleryDialog=$("#gallery-dialog");
let galleryCharacter=null,galleryIndex=0;
function openGallery(name,index=0){
 const c=byName.get(name);if(!c)return;hideTip();galleryCharacter=c;galleryIndex=Math.max(0,Math.min(index,(c.gallery||[]).length-1));renderGallery();if(!galleryDialog.open)galleryDialog.showModal();
}
function renderGallery(){
 const c=galleryCharacter,items=c.gallery||[];
 $("#gallery-title").innerHTML="Galeria de "+esc(c.name)+" "+characterCode(c);
 $("#gallery-count").textContent=items.length?items.length+(items.length===1?" imagem":" imagens"):"";
 if(!items.length){$("#gallery-body").innerHTML='<div class="gallery-empty">'+galleryIcon+'<h3>'+esc(c.name)+'</h3><p>Galeria sem imagens.</p></div>';return}
 const e=items[galleryIndex];
 const label=e.kind==="official"?"Card oficial":e.kind==="frame"?"Cena":e.kind==="thumbnail"?"Capa de vídeo":"Imagem do acervo";
 $("#gallery-body").innerHTML=`<div class="gallery-stage" style="--gallery-color:${c.color}"><img src="${esc(e.src)}" alt="${esc(e.label)}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><p hidden>Imagem indisponível.</p>${items.length>1?'<button class="gallery-nav previous" aria-label="Imagem anterior">‹</button><button class="gallery-nav next" aria-label="Próxima imagem">›</button>':""}</div><div class="gallery-caption"><div><span class="gallery-kind">${label} · ${galleryIndex+1} de ${items.length}</span><h3>${esc(e.label)}</h3><p>${esc(e.note||"")}</p></div>${e.url?'<a class="secondary" href="'+esc(e.url)+'" target="_blank" rel="noopener">Ver publicação</a>':""}</div>${items.length>1?'<div class="gallery-strip">'+items.map((item,i)=>`<button class="gallery-thumb ${i===galleryIndex?"selected":""}" data-gallery-index="${i}" data-kind="${esc(item.kind)}" aria-label="${esc(item.label)}" aria-pressed="${i===galleryIndex}"><img src="${esc(item.src)}" alt="" loading="lazy"></button>`).join("")+'</div>':""}`;
 $(".gallery-nav.previous")?.addEventListener("click",()=>changeGallery(-1));$(".gallery-nav.next")?.addEventListener("click",()=>changeGallery(1));
 document.querySelectorAll("[data-gallery-index]").forEach(b=>b.addEventListener("click",()=>{galleryIndex=Number(b.dataset.galleryIndex);renderGallery();document.querySelector('[data-gallery-index="'+galleryIndex+'"]')?.focus()}));
}
function changeGallery(d){const n=galleryCharacter?.gallery.length;if(!n)return;galleryIndex=(galleryIndex+d+n)%n;renderGallery();$(d<0?".gallery-nav.previous":".gallery-nav.next")?.focus()}
$("#close-gallery").addEventListener("click",()=>galleryDialog.close());
galleryDialog.addEventListener("click",e=>{if(e.target===galleryDialog)galleryDialog.close()});
galleryDialog.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();changeGallery(e.key==="ArrowLeft"?-1:1)}});
const tip=$("#char-tooltip");
function showTip(el,event){const c=byName.get(el.dataset.character);if(!c)return;const v=visual(c),src=v.src;tip.innerHTML=`<div class="tip-art ${v.kind}" style="--tip-color:${c.color}">${src?`<img src="${esc(src)}" alt="" onerror="this.hidden=true;this.parentNode.insertAdjacentHTML('beforeend','<span>${esc(c.name[0])}</span>')">`:`<span>${esc(c.name[0])}</span>`}</div><div class="tip-info"><b>${esc(c.name)} ${characterCode(c)}</b><small>${esc(c.type)}</small></div>`;tip.setAttribute("aria-hidden","false");tip.classList.add("show");let r=el.getBoundingClientRect();let left=Math.max(8,Math.min(innerWidth-233,r.left));let top=r.bottom+9;if(top+tip.offsetHeight>innerHeight-8)top=Math.max(8,r.top-tip.offsetHeight-9);tip.style.left=left+"px";tip.style.top=top+"px"}
function hideTip(){tip.classList.remove("show");tip.setAttribute("aria-hidden","true")}
document.querySelectorAll("[data-character]").forEach(a=>{a.href="#"+cardId(a.dataset.character);a.setAttribute("aria-label",a.dataset.character+" — ver ficha do personagem");a.addEventListener("mouseenter",()=>showTip(a));a.addEventListener("mouseleave",hideTip);a.addEventListener("focus",()=>showTip(a));a.addEventListener("blur",hideTip);a.addEventListener("click",e=>{e.preventDefault();goToCharacter(a.dataset.character)})});
window.addEventListener("scroll",hideTip,{passive:true});
$("#search").addEventListener("input",renderCast);document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>selectFilter(b.dataset.filter)));
$("#close-dialog").addEventListener("click",()=>$("#detail-dialog").close());$("#detail-dialog").addEventListener("click",e=>{if(e.target===$("#detail-dialog"))$("#detail-dialog").close()});
let currentTheme="dark";try{currentTheme=localStorage.getItem("gatito-theme")||"dark"}catch{}function setTheme(t){document.documentElement.dataset.theme=t;$("#theme-toggle").innerHTML=t==="dark"?'☀ <span>Modo claro</span>':'☾ <span>Modo escuro</span>';try{localStorage.setItem("gatito-theme",t)}catch{}}setTheme(currentTheme);$("#theme-toggle").addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));
$("#character-count").textContent=characters.length;
$("#arc-grid").innerHTML=playlists.map(p=>`<a class="arc" href="${p.url}" target="_blank" rel="noopener"><img src="${p.thumb}" alt="" loading="lazy"><div><h3>${esc(p.title)}</h3><small>${p.count} ${p.count===1?"vídeo":"vídeos"} · YouTube</small></div></a>`).join("");
$("#timeline").innerHTML=episodes.map(e=>`<article class="episode"><span class="ep">EP ${e.number} · ${esc(e.arc)}</span><a target="_blank" rel="noopener" href="https://www.youtube.com/shorts/${e.video}">${esc(e.title)}</a><p>${esc(e.note)}</p></article>`).join("");
$("#observations").innerHTML=observations.map(o=>`<article class="observation"><a target="_blank" rel="noopener" href="https://www.youtube.com/shorts/${o.video}">${esc(o.title)}</a><p>${esc(o.text)}</p></article>`).join("");
$("#highlights").innerHTML=highlights.map(([n,id])=>`<a href="https://www.instagram.com/stories/highlights/${id}/" target="_blank" rel="noopener">${esc(n)}</a>`).join("");
$("#story-index").innerHTML=[...document.querySelectorAll(".chapter")].map(d=>{const t=d.querySelector("h3").textContent;d.id=slug(t);return `<a href="#${d.id}">${esc(t)}</a>`}).join("");
document.querySelectorAll("#story-index a").forEach(l=>l.addEventListener("click",()=>{document.querySelector(l.getAttribute("href")).open=true}));
$("#cast-more").addEventListener("click",()=>{castExpanded=!castExpanded;renderCast();if(!castExpanded)$("#elenco").scrollIntoView()});
let arcsExpanded=false;
function renderArcMore(){document.querySelectorAll("#arc-grid .arc").forEach((x,i)=>x.hidden=!arcsExpanded&&i>=9);$("#arc-more").textContent=arcsExpanded?"Mostrar menos":"Ver as "+playlists.length+" playlists";$("#arc-more").setAttribute("aria-expanded",arcsExpanded)}
renderArcMore();$("#arc-more").addEventListener("click",()=>{arcsExpanded=!arcsExpanded;renderArcMore();if(!arcsExpanded)$("#arcos").scrollIntoView()});
selectFilter("all");
if(location.hash.startsWith("#personagem-")){const c=characters.find(c=>"#"+cardId(c.name)===location.hash);if(c)setTimeout(()=>goToCharacter(c.name),150)}

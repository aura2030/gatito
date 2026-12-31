const $=s=>document.querySelector(s);
const slug=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const cardId=n=>"personagem-"+slug(n);
const esc=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const characterCode=c=>c.code==null?"":'<span class="character-code">#'+esc(c.code)+'</span>';
const byName=new Map(characters.map(c=>[c.name,c]));
const arcsById=new Map(playlists.map(p=>[p.id,p]));
function visual(c){return c.portrait?{src:c.portrait,label:"Retrato individual",kind:"portrait"}:c.referencePortrait?{src:c.referencePortrait,label:"Imagem de referência",kind:"reference"}:c.scene?{src:c.scene,label:c.visualLabel||"Cena da história",kind:"reference"}:{src:null,label:"Retrato em preparação",kind:"missing"};}
function art(c,dialog=false){const v=visual(c);const alt=v.kind==="portrait"?"Retrato individual de "+c.name:"Referência visual associada a "+c.name;return v.src?`<img src="${esc(v.src)}" alt="${esc(alt)}" loading="lazy" onerror="this.hidden=true;this.parentNode.insertAdjacentHTML('beforeend','<span class=initial>${esc(c.name[0])}</span>')">${!dialog&&v.kind==="reference"?'<span class="visual-label">'+esc(v.label)+'</span>':""}`:`<span class="initial">${esc(c.name[0])}</span>${dialog?"":'<span class="visual-label">Retrato em preparação</span>'}`;}
let activeFilter="all";
const mainCast=["Gatito","Kael","Kuro","Yoru","Lian"];
const rank=c=>c.unnamed?100:mainCast.includes(c.name)?mainCast.indexOf(c.name):10;
const ordered=[...characters].sort((a,b)=>rank(a)-rank(b)||a.name.localeCompare(b.name,"pt-BR"));
const galleryIcon='<svg class="gallery-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="1.6"/><path d="m3.5 16 4-4 3.5 3.5 4-5 5.5 6"/></svg>';
function renderCast(){
 const rawQuery=$("#search").value.trim();
 const query=slug(rawQuery);
 const codeQuery=rawQuery.match(/^#?\s*(\d+)$/);
 const filtered=ordered.filter(c=>(codeQuery?c.code===Number(codeQuery[1]):!query||slug([c.name,c.code,c.type,c.category,c.origem,c.nacionalidade,c.funcao,c.associated.join(" "),c.arcs.map(a=>arcsById.get(a).title).join(" ")].join(" ")).includes(query))&&(activeFilter==="all"||activeFilter==="profile"&&!c.type.includes("confirmar")||activeFilter==="arc"&&(c.arcs.length||c.chapterRefs.length)||activeFilter==="baby"&&c.role==="Filhote"||activeFilter==="human"&&c.type==="Humano"||activeFilter==="pet"&&c.type!=="Humano"));
 $("#cast-grid").innerHTML=filtered.map(c=>`<article class="character" id="${cardId(c.name)}" style="--card-color:${c.color}" tabindex="-1"><div class="card-art ${visual(c).kind}">${art(c)}</div><div class="card-content"><h3>${esc(c.name)} ${characterCode(c)}</h3><p class="type">${esc(c.type)}</p><div class="association">${c.spoiler?"História com spoilers":c.relationships.length?esc(c.relationships[0][1]+": "+c.relationships[0][0]):c.associated.length?"Em capítulos com "+esc(c.associated.slice(0,2).join(", ")):c.officialOnly?esc(c.funcao):c.role!=="Personagem"?esc(c.role):"Ficha a complementar"}</div><div class="card-actions"><button class="card-btn" data-open="${esc(c.name)}">Ver ficha</button><button class="gallery-btn" data-gallery="${esc(c.name)}" aria-label="Abrir galeria de ${esc(c.name)}">${galleryIcon}<span>Galeria</span></button></div></div></article>`).join("");
 $("#results-count").textContent=filtered.length+" "+(filtered.length===1?"ficha":"fichas");$("#empty-state").hidden=filtered.length>0;
 document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openProfile(b.dataset.open)));
 document.querySelectorAll("[data-gallery]").forEach(b=>b.addEventListener("click",()=>openGallery(b.dataset.gallery)));
}
function selectFilter(value){activeFilter=value;document.querySelectorAll("[data-filter]").forEach(b=>{b.classList.toggle("active",b.dataset.filter===value);b.setAttribute("aria-pressed",b.dataset.filter===value?"true":"false")});renderCast()}
function goToCharacter(name){if(!byName.has(name))return;hideTip();$("#search").value="";selectFilter("all");let el=document.getElementById(cardId(name));if(!el)return;document.querySelectorAll(".highlighted").forEach(x=>x.classList.remove("highlighted"));el.classList.add("highlighted");el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});el.focus({preventScroll:true});history.replaceState(null,"","#"+cardId(name));setTimeout(()=>el.classList.remove("highlighted"),3000)}
function profileGallery(c){
 const items=c.gallery||[];
 return `<details class="profile-gallery"><summary>Galeria <span class="profile-gallery-count">(${items.length})</span></summary>${items.length?`<div class="profile-gallery-grid">${items.map((item,i)=>`<button type="button" class="profile-gallery-item" data-profile-gallery-index="${i}" aria-label="Abrir imagem: ${esc(item.label)}"><img src="${esc(item.src)}" alt="" loading="lazy"><span>${esc(item.label)}</span></button>`).join("")}</div>`:'<p class="profile-gallery-empty">Ainda não há referência visual identificada.</p>'}</details>`;
}
function profileMeta(c){
 const field=(label,value)=>value!==undefined&&value!==null&&value!==""?`<div><small>${esc(label)}</small>${esc(value)}</div>`:"";
 return field("Espécie",c.type)+field("Origem",c.origem)+field("Nacionalidade",c.nacionalidade)+field("Função",c.funcao)+(c.officialOnly?"":(c.category===c.funcao?"":field("Categoria",c.category))+field("Papel",c.spoiler?"Ver história com spoilers":c.role)+field("Idade",c.age));
}
function openProfile(name){
 const c=byName.get(name);if(!c)return;hideTip();
 const arcs=c.arcs.map(id=>arcsById.get(id));
 const related=(n,label=n)=>`<a href="#${cardId(n)}" data-related="${esc(n)}">${esc(label)}</a>`;
 const observed=c.associated.filter(n=>!c.relationships.some(r=>r[0]===n));
 const narrative=`${c.description?"<p>"+esc(c.description)+"</p>":""}${c.relationships.length?'<h3>Vínculos confirmados</h3><div class="relation-list">'+c.relationships.map(([n,label])=>`<div>${related(n)} <span>${esc(label)}</span></div>`).join("")+'</div>':""}`;
 $("#dialog-body").innerHTML=`<div class="dialog-art ${visual(c).kind}" style="--card-color:${c.color}">${art(c,true)}</div><div class="dialog-body"><h2>${esc(c.name)} ${characterCode(c)}</h2><div class="type">${esc(c.portraitConfirmed?"Retrato individual confirmado":c.portrait?"Retrato recriado a partir de referência":visual(c).src?visual(c).label+" · retrato individual em preparação":"Retrato individual em preparação")}</div><div class="detail-meta">${profileMeta(c)}</div>${c.creatorConfirmed?'<p class="confirmed-tag">✓ Informações de continuidade confirmadas pela criadora</p>':""}${c.spoiler?`<details class="spoiler"><summary>Revelar história (spoilers)</summary>${narrative}<p><b>Papel:</b> ${esc(c.role)}</p></details>`:narrative}${c.appearance?"<h3>Aparência</h3><p>"+esc(c.appearance)+"</p>":""}${observed.length?"<h3>Outros personagens em capítulos</h3><p>As referências mostram arcos compartilhados, sem confirmar a natureza do vínculo.</p><div class='related-links'>"+observed.map(n=>related(n)).join("")+"</div>":""}${arcs.length?"<h3>Playlists oficiais</h3><div class='related-links'>"+arcs.map(a=>`<a href="${a.url}" target="_blank" rel="noopener">${esc(a.title)} · ${a.count} vídeos</a>`).join("")+"</div>":""}${c.chapterRefs.length?"<h3>Episódios identificados</h3><div class='related-links'>"+c.chapterRefs.map(e=>`<a href="${e.url}" target="_blank" rel="noopener">${e.number?"EP "+e.number+" · ":""}${esc(e.title)}</a>`).join("")+"</div>":""}${profileGallery(c)}<p class="detail-source"><b>Origem da informação:</b> ${esc(c.evidence)}${c.officialSource&&!c.officialOnly?"; "+esc(c.officialSource):""}</p></div>`;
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
 $("#gallery-count").textContent=items.length?items.length+" referências":"Sem referência visual";
 if(!items.length){$("#gallery-body").innerHTML='<div class="gallery-empty">'+galleryIcon+'<h3>Buscando imagens de '+esc(c.name)+'</h3><p>Ainda não há referência visual identificada.</p></div>';return}
 const e=items[galleryIndex];
 const label=e.kind==="official"?"Card oficial":e.kind==="frame"?"Print de vídeo":e.kind==="thumbnail"?"Capa de publicação":"Imagem do acervo";
 $("#gallery-body").innerHTML=`<div class="gallery-stage" style="--gallery-color:${c.color}"><img src="${esc(e.src)}" alt="${esc(e.label)}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><p hidden>Imagem indisponível. Consulte a fonte.</p>${items.length>1?'<button class="gallery-nav previous" aria-label="Imagem anterior">‹</button><button class="gallery-nav next" aria-label="Próxima imagem">›</button>':""}</div><div class="gallery-caption"><div><span class="gallery-kind">${label} · ${galleryIndex+1} de ${items.length}</span><h3>${esc(e.label)}</h3><p>${esc(e.note||"")}</p></div>${e.url?'<a class="secondary" href="'+esc(e.url)+'" target="_blank" rel="noopener">Ver fonte</a>':""}</div>${items.length>1?'<div class="gallery-strip">'+items.map((item,i)=>`<button class="gallery-thumb ${i===galleryIndex?"selected":""}" data-gallery-index="${i}" data-kind="${esc(item.kind)}" aria-label="${esc(item.label)}" aria-pressed="${i===galleryIndex}"><img src="${esc(item.src)}" alt="" loading="lazy"></button>`).join("")+'</div>':""}`;
 $(".gallery-nav.previous")?.addEventListener("click",()=>changeGallery(-1));$(".gallery-nav.next")?.addEventListener("click",()=>changeGallery(1));
 document.querySelectorAll("[data-gallery-index]").forEach(b=>b.addEventListener("click",()=>{galleryIndex=Number(b.dataset.galleryIndex);renderGallery();document.querySelector('[data-gallery-index="'+galleryIndex+'"]')?.focus()}));
}
function changeGallery(d){const n=galleryCharacter?.gallery.length;if(!n)return;galleryIndex=(galleryIndex+d+n)%n;renderGallery();$(d<0?".gallery-nav.previous":".gallery-nav.next")?.focus()}
$("#close-gallery").addEventListener("click",()=>galleryDialog.close());
galleryDialog.addEventListener("click",e=>{if(e.target===galleryDialog)galleryDialog.close()});
galleryDialog.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();changeGallery(e.key==="ArrowLeft"?-1:1)}});
const tip=$("#char-tooltip");
function showTip(el,event){const c=byName.get(el.dataset.character);if(!c)return;const v=visual(c),src=v.src;tip.innerHTML=`<div class="tip-art ${v.kind}" style="--tip-color:${c.color}">${src?`<img src="${esc(src)}" alt="" onerror="this.hidden=true;this.parentNode.insertAdjacentHTML('beforeend','<span>${esc(c.name[0])}</span>')">`:`<span>${esc(c.name[0])}</span>`}</div><div class="tip-info"><b>${esc(c.name)} ${characterCode(c)}</b><small>${esc(c.type)}</small><small>${v.label}</small></div>`;tip.setAttribute("aria-hidden","false");tip.classList.add("show");let r=el.getBoundingClientRect();let left=Math.max(8,Math.min(innerWidth-233,r.left));let top=r.bottom+9;if(top+tip.offsetHeight>innerHeight-8)top=Math.max(8,r.top-tip.offsetHeight-9);tip.style.left=left+"px";tip.style.top=top+"px"}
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
$("#story-index").innerHTML=[...document.querySelectorAll(".story h3")].map(h=>{h.id=slug(h.textContent);return `<a href="#${h.id}">${esc(h.textContent)}</a>`}).join("");
function toast(t){$("#toast").textContent=t;$("#toast").hidden=false;setTimeout(()=>$("#toast").hidden=true,2300)}
$("#download-json").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(knowledge,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="Gatito_Base_Conhecimento.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("Base de conhecimento exportada")});
$("#copy-prompt").addEventListener("click",async()=>{const prompt="Você interpreta o universo Gatito, criado por Jane Rock. Utilize a base JSON de conhecimento como referência. "+sourceInfo.rules.join(" ")+" Quando interpretar um personagem, mantenha sua identidade, aparência, voz e vínculos confirmados. Não invente respostas sobre fatos não verificados. Se necessário, pergunte à criadora.";try{await navigator.clipboard.writeText(prompt);toast("Prompt copiado")}catch{toast("Não foi possível copiar automaticamente")}});selectFilter("all");
if(location.hash.startsWith("#personagem-")){const c=characters.find(c=>"#"+cardId(c.name)===location.hash);if(c)setTimeout(()=>goToCharacter(c.name),150)}

const $=s=>document.querySelector(s);
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
/* Todas las imágenes se llaman desde la carpeta images/. Si falta un archivo se muestra un espacio con la ruta esperada. */
const LOGO='<img src="images/logo/logo-turixsv.png" alt="TurixSV" data-fb="TurixSV" data-logo="1" onerror="imgErr(this)">';
const LOGOF='<img src="images/logo/logo-turixsv-footer.png" alt="TurixSV" data-fb="TurixSV" data-logo="1" onerror="imgErr(this)">';
function img(src,alt){return `<img class="photo" src="${src}" alt="${alt}" onerror="imgErr(this)">`}
function imgErr(el){const fb=el.dataset.fb,s=el.getAttribute('src');let n;
if(fb){n=document.createElement('span');n.textContent=fb;if(el.dataset.logo)n.className='logo'}
else{n=document.createElement('div');n.className='photo slot';n.innerHTML='<span>Coloca aquí tu imagen<code></code></span>';n.querySelector('code').textContent=s}
el.replaceWith(n)}
const T={es:{inicio:'INICIO',descubre:'DESCUBRE',fav:'FAVORITOS',perfil:'PERFIL',login:'INICIAR SESIÓN',rights:'© 2026 TURIXSV. Todos los derechos reservados.',h1:'Descubre el turismo que transforma destinos y conecta experiencias.',hp:'Explora nuevos lugares, conoce experiencias únicas y descubre una forma diferente de disfrutar El Salvador.',hi:'TURIXSV · Explora. Descubre. Transforma.',welcome:'¡Hola! Nos alegra tenerte aquí. Prepárate para descubrir nuevos lugares, experiencias y rincones especiales de El Salvador.'},
en:{inicio:'HOME',descubre:'DISCOVER',fav:'FAVORITES',perfil:'PROFILE',login:'SIGN IN',rights:'© 2026 TURIXSV. All rights reserved.',h1:'Discover tourism that transforms destinations and connects experiences.',hp:'Explore new places, find unique experiences and discover a different way to enjoy El Salvador.',hi:'TURIXSV · Explore. Discover. Transform.',welcome:'Hello! We’re glad you’re here. Get ready to discover new places, experiences and special corners of El Salvador.'}};
let lang='es';const t=k=>T[lang][k];
const DB=[['Restaurante La Palmera','Playa El Espino','Restaurantes','🌴'],['Restaurante Costa Azul','Playa El Espino','Restaurantes','🦐'],['Restaurante La Bendición','San Miguel','Restaurantes','🍤'],['Hostal Brisa Marina','El Tunco','Hostales','🛏️'],['Hostal Cumbres','Ruta de las Flores','Hostales','⛰️']];
const CATS=[['Restaurantes','🍽️'],['Hostales','🛏️'],['Ranchos','🏡'],['Ecocabañas','🛖'],['Hoteles','🏨'],['Actividades','🛶']];
const ENV=[['💧','Agua'],['⚡','Energía'],['♻️','Plásticos'],['🌿','Naturaleza'],['🗑️','Residuos']];
let st={q:'',type:'',page:1,envf:''};
const MAXP=6;
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let savedPosts=[];try{localStorage.removeItem('turixsv_posts_v2');savedPosts=JSON.parse(localStorage.getItem('turixsv_posts_v3')||'[]');if(!Array.isArray(savedPosts))savedPosts=[];savedPosts=savedPosts.filter(p=>p&&typeof p.t==='string'&&typeof p.img==='string'&&p.img.length>0).slice(0,MAXP)}catch(e){savedPosts=[]}
function savePosts(){try{localStorage.setItem('turixsv_posts_v3',JSON.stringify(savedPosts));return true}catch(err){return false}}
let selectedPostImage='';
let biz={sec:'inicio',name:'Restaurante La Bendición',desc:'Cocina salvadoreña frente al mar.',tel:'2600-0000',posts:savedPosts,recs:[['Agua','Instalar aireadores en los grifos',0],['Residuos','Separar orgánicos y reciclables',0],['Energía','Cambiar a iluminación LED',1]],notis:['Tu diagnóstico ambiental fue actualizado.','Nueva reseña de 5 estrellas.','Tienes 120 interacciones este mes.']};
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.i);toast.i=setTimeout(()=>e.classList.remove('on'),2200)}
function go(h){location.hash=h}
function head(cur){return `<header class="top"><a href="#inicio" class="logoimg" style="text-decoration:none">${LOGO}</a><nav><a href="#inicio" class="${cur=='inicio'?'on':''}">${t('inicio')}</a><a href="#turista" class="${cur=='turista'?'on':''}">${t('descubre')}</a>${cur=='turista'?`<a href="#turista" data-fav>${t('fav')}</a><a href="#turista" data-perfil>${t('perfil')}</a>`:`<button class="pill" data-login>${t('login')}</button>`}<button data-lang>🌐 ${lang.toUpperCase()}</button></nav></header>`}
function foot(){return `<footer><span class="logoimg">${LOGOF}</span><span>${t('rights')}</span><span>🇸🇻 EL SALVADOR</span></footer>`}
function ph(r){return img('images/establecimientos/'+slug(r[0])+'.jpg',r[0])}
function landing(){const r=DB;
return head('inicio')+`<section class="hero h-inicio"><div class="box"><h1>${t('h1')}</h1><p>${t('hp')}</p><p style="font-size:11px;opacity:.8">${t('hi')}</p></div></section>
<div class="sec"><div class="title">NUESTRO ENFOQUE AMBIENTAL</div><div class="icons">${ENV.map(e=>`<button class="ic ${st.envf==e[1]?'on':''}" data-env="${e[1]}"><span><img src="images/iconos/${slug(e[1])}.svg" alt="" data-fb="${e[0]}" onerror="imgErr(this)"></span><em>${e[1].toUpperCase()}</em></button>`).join('')}</div>
<p id="envtxt" style="text-align:center;color:var(--mu);font-size:13px;min-height:20px">${st.envf?'Filtrando establecimientos con prácticas de '+st.envf.toLowerCase()+'.':'Elige un área para ver establecimientos con esas prácticas.'}</p></div>
<div class="sec card"><div class="sechead"><b style="font-size:13px">DESCUBRE DESTINOS Y ESTABLECIMIENTOS</b><span><button class="arr" data-sc="-1" aria-label="Anterior">‹</button> <button class="arr" data-sc="1" aria-label="Siguiente">›</button></span></div><div class="strip">${r.map(x=>`<a href="#turista" data-name="${x[0]}">${ph(x)}<b>${x[0]}</b><small>${x[1]}</small></a>`).join('')}</div></div>`+foot()}
function tourist(){const f=DB.filter(x=>(!st.type||x[2]==st.type)&&(!st.q||(x[0]+x[1]+x[2]).toLowerCase().includes(st.q.toLowerCase())));
const pages=Math.max(1,Math.ceil(f.length/2));if(st.page>pages)st.page=1;const v=f.slice((st.page-1)*2,st.page*2);
return head('turista')+`<section class="hero h-turista"><div class="box"><p style="font-style:italic;margin:0;font-size:16px">${t('welcome')}</p></div></section>
<div class="search"><form id="sf"><label for="q" style="font-size:12px">¿Qué lugar te gustaría descubrir?</label><input id="q" value="${st.q}" placeholder="Busca desde un restaurante o establecimiento…"><label for="ty" style="font-size:12px">Tipo de establecimiento</label><select id="ty"><option value="">Seleccionar</option>${CATS.map(c=>`<option ${st.type==c[0]?'selected':''}>${c[0]}</option>`).join('')}</select></form></div>
<div class="sec card"><div class="row"><b style="font-size:13px">Resultados de búsqueda</b><span class="tag" style="background:var(--blue);color:#112">${f.length} establecimientos</span></div>
${v.length?`<div class="res">${v.map(x=>`<article class="rc">${ph(x)}<div class="rb"><b>${x[0]}</b><small>${x[1]}</small><span class="tag">Prácticas ambientales</span><div class="ra"><button class="lk" data-name="${x[0]}">Ver detalle →</button><button class="lk fv" data-fv="${x[0]}" aria-label="Favorito">${favs.has(x[0])?'♥':'♡'}</button></div></div></article>`).join('')}</div>`:'<p>No encontramos resultados. Prueba con otro nombre o tipo de establecimiento.</p>'}
<div class="pager">${Array.from({length:pages},(_,i)=>`<button class="${i+1==st.page?'on':''}" data-pg="${i+1}">${i+1}</button>`).join('')}</div></div>
<div class="sec"><div class="title">DESCUBRE</div><div class="cats">${CATS.map((c,i)=>`<button class="cat" data-cat="${c[0]}">${img('images/categorias/'+slug(c[0])+'.jpg',c[0])}<span class="cl">${c[0]}</span></button>`).join('')}</div></div>`+foot()}
const favs=new Set();
const NAV_ICONS={
inicio:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z"/>',
est:'<rect x="3" y="7" width="18" height="14" rx="1"/><path d="M3 11h18M7 7V4h10v3M7 14h3v3H7zm7 0h3v3h-3z"/>',
diag:'<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v5h4M8 12h8M8 16h8M8 8h3"/>',
res:'<path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7M2 20h20"/>',
rec:'<path d="M12 3 14 5l3-.2.8 2.8 2.5 1.7-1 2.8 1 2.8-2.5 1.7-.8 2.8-3-.2-2 2-2-2-3 .2-.8-2.8-2.5-1.7 1-2.8-1-2.8 2.5-1.7.8-2.8 3 .2z"/><path d="m9 12 2 2 4-4"/>',
pub:'<rect x="3" y="4" width="13" height="13" rx="1"/><path d="m5 14 3-3 2 2 2-3 4 4M7 20h14V8M7 2v4M2 9h4"/>',
not:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
conf:'<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2z"/>',
out:'<path d="M10 17l5-5-5-5M15 12H3M13 3h7a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-7"/>'
};
function navIcon(key){return `<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">${NAV_ICONS[key]||''}</svg>`}
function leafArt(side){return `<svg class="welcome-leaves ${side}" viewBox="0 0 100 100" aria-hidden="true"><path d="M18 83C20 55 42 25 83 13 82 53 57 79 18 83Z" fill="#42a978"/><path d="M18 83 67 30" fill="none" stroke="#e7f8eb" stroke-width="2"/><path d="M9 75C-1 58 1 39 11 23c17 16 20 34 9 51Z" fill="#8ed4ad"/><path d="M10 74 12 42" fill="none" stroke="#e7f8eb" stroke-width="2"/></svg>`}
function bizv(){const s=biz.sec,M=[['inicio','Inicio'],['est','Mi establecimiento'],['diag','Diagnóstico ambiental'],['res','Resultados'],['rec','Recomendaciones'],['pub','Mis publicaciones'],['not','Notificaciones'],['conf','Configuración'],['out','Cerrar sesión']];
const areas=[['Agua',80],['Residuos',70],['Energía',85],['Plásticos',90],['Naturaleza',85]];
const posts=biz.posts.slice(0,MAXP).map(p=>`<div class="post-thumb"><img class="photo" src="${p.img}" alt="${esc(p.t)}" onerror="imgErr(this)"><small>${esc(p.t)}</small></div>`).join('')+Array.from({length:Math.max(0,MAXP-biz.posts.length)},(_,i)=>`<button type="button" class="post-thumb post-empty" data-sec="pub" aria-label="Crear publicación"><span class="empty-box">+</span><small>${i==0?'Crear publicación':'Disponible'}</small></button>`).join('');
const postsAll=biz.posts.map((p,i)=>`<div class="post-thumb"><div class="thumb-wrap"><img class="photo" src="${p.img}" alt="${esc(p.t)}" onerror="imgErr(this)"><button type="button" class="post-del" data-del="${i}" aria-label="Eliminar publicación">×</button></div><small>${esc(p.t)}</small></div>`).join('');
const ICO={v:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',c:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',k:'<circle cx="12" cy="12" r="9"/><path d="m8 12.2 2.7 2.7L16 9.5"/>',i:'<path d="M21 12a8 8 0 0 1-11.7 7L4 20l1.1-4.6A8 8 0 1 1 21 12Z"/>'};
const recs=biz.recs.map((r,i)=>`<label class="row"><span><input type="checkbox" data-rc="${i}" ${r[2]?'checked':''}> <b>${r[0]}</b>: ${r[1]}</span></label>`).join('');
const V={inicio:`<div class="welcome"><span>BIENVENIDO, ${biz.name.toUpperCase()}</span>${leafArt('left')}${leafArt('right')}</div><div class="stats">${[['1,250','Visitas','v'],['4.8','Calificación','c'],['82%','Cumplimiento','k'],['120','Interacciones','i']].map(x=>`<div class="card stat"><span class="stat-ic"><svg viewBox="0 0 24 24" aria-hidden="true">${ICO[x[2]]}</svg></span><div class="stat-tx"><b>${x[0]}</b><small>${x[1]}</small></div></div>`).join('')}</div>
<div class="two"><div class="card dashboard-card"><b>Mi diagnóstico ambiental</b><div class="diag-row"><div class="big">82%</div><span class="tag">Buen nivel</span></div><div class="bar diag-bar"><i style="width:82%"></i></div><small>Estado de las cinco áreas ambientales.</small><p class="card-link"><button class="lk" data-sec="res">Consultar resultados →</button></p></div>
<div class="card dashboard-card"><b>Recomendaciones</b><small>Acciones para mejorar las prácticas ambientales.</small><ul class="rec-list">${['Agua','Residuos','Energía'].map(x=>`<li><i></i>${x}</li>`).join('')}</ul><p class="card-link"><button class="lk" data-sec="rec">Ver recomendaciones →</button></p></div></div>
<div class="card publications-card"><div class="pub-head"><b>Mis publicaciones recientes</b><span class="pub-count">${biz.posts.length}/${MAXP}</span></div><div class="publications-grid">${posts}</div><p class="card-link"><button class="lk" data-sec="pub">Ver todas mis publicaciones →</button></p></div>`,
est:`<h2>Mi establecimiento</h2><form class="f card" id="ef"><label for="en">Nombre</label><input id="en" value="${biz.name}"><label for="ed">Descripción</label><textarea id="ed" rows="3">${biz.desc}</textarea><label for="et">Teléfono</label><input id="et" value="${biz.tel}"><p><button class="btn">Guardar cambios</button></p></form>`,
diag:`<h2>Diagnóstico ambiental</h2><div class="card">${areas.map(a=>`<div class="row"><span>${a[0]}</span><div class="bar"><i style="width:${a[1]}%"></i></div><b>${a[1]}%</b></div>`).join('')}<p><span class="tag">Buen nivel</span> Promedio general: 82%</p></div>`,
res:`<h2>Resultados</h2><div class="card"><div class="big">82%</div>${areas.map(a=>`<div class="row"><span>${a[0]}</span><div class="bar"><i style="width:${a[1]}%"></i></div><b>${a[1]}%</b></div>`).join('')}<p style="color:var(--mu);font-size:13px">Tu punto más fuerte es Plásticos. Mejora Residuos para subir tu cumplimiento.</p></div>`,
rec:`<h2>Recomendaciones</h2><div class="card">${recs}<p id="rp" style="font-size:13px;color:var(--mu)">${biz.recs.filter(r=>r[2]).length} de ${biz.recs.length} completadas</p></div>`,
pub:`<h2>Mis publicaciones</h2><div class="card"><div class="pub-head"><b>Tus publicaciones</b><span class="pub-count">${biz.posts.length}/${MAXP}</span></div>${biz.posts.length?`<div class="publications-grid all-posts">${postsAll}</div>`:'<p class="limit-note">Aún no tienes publicaciones. Crea la primera con el formulario.</p>'}${biz.posts.length>=MAXP?`<p class="limit-note">Llegaste al máximo de ${MAXP} publicaciones. Elimina una para crear otra.</p>`:`<form class="f publication-form" id="pf"><h3>Nueva publicación</h3><label for="pt">Título de la publicación</label><input id="pt" placeholder="Ej. Nuevo menú de temporada" required><label for="pi">Fotografía</label><input id="pi" type="file" accept="image/*" required><div class="upload-preview" id="uploadPreview"><span>La imagen que elijas aparecerá aquí</span></div><p><button class="btn" type="submit">Publicar</button></p></form>`}</div>`,
not:`<h2>Notificaciones</h2><div class="card">${biz.notis.map(n=>`<div class="row"> ${navIcon('not')} <span style="flex:1">${n}</span></div>`).join('')||'Sin notificaciones nuevas.'}<button class="btn alt" data-clr>Marcar como leídas</button></div>`,
conf:`<h2>Configuración</h2><div class="card f"><label><input type="checkbox" checked> Recibir notificaciones por correo</label></div>`};
return `<div class="app"><aside><div class="logoimg" style="text-align:center">${LOGO}</div><div class="av"><img src="images/negocio/avatar-restaurante.jpg" alt="Fotografía de Restaurante La Bendición" data-fb="🍽️" onerror="imgErr(this)"></div><h2>${biz.name.toUpperCase()}</h2><nav class="business-nav">${M.map(m=>`<button class="${s==m[0]?'on':''}" data-sec="${m[0]}">${navIcon(m[0])}<span>${m[1]}</span></button>`).join('')}</nav></aside><main>${V[s]||V.inicio}</main></div>`}
function render(){const h=(location.hash||'#inicio').slice(1);const v=h=='turista'?tourist():h=='negocio'?bizv():landing();const y=scrollY;$('#root').innerHTML=v;wire();}
function wire(){
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{lang=lang=='es'?'en':'es';render()});
document.querySelectorAll('[data-login]').forEach(b=>b.onclick=()=>$('#login').showModal());
document.querySelectorAll('[data-fav]').forEach(b=>b.onclick=e=>{e.preventDefault();toast(favs.size?'Tus favoritos: '+[...favs].join(', '):'Aún no tienes favoritos. Toca ♡ en un establecimiento.')});
document.querySelectorAll('[data-perfil]').forEach(b=>b.onclick=e=>{e.preventDefault();toast('Perfil de turista')});
document.querySelectorAll('[data-env]').forEach(b=>b.onclick=()=>{st.envf=st.envf==b.dataset.env?'':b.dataset.env;render()});
document.querySelectorAll('[data-name]').forEach(b=>b.onclick=e=>{e.preventDefault();st.q=b.dataset.name;st.type='';st.page=1;if(location.hash=='#turista')render();else go('turista')});
document.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>$('.strip').scrollBy({left:b.dataset.sc*300,behavior:'smooth'}));
document.querySelectorAll('[data-pg]').forEach(b=>b.onclick=()=>{st.page=+b.dataset.pg;render()});
document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{st.type=b.dataset.cat;st.q='';st.page=1;render();scrollTo({top:0})});
document.querySelectorAll('[data-fv]').forEach(b=>b.onclick=()=>{const n=b.dataset.fv;favs.has(n)?favs.delete(n):favs.add(n);render()});
const q=$('#q'),ty=$('#ty');if(q){q.oninput=()=>{st.q=q.value;st.page=1;const p=q.selectionStart;render();const n=$('#q');n.focus();n.setSelectionRange(p,p)};ty.onchange=()=>{st.type=ty.value;st.page=1;render()};$('#sf').onsubmit=e=>e.preventDefault()}
document.querySelectorAll('[data-sec]').forEach(b=>b.onclick=()=>{if(b.dataset.sec=='out'){go('inicio');toast('Sesión cerrada');return}biz.sec=b.dataset.sec;render()});
document.querySelectorAll('[data-rc]').forEach(b=>b.onchange=()=>{biz.recs[b.dataset.rc][2]=b.checked?1:0;$('#rp').textContent=biz.recs.filter(r=>r[2]).length+' de '+biz.recs.length+' completadas'});
const ef=$('#ef');if(ef)ef.onsubmit=e=>{e.preventDefault();biz.name=$('#en').value||biz.name;biz.desc=$('#ed').value;biz.tel=$('#et').value;toast('Cambios guardados')};
const pf=$('#pf');if(pf){
const pi=$('#pi'),preview=$('#uploadPreview');
selectedPostImage='';
pi.onchange=()=>{
 const file=pi.files&&pi.files[0];
 selectedPostImage='';
 if(!file){preview.innerHTML='<span>La imagen que elijas aparecerá aquí</span>';return}
 if(!file.type.startsWith('image/')){pi.value='';preview.innerHTML='<span>Selecciona un archivo de imagen válido</span>';toast('El archivo debe ser una imagen');return}
 if(file.size>5*1024*1024){pi.value='';preview.innerHTML='<span>La imagen supera el límite de 5 MB</span>';toast('La imagen debe pesar menos de 5 MB');return}
 const reader=new FileReader();
 reader.onload=()=>{selectedPostImage=reader.result;preview.innerHTML='';const img=document.createElement('img');img.src=selectedPostImage;img.alt='Vista previa de la publicación';preview.appendChild(img)};
 reader.readAsDataURL(file);
};
pf.onsubmit=e=>{
 e.preventDefault();
 const title=$('#pt').value.trim();
 if(biz.posts.length>=MAXP){toast('Máximo de '+MAXP+' publicaciones');return}
 if(!title||!selectedPostImage){toast('Añade un título y selecciona una imagen');return}
 savedPosts.push({t:title,img:selectedPostImage});
 if(!savePosts()){savedPosts.pop();toast('No se pudo guardar la imagen. Prueba con una más pequeña.');return}
 selectedPostImage='';
 toast('Publicación creada');
 render();
};
}
document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{savedPosts.splice(+b.dataset.del,1);savePosts();toast('Publicación eliminada');render()});
document.querySelectorAll('[data-clr]').forEach(b=>b.onclick=()=>{biz.notis=[];render()});

}
$('#lgo').onclick=()=>{const r=$('#lr').value;if(!$('#le').value.includes('@')){toast('Escribe un correo válido');return}$('#login').close();go(r);toast('Bienvenido a TurixSV')};
$('#lcx').onclick=()=>$('#login').close();
$('#lcx2')?.addEventListener('click',()=>$('#login').close());
addEventListener('hashchange',()=>{render();scrollTo({top:0})});render();

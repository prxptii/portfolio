const $=s=>document.querySelector(s),store=localStorage;
function clock(){$('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST'}
clock();setInterval(clock,10000)
const path=location.pathname.replace(/(?:index\.html)?\/$/,'')||'/'
for(const a of document.querySelectorAll('nav a'))a.classList.toggle('active',a.pathname==='/'?path==='/':path.startsWith(a.pathname))
const service={url:'https://bmorcburlsnlvpsvwuiy.supabase.co',publishableKey:'sb_publishable_VqM25mfoId3IYjM-aOxqIw_gwCr1dug'}
async function rpc(op,payload={}){
 if(!service.url||!service.publishableKey)throw Error('Database unavailable')
 return fetch(service.url+'/rest/v1/rpc/nix_site',{
  method:'POST',headers:{apikey:service.publishableKey,'Content-Type':'application/json'},
  body:JSON.stringify({op,payload})
 })
}
function readResult(r){
 if(!r.ok)throw Error('Request failed')
 return r.json()
}
const post=(url,data)=>rpc(url==='/guestbook'?'card':'mix',data)
async function showVisits(){
 const counter=$('#count')
 counter.textContent='VISITS …'
 let first=false
 try{first=!sessionStorage.seen}catch{}
 for(const increment of first?[true,false]:[false]){
  try{
   const {n}=await rpc('visits',{first:increment}).then(readResult)
   if(!Number.isSafeInteger(n))continue
   counter.textContent='VISITS '+String(n).padStart(6,'0')
   if(increment){try{sessionStorage.seen=1}catch{}}
   return
  }catch{}
 }
 counter.textContent='VISITS —'
 counter.title='Visit count temporarily unavailable'
}
showVisits()
if($('.post')){
 const wall=$('.mail'),status=$('.post [role=status]')
 rpc('cards').then(readResult).then(cards=>{
  if(!cards.length)wall.textContent='No post yet. Send the first card!'
  for(const c of cards){
   const card=document.createElement('div')
   card.innerHTML='<span class="seal"></span><small></small><p></p>'
   card.querySelector('.seal').textContent=c.stamp
   card.querySelector('small').textContent=c.created
   card.querySelector('p').textContent=c.msg
   card.append('— '+c.name)
   wall.append(card)
  }
 }).catch(()=>wall.textContent='Could not load the guestbook. Please try again later.')
 $('.post').onsubmit=async e=>{
  e.preventDefault()
  try{
   const res=await post('/guestbook',Object.fromEntries(new FormData(e.target)))
   if(res.ok)location.reload()
   else status.textContent=res.status===429?'Please wait 15 seconds.':'Could not post. Check your note and try again.'
  }catch{status.textContent='Unable to post right now. Please try again later.'}
 }
}
const stamps=new Set(JSON.parse(store.travel||'[]'))
const firstStamp=!stamps.has(path);stamps.add(path);store.travel=JSON.stringify([...stamps])
if($('#stamps'))$('#stamps').innerHTML=['about','journal','research','work','pet','radio','shelf','guestbook','burn'].map((k,i)=>'<a href="/'+k+'" class="'+(stamps.has('/'+k)?'ink':'')+'"><b>'+('♡✎✦◉♧♫▥✉☆'[i])+'</b>'+k+'</a>').join('')
if($('#copy'))$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('praptiikalia@gmail.com');$('#copy').textContent='Copied ♡'}catch{$('#copy').textContent='Select the address above'}}


if($('.post'))$('select').onchange=e=>$('.seal').textContent=e.target.value

// NIX personal media, summer edition
const make=(tag,cls,html)=>{const el=document.createElement(tag);el.className=cls;el.innerHTML=html;return el}
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const section=path.split('/')[1]||'home'
document.body.dataset.page=section
const sky=make('div','sky',`<svg preserveAspectRatio="none" viewBox="0 0 720 300" aria-hidden="true" shape-rendering="crispEdges">
<defs><pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="1" height="1" fill="white" opacity=".3"/></pattern>
<g id="cloud"><path fill="#d4e9ff" d="M0 30h5v-6h9v-6h8v-9h6v-5h7v-4h13v4h8v6h5v8h8v-3h10v4h5v6h9v5h6v5H0z"/><path fill="#fff" d="M0 29h5v-6h9v-6h8V9h6V4h7V0h13v4h8v6h5v7h-6v-6h-7V8h-8v5h-4v9h-9v5h-9v2zm54-3h6v-5h9v-6h10v4h5v5h-9v-3h-6v5z"/></g></defs>
${[[-23,54,1.4],[140,16,.62],[275,82,.45],[448,33,.9],[628,68,1.45],[62,161,.76],[533,165,1.4],[-25,202,1.5]].map(([x,y,s])=>`<use href="#cloud" transform="translate(${x} ${y}) scale(${s})"/>`).join('')}
${repeat(44,i=>`<path fill="white" d="M${i*113%720} ${i*i*23%204+16}h2v2h-2z"/>`)}
<path fill="#85cca6" d="M0 212Q100 198 220 260T500 239T720 207V300H0Z"/>
<path fill="#c2ec78" d="M0 217Q160 286 350 244T720 225V300H0Z"/>
<path fill="#98d86b" d="M0 256Q120 216 330 271T720 234V300H0Z"/>
<path fill="url(#dots)" d="M0 217Q160 286 350 244T720 225V300H0Z"/>
${repeat(61,i=>`<path stroke="#fff9dd" stroke-width="4" d="M${i*12} ${264+9*Math.sin(i/6)}v-21m0 8l12 ${1.5*Math.cos(i/6)}"/>`)}
${repeat(185,i=>`<g transform="translate(${i*73%720} ${267+i*i*13%33})"><path stroke="#589f58" d="M0 0v7l4-4"/><path fill="${['#fff','#fff399','#ff9abc','#fff'][i%4]}" d="M-1-4h3v3h3v3H2v3h-3V2h-3v-3h3Z"/><rect width="2" height="2" fill="#ffac36"/></g>`)}
</svg>`)
document.body.prepend(sky)
// Keep pixel objects proportionate while the rolling hills fill the viewport.
const landscape=sky.firstChild
const clouds=Array.from(landscape.querySelectorAll('use'),el=>[el,...el.getAttribute('transform').match(/[\d.-]+/g).map(Number)])
const meadow=Array.from(landscape.children).filter(el=>el.tagName==='g')
const rails=Array.from(landscape.querySelectorAll('path[stroke="#fff9dd"]'))
new ResizeObserver(([{contentRect:{width,height}}])=>{
 if(!height||!width)return
 const k=width/height/2.4
 clouds.forEach(([el,x,y,r])=>{
 const scale=Math.min(1.35,Math.max(.75,Math.sqrt(1/k)))
 el.setAttribute('transform',`translate(${x} ${y}) scale(${r*scale} ${r*scale*k})`)
 })
 const step=k<.28?3:k<.5?2:1
 rails.forEach((el,i)=>{
 const j=i+step,dy=9*(Math.sin(j/6)-Math.sin(i/6))
 el.style.display=i%step?'none':''
 el.setAttribute('d',`M${i*12} ${264+9*Math.sin(i/6)}v${-21*step*k}m0 ${8*step*k}l${12*step} ${dy}`)
 el.setAttribute('stroke-width',3*step)
 })
 meadow.forEach((el,i)=>el.setAttribute('transform',`translate(${i*73%720} ${267+i*i*13%33}) scale(${step} ${step*k})`))
}).observe(sky)
const icon=(k)=>'<img class="icon" alt="" src="/assets/icons/'+k+'.svg">'
document.querySelectorAll('nav a').forEach((a,i)=>a.insertAdjacentHTML('afterbegin',icon(['house','file-folder','panda','notebook','love-letter','books','telephone'][i])))
$('.logo').insertAdjacentHTML('afterend','<div class="brand">PERSONAL<br>MEDIA CLUB</div>')
const tag=(title,href)=>`<a class="wtitle" href="/${href}">✦　${title}</a>`
const pet=()=>make('aside','pocket',tag('Panda cam','pet')+`<a href="/pet"><img src="/assets/animations/nix3.gif" alt="Panda asleep beside a CD player"></a><div class="petbar"><span>♥ ♥ ♥</span> nap time ...</div>`)
if(section==='home'){
 const hero=$('.hero')
 $('.intro').prepend(make('a','wtitle','✦　Profile.exe <span>♡</span>'))
 $('.intro a').href='/about'
 $('.intro p').textContent='CS student, creative coder & collector of little things. I build software, games and interactive experiences.'
 $('.intro h3').innerHTML='aka <em>nix</em> from India'
 $('.intro .actions').innerHTML='<a class="shortcut" href="/work"><img src="/assets/icons/file-folder.svg" alt="">My work</a><a class="shortcut" href="/contact"><img src="/assets/icons/love-letter.svg" alt="">Say hi</a>'
 const side=make('div','side','')
 side.append(pet(),make('a','letter',`<span class="postmark">✿</span><b>Dear Nix,</b><br>sign my guestbook`))
 side.lastChild.href='/guestbook'
 hero.append(side)
 $('.caption').textContent='press play for radio ♡'
 $('.hero').after(make('div','ticker','<strong>✦ ON AIR</strong><a href="/journal/1">Read “Keep a copy”</a><a href="/passport">☆ Collect stamps</a><a href="/burn">◎ Send a mix</a>'))
 $('.row h2').innerHTML='<span>✷</span> Featured releases'
 $('.extras').innerHTML='<div class="notes">'+tag('Open tabs','journal')+'<a href="/journal/2">02　 My first computer</a><a href="/journal/3">03　 Things I keep looking up</a></div>'+pass('radio','Radio','Listening pass','03','headphone')+pass('shelf','My shelf','Library pass','04','books')
 function pass(url,title,use,no,picture){
 return `<a class="admit ${url}" href="/${url}" aria-label="${title}"><div class="stock"><div class="face"><div class="venue">${use}</div><strong>${title}</strong><small>ADMIT ONE</small></div><div class="stub">${icon(picture)}<small>No. ${no}</small></div></div></a>`
 }
}
const drawings=[
`<g fill="none" stroke="#ffecae" stroke-width="1">${repeat(32,i=>`<ellipse cx="150" cy="215" rx="34" ry="90" transform="rotate(${i*11.25} 150 215)"/>`)}</g><circle cx="150" cy="215" r="26" fill="#ffd671"/>`,
`<g transform="rotate(-20 150 190)"><circle fill="#ffa6d5" cx="150" cy="196" r="67"/>${repeat(8,i=>`<ellipse fill="none" stroke="#ffed94" stroke-width="1.7" cx="150" cy="200" rx="${110+i*4}" ry="${11+i*2}"/>`)}<path fill="#ffa6d5" d="M83 196a67 67 0 0 1 134 0Z"/><circle fill="#fff8d2" cx="125" cy="163" r="11"/></g>`,
`<path fill="#ff90af" stroke="#263f89" stroke-width="4" d="M78 240v-97l42 19q30-12 60 0l42-19v97q-72 49-144 0Z"/><g fill="#243e8b"><ellipse cx="114" cy="202" rx="7" ry="12"/><ellipse cx="186" cy="202" rx="7" ry="12"/><path d="M142 210h16l-8 8Z"/></g>`,
`<g transform="rotate(-10 150 185)"><image href="/assets/icons/envelope.svg" x="42" y="83" width="199" height="199"/><g stroke="#253999" stroke-width="8" stroke-linecap="round"><path d="M224 216l38 39"/><circle cx="196" cy="188" r="41" fill="#adfaff" fill-opacity=".84"/><path d="M178 187l13 13 23-26" fill="none"/></g></g><image href="/assets/icons/sparkles.svg" width="58" height="58" x="208" y="86"/>`,
`<g fill="none" stroke="#7952ab" stroke-width="2">${repeat(3,j=>`<ellipse cx="150" cy="179" rx="138" ry="44" transform="rotate(${j*25-25} 150 179)"/>`)}</g><image href="/assets/icons/butterfly.svg" x="74" y="104" width="152" height="152"/><image href="/assets/icons/sparkles.svg" width="52" height="52" x="220" y="93"/>`]
document.querySelectorAll('.art').forEach(el=>{
 const i=Number(el.classList[1][1])
 if(i>=3){
  const mark=i===3?'envelope':'butterfly'
  el.closest('.flip').querySelector('.disc').innerHTML='<img class="discMark" alt="" src="/assets/icons/'+mark+'.svg">'
 }
 const title=el.lastChild.textContent
 el.lastChild.remove()
 el.insertAdjacentHTML('beforeend',`<b>${title}</b><svg viewBox="0 0 300 300" aria-hidden="true">${drawings[i]}</svg><i>STEREO　 ✦　 NIX RECORDS</i>`)
})
const badges=make('div','badges','<a href="/pet">♥ PANDA CLUB</a><a href="/burn">CD-R 700MB</a><a href="/links">WWW ∞</a><a href="/passport">★ STAMP IT</a>')
$('.directory').before(badges)
if(section!=='home'){
 const tabs=make('div','tabs','<a href="/">◀　HOME</a>　'+(section==='burn'?'Mixtapes':section).toUpperCase()+'　　✦<a href="/passport">★　'+[...stamps].filter(s=>['/about','/journal','/research','/work','/pet','/radio','/shelf','/guestbook','/burn'].includes(s)).length+' of 9 stamps</a>')
 $('main').prepend(tabs)
}
const camera=`<div class="digicam"><div class="viewfinder"><img src="/assets/animations/nix3.gif" alt="Panda cam"><small>● REC　　03</small></div><div><b>NIX³</b><div class="dial">OK</div>◉　▣</div></div>`
const seal=`<div class="roundseal">NIX³　★<br>PERSONAL<br> MEDIA</div>`
const sticker=(what)=>make('div','cutout',what)

if(section==='work'&&$('.album')){
 for(const link of document.querySelectorAll(".album .sourceDisc,.album .skipDisc")){link.textContent=link.textContent.replace(/[↗→]/g,"").trim();link.insertAdjacentHTML("afterbegin",link.matches(".sourceDisc")?icon("file-folder"):icon("optical-disk"))}
 const ix=Number($('.art').classList[1][1])
 $('.album').dataset.disc=ix
}
if(section==='work'&&!$('.album')){
 $('#cases').before(make('div','catalog','<b>★　 A SIDE　INTERACTIVE</b><span>03 DISCS　▥</span>'))
 $('main h1').after(make('div','record','<div class=disc></div>'+seal))
}
if(section==='guestbook'){
 $('.post').prepend(make('div','air','✈　 BY AIR MAIL　PAR AVION'))
 $('main h1').after(make('div','cancellation','INDIA　✦<br> NIX POST <br>03'))
}

if(section==='research')$('.paper').prepend(make('div','ribbon','PRAPTI　2025　 ✦　 RESEARCH ARCHIVE'))
if(section==='contact'){
 $('.phone').append(make('div','keypad',repeat(12,i=>'<span>'+('123456789*0#'[i])+'</span>')))
}

if(section==='radio'||section==='burn'){
 $('.spread').prepend(make('div','catalog','<b>NX–303　'+(section==='burn'?'Mixtapes':section).toUpperCase()+'</b><span>◉　 PERSONAL MEDIA SYSTEM</span>'))
}
const skies=[
 {name:'Morning',id:3,img:'cloud'},
 {name:'Daylight',id:0,img:'sun'},
 {name:'Peach sunset',id:1,img:'cherry-blossom'},
 {name:'After hours',id:2,img:'crescent-moon'}
]
const themeButton=make('button','themeSwitch','')
function localSky(){
 const hour=new Date().getHours()
 return hour<6||hour>=20?3:hour<11?0:hour<17?1:2
}
function wallpaper(){
 const local=localSky()
 const manual=Number(sessionStorage.skyChoice)
 const current=skies[manual]?manual:local
 const next=(current+1)%skies.length
 const sky=skies[current]
 const auto=!skies[manual]
 document.body.dataset.theme=sky.id
 themeButton.dataset.auto=String(auto)
 if(themeButton.dataset.sky!==sky.name){
  themeButton.innerHTML=icon(sky.img)
  themeButton.dataset.sky=sky.name
 }
 themeButton.title=sky.name+(auto?' (automatic, local time)':' (manual)')+' — '+(next===local?'Return to automatic sky':'Switch to '+skies[next].name)
 themeButton.setAttribute('aria-label',themeButton.title)
}
themeButton.onclick=()=>{
 const local=localSky()
 const manual=Number(sessionStorage.skyChoice)
 const next=((skies[manual]?manual:local)+1)%skies.length
 if(next===local)sessionStorage.removeItem('skyChoice')
 else sessionStorage.skyChoice=next
 wallpaper()
}
$('time').before(themeButton)
wallpaper()
setInterval(wallpaper,30000)
window.addEventListener('pageshow',wallpaper)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wallpaper()})
document.querySelectorAll('.mag .line,.mag.essay a:last-of-type').forEach(a=>a.innerHTML=a.innerHTML.replace(/[↗→]/g,x=>'<span class="arrow">'+x+'</span>'))
if($('.catface'))$('.catface').innerHTML='<svg viewBox="0 0 160 80" width="100%" fill="#17234d"><circle cx="42" cy="23" r="17"/><circle cx="118" cy="23" r="17"/><ellipse cx="80" cy="44" rx="47" ry="34" fill="#fffdf8" stroke="#17234d" stroke-width="3"/><ellipse cx="60" cy="43" rx="12" ry="14"/><ellipse cx="100" cy="43" rx="12" ry="14"/><circle cx="63" cy="40" r="4" fill="white"/><circle cx="103" cy="40" r="4" fill="white"/><path d="M75 49h10l-5 6z"/><path d="M72 56q8 8 16 0" fill="none" stroke="#17234d" stroke-width="2"/><path stroke="#ffadbf" stroke-width="5" d="M43 56h12M105 56h12"/></svg>'
const places=[
 ['Portfolio',[['work','Work','file-folder'],['research','Research','desktop-computer'],['about','About','camera-with-flash'],['contact','Contact','telephone']]],
 ['Personal',[['journal','Journal','notebook'],['shelf','Shelf','books'],['radio','Radio','headphone'],['links','Web ring','globe-with-meridians']]],
 ['Play',[['guestbook','Guestbook','love-letter'],['burn','Send a mix','optical-disk'],['pet','Miso','panda'],['passport','Stamp book','backpack']]]
]
const menu=make('dialog','launcher',('<button aria-label="Close" class=close>'+icon('x')+'</button><h2>Explore NIX³</h2>'+places.map(([label,links])=>'<h3>'+label+'</h3><div>'+links.map(([href,label,img])=>'<a href="/'+href+'">'+icon(img)+label+'</a>').join('')+'</div>').join('')).replaceAll('<img ', '<img loading="lazy" '))
document.body.append(menu)
const explore=make('button','explore',icon('layout-grid')+'Explore')
$('nav').append(explore)
document.querySelectorAll('.explore').forEach(b=>b.onclick=()=>menu.showModal())
menu.querySelector('.close').onclick=()=>menu.close()
menu.onclick=e=>{if(e.target===menu)menu.close()}
const symbols={'★':'star','✦':'sparkles','✧':'sparkles','✷':'star','♥':'pink-heart','♡':'pink-heart','✿':'cherry-blossom','☆':'star','↗':'arrow-up-right','→':'arrow-right','←':'arrow-left','↓':'arrow-down-to-line','♫':'musical-notes','◎':'optical-disk','∞':'rainbow','◀':'arrow-left','◉':'optical-disk','▶':'play','✈':'envelope','▥':'books'}
function decorate(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 const nodes=[]
 while(walker.nextNode())nodes.push(walker.currentNode)
 for(const node of nodes){
 if(node.parentElement.closest('script,svg,option,.mail p,.mail>div,.buttons,#lcd,.digicam,.phone,.keypad'))continue
 if(!/[★✧✷✦♥♡✿☆↗→←↓♫◎∞◀◉▶✈▥]/u.test(node.data))continue
 const frag=document.createDocumentFragment()
 for(const char of node.data.replaceAll('︎','')){
 if(symbols[char]){const img=new Image();img.alt='';img.className='inlineArt';img.src='/assets/icons/'+symbols[char]+'.svg';frag.append(img)}
 else frag.append(char)
 }
 node.replaceWith(frag);frag.normalize()
 }
}
decorate(document.body)
if($('.buttons')){
 $('.buttons button').innerHTML=icon('skip-back')
 $('.buttons button:last-child').innerHTML=icon('skip-forward')
}
if($('#stamps'))document.querySelectorAll('#stamps b').forEach((b,i)=>b.innerHTML=icon(['camera-with-flash','notebook','desktop-computer','file-folder','panda','headphone','books','love-letter','optical-disk'][i]))
if($('.post')){
 const names={'★':'star','♡':'pink-heart','✿':'cherry-blossom'}
 document.querySelectorAll('.mail .seal').forEach(x=>x.innerHTML=icon(names[x.textContent]||'star'))
 const select=$('select')
 Array.from(select.options).forEach((o,i)=>{o.value=o.textContent;o.textContent=['Star','Heart','Blossom'][i]})
 select.onchange=()=>$('.post .seal').innerHTML=icon(names[select.value])
 select.onchange()
}
// Keep the launcher in the header. The footer returns to the top.
$('.directory').remove()
const visitCounter=$('#count')
$('footer').innerHTML='<a href="/" class="miniLogo" aria-label="NIX³ home">NIX³</a><span id="count"></span><button class="up" aria-label="Back to top"><span>Back to top</span> '+icon('arrow-right')+'</button>'
$('#count').replaceWith(visitCounter)
const footerLogo=$('header .logo').cloneNode(true)
footerLogo.setAttribute('aria-label','NIX³ home')
$('footer .miniLogo').replaceWith(footerLogo)
$('.up').onclick=()=>{window.scrollTo(0,0);$('.logo').focus({preventScroll:true})}
if(section==='contact'){
 const email='praptiikalia@gmail.com'
 const links=[
 ['file-folder','Résumé','https://prapti.tech/cv.pdf'],
 ['laptop','GitHub','https://github.com/prxptii'],
 ['backpack','LinkedIn','https://www.linkedin.com/in/prapti-k/'],
 ['love-letter','Guestbook','/guestbook']
 ]
 $('.spread').outerHTML=`<section class="mailroom">
 <div class="mailIntro"><h1>Let’s talk.</h1><p>Tell me about a role, a project you’d like to build together, or your favorite flip phone.</p></div>
 <aside class="airNote">
 <div class="postHead"><div><small>AIR MAIL</small><strong>Prapti</strong></div>
 <div class="postMark">INDIA<time id="indiaTime"></time>LOCAL</div>
 <div class="letterStamp">${icon('love-letter')}</div></div>
 <img class="pandaPost" src="/assets/animations/nix3.gif" alt="Panda asleep beside a spinning CD">
 <div class="postLinks">
 ${links.map(([im,label,href])=>`<a href="${href}">${icon(im)}${label}</a>`).join('')}
 <a class="vcf" download="Prapti.vcf" href="data:text/vcard;charset=utf-8,${encodeURIComponent(['BEGIN:VCARD','VERSION:3.0','N:;Prapti;;;','FN:Prapti','EMAIL:'+email,'URL:https://prapti.tech','END:VCARD',''].join('\r\n'))}">${icon('arrow-down-to-line')} Save contact</a>
 </div></aside>
 <form class="draft">
 <div class="wtitle">${icon('envelope')} New message</div>
 <div class="draftRow">To <a href="mailto:${email}">${email}</a><button id="copyMail" aria-live="polite" type="button">Copy</button></div>
 <label class="draftRow">Subject<input id="subject" placeholder="What’s on your mind?" maxlength="98"></label>
 <textarea aria-label="Your message" maxlength="720" rows="7" placeholder="Hey Prapti,"></textarea>
 <div class="send"><button class="mailLaunch">Open email app ${icon('arrow-up-right')}</button><small>Review and send there.</small></div>
 </form></section>`
 const indiaClock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})
 const updateClock=()=>$('#indiaTime').textContent=indiaClock.format(new Date())
 updateClock()
 setInterval(updateClock,30000)
 $('#copyMail').onclick=async e=>{
 const btn=e.currentTarget
 try{await navigator.clipboard.writeText(email);btn.textContent='Copied!'}catch{const range=document.createRange();range.selectNodeContents($('.draftRow a'));getSelection().removeAllRanges();getSelection().addRange(range);btn.textContent='Selected'}
 setTimeout(()=>btn.textContent='Copy',2400)
 }
 $('.draft').onsubmit=e=>{e.preventDefault();location.href='mailto:'+email+'?subject='+encodeURIComponent($('#subject').value.trim()||'Hello from NIX³')+'&body='+encodeURIComponent($('.draft textarea').value)}
}

if(section==='pet'){
 $('.toy').nextElementSibling.remove()
 $('.toy').outerHTML=`<section class="pandaRoom">
 <div class="petCard"><div class="script">meet my desk buddy</div><h1>Miso</h1>
 <p>The tiny keeper of my CD collection. Loves bamboo, a good game of catch and falling asleep halfway through a record.</p>
 <div class="logbook"><h2>Care diary</h2><div id="care"></div><p id="log"></p></div>
 <a id="take" download>${icon('arrow-down-to-line')} Keep this GIF</a></div>
 <div class="pocketPet"><div class="petBrand">NIX³ <small>POCKET PET</small></div>
 <div class="glass"><img id="scene" alt=""><p id="mood" role=status></p></div>
 <div class="petKeys">${['Feed','Play','Sleep'].map((name,i)=>`<button>${icon(['seedling','game-die','crescent-moon'][i])}${name}</button>`).join('')}</div>
 <div class="grille"></div><img class="petCharm" alt="" src="/assets/icons/pink-heart.svg"></div></section>`
 const keys=document.querySelectorAll('.petKeys button')
 function activity(i,click){
 const src=['/assets/animations/feed.gif','/assets/animations/play.gif','/assets/animations/nix3.gif'][i]
 $('#scene').src=src
 $('#scene').alt=['Panda munching on bamboo','Panda leaping to catch a ball','Panda asleep by a spinning CD'][i]
 $('#mood').textContent=['Crunch, crunch… one more?','Again! Throw it higher!','Shhh… the record is still spinning.'][i]
 $('#take').href=src
 if(click){
 store.pandaMode=i
 const key=['snacks','games','naps'][i];store[key]=Number(store[key]||0)+1
 store.pandaNote=['Bamboo served','Played catch','Tucked in'][i]+' at '+new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})
 }
 $('#log').textContent=store.pandaNote||'Choose a button to start your diary.'
 $('#care').innerHTML=['snacks','games','naps'].map(key=>'<span><b>'+Number(store[key]||0)+'</b>'+key+'</span>').join('')
 keys.forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
 }
 keys.forEach((b,i)=>b.onclick=()=>activity(i,true))
 activity(Number(store.pandaMode??2),false)
}
if(section==='shelf'){
 const groups=Array.from(document.querySelectorAll('.stack section'),s=>({name:s.querySelector('h2').textContent,titles:[...s.querySelectorAll('.spine')].map(t=>t.textContent)}))
 const info=[
 ['2019','2025','2018','2024','2025'],
 ['Roguelike puzzle','Genealogy mystery','Narrative exploration','Border inspection sim'],
 ['Sports','Psychological thriller','Romantic comedy','Dark fantasy']]
 groups[1].name='Games'
 const cover=(g,i)=>'/assets/covers/'+g+i+(g===0&&i===4?'.png':'.jpg')
 const palette=[['#aaa4ef','#ffe1eb'],['#7debca','#ffc8dd'],['#28354f','#d1d7ff'],['#bda2f5','#f1ff91'],['#fa879e','#fff0bc']]
 $('.stack').previousElementSibling.remove()
 $('.stack').previousElementSibling.remove()
 $('.stack').nextElementSibling.remove()
 $('.stack').outerHTML=`<section class="library">
 <div class="shelfTop"><div><div class="script">from my collection</div><h1>On my shelf</h1></div><button id="randomPick">${icon('shuffle')} Shuffle picks</button></div>
 <div class="categories">${groups.map((g,i)=>`<button>${icon(['optical-disk','game-die','books'][i])}${g.name}</button>`).join('')}</div>
 <div class="collection"><div class="wood"><div id="sleeves"></div></div>
 <aside class="nowPick"><div class="wtitle">${icon('bookmark')} Nix’s pick</div><div id="selection" aria-live=polite></div><div class="browse"><button aria-label="Previous pick">${icon('arrow-left')}</button><span></span><button aria-label="Next pick">${icon('arrow-right')}</button></div></aside></div></section>`
 let g=0,n=0
 const cats=document.querySelectorAll('.categories button')
 function show(group,num){
 g=group
 const list=groups[g].titles
 n=(num+list.length)%list.length
 cats.forEach((b,i)=>b.setAttribute('aria-pressed',g===i))
 $('#sleeves').innerHTML=list.map((title,i)=>`<button aria-pressed="${i===n}" style="--sp:${palette[(i+g)%5][1]}"><small>0${i+1}</small><img class="thumbCover" src="${cover(g,i)}" alt=""><span>${title}</span></button>`).join('')
 document.querySelectorAll('#sleeves button').forEach((b,i)=>b.onclick=()=>show(g,i))
 const [artist,album]=list[n].split(' — '),[a,b]=palette[(n+g)%5]
 $('#selection').innerHTML=`<div class="edition type${g}" style="--tone:${a};--light:${b}"><div class="disc"></div><div class="jacket"><img src="${cover(g,n)}" alt="${list[n]} cover"></div></div>
 <h2>${album||artist}</h2><p>${album?artist+' ('+info[g][n]+')':info[g][n]}</p>`
 $('.browse span').textContent=(n+1)+' of '+list.length
 }
 cats.forEach((b,i)=>b.onclick=()=>show(i,0))
 $('.browse button').onclick=()=>show(g,n-1)
 $('.browse button:last-child').onclick=()=>show(g,n+1)
 $('#randomPick').onclick=()=>{let all=groups.flatMap((c,i)=>c.titles.map((_,j)=>[i,j])).filter(([i,j])=>i!==g||j!==n);show(...all[Math.floor(Math.random()*all.length)])}
 show(0,0)
}

// Personal editions
const navKey=(id,label,img)=>`<button class="navKey" id="${id}" aria-label="${label}">${icon(img)}</button>`
if(section==='passport'){
 const destinations=[['about','First Class','camera-with-flash','#ffb8cd'],['journal','Dear Diary','notebook','#b8d5ff'],['research','Field Notes','butterfly','#c0e8bd'],['work','On Record','optical-disk','#ffc497'],['pet','Panda Post','panda','#f6b5e5'],['radio','On Air','headphone','#bdc4ff'],['shelf','Collector','books','#acebe4'],['guestbook','Pen Pal','love-letter','#ffc6b6'],['burn','Mix Maker','musical-notes','#ffe791']]
 const collected=destinations.filter(([s])=>stamps.has('/'+s)).length
 $('.passport').outerHTML=`<section class="folio"><aside class="collector">
 <div class="script">Nix postal service</div><h1>Stamp book</h1>
 <div class="passcard"><div class="wtitle">Visitor’s pass ${icon('globe-with-meridians')}</div>
 <div class="holder">${icon('panda')}<div><small>ISSUED TO</small><input id="nickname" aria-label="Name on pass" placeholder="Internet traveller" maxlength=20><strong class="printName"></strong><b>${collected} of 9 collected</b></div></div>
 <div class="progress">${repeat(9,i=>'<i class="'+(i<collected?'filled':'')+'"></i>')}</div>
 </div>
 <p>${collected===9?'Your set is complete!':'Tap a stamp to visit its page. Come back to see the postmark.'} Your collection stays in this browser.</p>
 <button class="printBook" onclick="window.print()">${icon('printer')} Print my book</button></aside>
 <div class="stampPage"><div class="binder"></div><div class="pageNo">NIX³ COMMEMORATIVES <span>Series 01</span></div>
 <div class="postage">${destinations.map(([url,name,img,c],i)=>`<a href="/${url}" aria-label="${name}, ${stamps.has('/'+url)?'collected':'visit'} ${url}" style="--ink:${c}" class="${stamps.has('/'+url)?'franked':''}"><div><small>NIX³ <b>0${i+1}</b></small>${icon(img)}<strong>${name}</strong></div></a>`).join('')}</div><div class="pageNo"><span>Personal collection</span></div></div></section>`
 $('#nickname').value=store.passName||''
 window.addEventListener("beforeprint",()=>$(".printName").textContent=$("#nickname").value.trim() || "Internet traveller")
 $('#nickname').oninput=e=>store.passName=e.target.value
}
if(section==='about'){
 const frames=[...document.querySelectorAll('.entryKeys button')]
 const notes=document.querySelectorAll('#memory article')
 $('.entryWheel').insertAdjacentHTML('afterbegin',navKey('backShot','Previous entry','arrow-left'))
 $('.entryWheel').insertAdjacentHTML('beforeend',navKey('nextShot','Next entry','arrow-right'))
 let current=0
 function showPhoto(i){
  current=(i+frames.length)%frames.length
  frames.forEach((button,j)=>{
   button.setAttribute('aria-pressed',j===current)
   notes[j].hidden=j!==current
  })
  $('#frameNo').textContent='0'+(current+1)+' of 0'+frames.length
 }
 frames.forEach((button,i)=>button.onclick=()=>showPhoto(i))
 $('#backShot').onclick=()=>showPhoto(current-1)
 $('#nextShot').onclick=()=>showPhoto(current+1)
 showPhoto(0)
}
if(section==='links'){
 const badgeHTML='<a href="https://prapti.tech/"><img src="https://prapti.tech/nix3-88x31.gif" width="88" height="31" alt="NIX³ — Prapti" style="display:block;image-rendering:pixelated"></a>'
 const sites=[
 ['Neocities','https://neocities.org/browse','house','Browse personal homepages, pixel shrines and sites built by hand.'],
 ['ooh.directory','https://ooh.directory/','open-book','A directory of independent blogs. Pick a subject and follow someone’s curiosity.'],
 ['XXIIVV webring','https://webring.xxiivv.com/','globe-with-meridians','Follow a real webring through the personal sites of artists, designers and developers.'],
 ['The 88×31 archive','https://cyber.dabamos.de/88x31/','floppy-disk','An archive of tiny web buttons, the collectible stickers of the early internet.'],
 ['The Internet Archive','https://archive.org/','desktop-computer','Explore old software, digitized books and snapshots of websites from years ago.']]
 $('.mag').outerHTML=`<section class="internet"><div class="script">the neighbourhood</div><h1>Web hopping</h1>
 <div class="browserBox"><div class="wtitle">${icon('globe-with-meridians')} Nix Navigator <span id="freq"></span></div>
 <div class="toolbar">${navKey('prevSite','Previous site','arrow-left')}${navKey('nextSite','Next site','arrow-right')}<span id="address"></span>${navKey('roll','Surprise me','shuffle')}</div>
 <div class="surf"><div class="sites">${sites.map(([name,,img])=>`<button>${icon(img)}${name}</button>`).join('')}</div><article id="sitePreview" aria-live=polite></article></div></div>
 <div class="swap">${badgeHTML} <span>Put my button on your site</span><button id="copyBadge">Copy HTML</button></div></section>`
 let current=0
 function tune(i){
 current=(i+sites.length)%sites.length
 const selected=document.querySelectorAll(".sites button")[current]; const rail=$(".sites");rail.scrollLeft=selected.offsetLeft-rail.firstElementChild.offsetLeft-(rail.clientWidth-selected.offsetWidth)/2
 const [name,url,img,desc]=sites[current]
 $('#address').textContent=url;$('#freq').textContent='0'+(current+1)+' of 05'
 $('#sitePreview').innerHTML=`${icon(img)}<h2>${name}</h2><p>${desc}</p><a href="${url}" target="_blank" rel="noreferrer">Visit site ${icon('arrow-up-right')}</a>`
 document.querySelectorAll('.sites button').forEach((b,j)=>b.setAttribute('aria-pressed',j===current))
 }
 document.querySelectorAll('.sites button').forEach((b,i)=>b.onclick=()=>tune(i))
 $('#prevSite').onclick=()=>tune(current-1);$('#nextSite').onclick=()=>tune(current+1)
 $('#roll').onclick=()=>tune(current+1+Math.floor(Math.random()*(sites.length-1)))
 $('#copyBadge').onclick=async()=>{
 const html=badgeHTML
 try{await navigator.clipboard.writeText(html);$('#copyBadge').textContent='Copied!'}catch{const t=make('textarea','snippet','');t.value=html;$('.swap').append(t);t.select()}
 }
 tune(0)
}
if(section==='burn'){
 const form=$('#mixForm'),status=form.querySelector('[role=status]'),add=$('#addTrack')
 let sticker
 $('#label').oninput=e=>$('#discname').textContent=e.target.value.trim()||'for nix'
 const choices=[...document.querySelectorAll('#stickers button')]
 choices.forEach(b=>b.onclick=()=>{
  sticker=b.dataset.sticker
  $('#discsticker').src=b.firstChild.src
  choices.forEach(c=>c.setAttribute('aria-pressed',c===b))
 })
 choices[0].click()
 function count(){
  const rows=[...form.querySelectorAll('.mixTrack')]
  rows.forEach((r,i)=>{
   r.firstChild.textContent='0'+(i+1)
   r.querySelector('button').disabled=rows.length===1
   r.querySelector('button').setAttribute('aria-label','Remove track '+(i+1))
  })
  add.hidden=rows.length===8
  $('meter').value=rows.length
  $('#usage').textContent='0'+rows.length+(rows.length===1?' TRACK':' TRACKS')
 }
 function appendTrack(){
  const row=make('div','mixTrack','<small></small><input required maxlength=80 placeholder="Song title" aria-label="Song title"><input required maxlength=60 placeholder="Artist" aria-label="Artist"><button type=button>'+icon('x')+'</button>')
  row.querySelector('button').onclick=()=>{row.remove();count()}
  $('#tracklist').append(row);count()
  return row
 }
 appendTrack()
 add.onclick=()=>appendTrack().querySelector('input').focus()
 form.onsubmit=async e=>{
  e.preventDefault()
  const tracks=[...form.querySelectorAll('.mixTrack')].map(r=>({song:r.children[1].value,artist:r.children[2].value}))
  const data={tracks,title:$('#label').value,by:form.elements.by.value,note:form.elements.note.value,sticker,consent:form.elements.consent.checked}
  $('#burn').disabled=true;status.textContent='Sending your disc…'
  try{
   const r=await post('/api/mixtapes',data)
   if(!r.ok)throw Error(r.status===429?'Please wait 15 seconds before sending another mix.':r.status===400?'Fill in the disc name, nickname, song titles and artists.':'Could not deliver this mix. Please retry.')
   cue('mail');form.innerHTML='<div class="delivered" role=status>'+icon('love-letter')+'<h2>Thanks for the music!</h2><p>'+(data.consent?'Your mix is in my inbox for review.':'Your mix is in my inbox and stays private.')+'</p><a class=key href="/radio#community">Browse community CDs</a></div>'
   $('.tray .disc').style.animationPlayState='running'
   form.scrollIntoView({block:'nearest'})
  }catch(err){status.textContent=err.message;$('#burn').disabled=false}
 }
}
function mixCard(data){
 const card=make('details','mixCard','<summary>'+icon(data.sticker)+'<strong></strong><span></span></summary><ol></ol><p></p>')
 card.querySelector('strong').textContent=data.title
 card.querySelector('span').textContent='from '+data.by
 card.querySelector('p').textContent=data.note
 data.tracks.forEach(({song,artist})=>{
  const item=document.createElement('li');item.textContent=song+' — '+artist;card.querySelector('ol').append(item)
 })
 return card
}
if($('#featured')){
 rpc('featured').then(readResult).then(mixes=>{
  if(mixes.length)$('#featured').replaceChildren(...mixes.map(mixCard))
  else $('#featured').textContent='The first spot on my shelf is still open.'
 }).catch(()=>$('#featured').textContent='Unable to load the shelf right now.')
}
if(section==='inbox'){
 const form=$('#unlock'),status=$('[role=status]')
 let token
 async function refresh(action,id){
  try{
   const rows=await rpc('inbox',{key:token,action,id}).then(readResult)
   form.hidden=true;status.textContent=rows.length+' received'
   $('#mailList').replaceChildren(...rows.map(row=>{
    const card=mixCard(row.data)
    card.querySelector('summary span').textContent+=row.consent?(row.featured?' (featured)':' (review)'):' (private)'
    if(row.consent){
     const btn=make('button','key',row.featured?'Unfeature':'Feature on Radio')
     btn.onclick=()=>refresh(row.featured?'hide':'feature',row.id);card.append(btn)
    }
    const del=make('button','key','Delete')
    del.onclick=()=>{if(confirm('Permanently delete this mix?'))refresh('delete',row.id)}
    card.append(del);return card
   }))
  }catch{status.textContent='Unable to open mailbox. Check your key and connection.';form.hidden=false}
 }
 form.onsubmit=e=>{e.preventDefault();token=form.querySelector('input').value.trim();form.reset();refresh('list')}
}

// Sound stays off until a visitor opts in.
const soundButton=make('button','themeSwitch audioSwitch','')
themeButton.before(soundButton)
const music=new Audio()
const fx={}
let enabled=store.audioEnabled==='yes'
function cue(name){
 if(!enabled)return
 const effect=fx[name]??=new Audio('/assets/audio/'+name+'.mp3')
 effect.volume=name==='spin'?.19:.32
 effect.currentTime=0
 effect.play().catch(()=>{})
}
function sound(on,announce=false){
 enabled=on
 music.muted=!enabled
 if(!enabled)Object.values(fx).forEach(a=>a.pause())
 soundButton.innerHTML=icon(on?'volume-2':'volume-x')
 soundButton.title=on?'Mute all sounds':'Enable sound'
 soundButton.setAttribute('aria-label',soundButton.title)
 soundButton.setAttribute('aria-pressed',on)
 if(announce){store.audioEnabled=on?'yes':'no';if(on)cue('start')}
}
sound(enabled)
soundButton.onclick=()=>sound(!enabled,true)
window.addEventListener('storage',e=>{if(e.key==='audioEnabled')sound(e.newValue==='yes')})
document.addEventListener('click',e=>{
 if(e.target.closest('.petKeys button:first-child'))cue('pet')
 if(e.target.closest('.buttons button,.song'))cue('click')
 if(!enabled||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.defaultPrevented)return
 const a=e.target.closest('a[href]')
 if(!a||a.origin!==location.origin||a.target||a.hasAttribute('download'))return
 const effect=a.pathname.startsWith('/journal')?'page':a.closest('.postage')?'stamp':null
 if(effect){e.preventDefault();cue(effect);setTimeout(()=>location.assign(a.href),effect==='page'?300:210)}
},true)
if($('#lcd')){
 const album=JSON.parse($('#tracks').textContent)
 const songs=[...document.querySelectorAll('.song')]
 const lcd=$('#lcd'),play=$('#play'),disc=$('.rig .disc'),caption=$('.rig .caption')
 let current=album[+sessionStorage.song]?+sessionStorage.song:0
 let context,analyser,bins,raf
 music.volume=.65;music.preload='none'
 const seek=make('input','scrub','')
 seek.type='range';seek.min=0;seek.max=60;seek.value=0;seek.step=.1;seek.setAttribute('aria-label','Track position')
 $('.rig .mesh').before(seek)
 seek.oninput=()=>{if(music.readyState)music.currentTime=+seek.value}
 const clockTime=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 const bars=make('span','levels','<i></i>'.repeat(8))
 function visual(){
  if(!analyser||music.paused)return
  analyser.getByteFrequencyData(bins)
  Array.from(bars.children).forEach((b,i)=>b.style.height=(12+bins[[1,2,3,5,8,12,19,32][i]]*.34)+'%')
  raf=requestAnimationFrame(visual)
 }
 function sync(){
  play.innerHTML=icon(music.paused?'play':'pause')
  play.setAttribute('aria-label',music.paused?'Play music':'Pause music')
  disc.style.animationPlayState=music.paused?'paused':'running'
  songs.forEach((b,i)=>{
   b.setAttribute('aria-pressed',i===current)
   b.lastElementChild.src=i===current&&!music.paused?'/assets/icons/pause.svg':'/assets/icons/play.svg'
  })
  caption.textContent=music.paused?'press play for radio':album[current][0]
  cancelAnimationFrame(raf)
  if(!music.paused)visual()
 }
 function choose(i){
  current=(i+album.length)%album.length;sessionStorage.song=current
  const [title,desc,img,hue]=album[current]
  music.src='/assets/audio/0'+(current+1)+'.mp3';seek.value=0
  lcd.innerHTML='<span>CD 0'+(current+1)+'　<b>0:00</b></span><div>'+title+'</div>'
  lcd.append(bars)
  disc.style.filter='hue-rotate('+hue+'deg)'
  let badge=disc.querySelector(".albumBadge");if(!badge){badge=make("img","albumBadge","");badge.alt="";disc.append(badge)}badge.src="/assets/icons/"+img+".svg"
  disc.querySelectorAll('text')[1].textContent='no. 0'+(current+1)
  $('.charm').innerHTML=icon(img)
  sync()
 }
 function start(){
  if(!enabled)sound(true,true)
  else if(!sessionStorage.booted)cue('start')
  sessionStorage.booted='yes'
  if(!music.currentTime)cue('spin')
  if(!context&&window.AudioContext){
   try{
    context=new AudioContext();analyser=context.createAnalyser();analyser.fftSize=256
    bins=new Uint8Array(analyser.frequencyBinCount)
    context.createMediaElementSource(music).connect(analyser).connect(context.destination)
   }catch{}
  }
  context?.resume()
  music.play().catch(err=>{if(err.name!=='AbortError')caption.textContent='Couldn’t play. Tap to retry.'})
 }
 window.toggle=()=>music.paused?start():music.pause()
 window.step=n=>{const resume=!music.paused;choose(current+n);if(resume)start()}
 music.onplay=sync;music.onpause=sync
 music.onended=()=>{choose(current+1);if(!music.muted)start()}
 music.ontimeupdate=()=>{seek.value=music.currentTime;lcd.querySelector('b').textContent=clockTime(music.currentTime)}
 music.onloadedmetadata=()=>seek.max=music.duration
 songs.forEach((b,i)=>b.onclick=()=>{if(i!==current)choose(i);window.toggle()})
 lcd.onclick=()=>{if(songs.length)songs[current].focus();else location.href='/radio'}
 choose(current)
}

import '../styles/shell.css';
import './style.css';
import './recruiter.css';
import { generateCrtBarrelMap } from '../core/crt.js';
import { renderExperience, renderCompetitions } from './recruiter-sections.js';
import gsap from 'gsap';
import { channelProjects,channelProjectsById,catalog } from './content.js';
import { createSoundController } from '../core/sound.js';
import { createGallery,tapeMarkup } from './gallery.js';
import { renderCase } from './case.js';
import { renderProfile } from './profile.js';
import { resolveChannelRoute } from './routes.js';
import { renderAtlas } from './atlas.js';
import { createProjectIndex } from './project-index.js';

document.body.className='personal-channel';
document.body.innerHTML=`<a class="channel-skip" href="#channel-main">Skip to content</a><div class="television tv-crt-authentic" id="simple-tv"><section class="screen-assembly"><div class="glass"><main id="channel-screen" aria-label="Khalil Mustafa’s personal channel"><div class="channel-crt-content"><header class="channel-nav"><a href="#work" class="channel-wordmark" aria-label="Khalil Mustafa, collection"><i aria-hidden="true"></i>K. MUSTAFA</a><nav aria-label="Portfolio"><a href="#work" data-nav="work">Projects</a><a href="#experience" data-nav="experience">Experience</a><a href="#competitions" data-nav="competitions">Competitions</a></nav></header><div id="channel-main" tabindex="-1"><section id="channel-collection" aria-label="Selected project collection"></section><div id="channel-pages" hidden></div></div><footer class="channel-footer"><span id="channel-context" hidden></span><a href="${catalog.contact.links.find(l=>l.id==='github').href}" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="${catalog.contact.links.find(l=>l.id==='linkedin').href}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="mailto:${catalog.contact.email.address}">Email ↗</a></footer></div><div class="channel-glass" aria-hidden="true"><div class="crt-scanlines"></div><div class="crt-phosphor-mask"></div><div class="crt-glass-curvature"></div></div><div id="channel-announcement" class="channel-sr" role="status" aria-live="polite"></div></main></div><img class="bezel" src="assets/bezel.png" alt="" draggable="false" fetchpriority="high"></section><aside class="controls" id="crt-touch-controls" aria-label="Television controls"><div class="channel-control"><span class="engraved">CHANNEL</span><div class="dial-face"><div class="dial-marks" id="simple-dial-marks" aria-hidden="true"></div><button id="simple-dial" class="channel-dial" type="button" aria-label="Switch channel"><span class="dial-grip"></span></button></div><span class="dial-tip">TURN · SCROLL · ← →</span></div><nav class="channel-buttons" aria-label="Channels">${["Projects","Experience","Competitions"].map((name,i)=>`<button class="channel-button" data-crt="channel-${name.toLowerCase()}"><i class="button-led" aria-hidden="true"></i><span class="number">0${i+1}</span>${name}</button>`).join("")}</nav><div class="speaker" aria-hidden="true">${"<span></span>".repeat(5)}</div><div class="bottom-controls"><div class="sound-control"><label class="engraved" for="simple-volume">SOUND</label><input type="range" id="simple-volume" min="0" max="100" value="0" aria-label="Sound volume"></div><div class="power-control"><span class="engraved">POWER</span><button class="power" id="simple-power" type="button" role="switch" aria-checked="true" aria-label="Television power"><span class="power-on">I</span><span class="power-off">O</span></button><span class="power-led"></span></div></div><div class="brand"><span></span>KHALIL<span></span></div><span class="model">PERSONAL CHANNEL · 02</span></aside></div>`;
document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute;left:-9999px;pointer-events:none;" aria-hidden="true">
    <defs>
      <filter id="crt-barrel-filter" x="-8%" y="-8%" width="116%" height="116%" filterUnits="objectBoundingBox">
        <feImage id="fe-crt-barrel-map" result="map" href="" preserveAspectRatio="none"/>
        <feDisplacementMap id="fe-crt-disp" in="SourceGraphic" in2="map" scale="14" xChannelSelector="R" yChannelSelector="G" result="displaced"/>
        <feGaussianBlur in="displaced" stdDeviation="0.18 0.04" result="softened"/>
        <feColorMatrix in="softened" type="matrix" values="
          1 0 0 0 0
          0 1 0 0 0
          0 0 1 0 0
          0.33 0.33 0.33 0 0" result="luma"/>
        <feComponentTransfer in="luma" result="brightPass">
          <feFuncA type="linear" slope="0.12" intercept="-0.02"/>
        </feComponentTransfer>
        <feGaussianBlur in="brightPass" stdDeviation="1.5" result="bloom"/>
        <feMerge>
          <feMergeNode in="softened"/>
          <feMergeNode in="bloom"/>
        </feMerge>
      </filter>
    </defs>
  </svg>`);
try {
 const map=document.getElementById('fe-crt-barrel-map');
 map.setAttribute('href',generateCrtBarrelMap());
 const mobileCrt=matchMedia('(max-width: 760px)');
 const resizeCrt=()=>document.getElementById('fe-crt-disp').setAttribute('scale',mobileCrt.matches?'8':'14');
 resizeCrt();mobileCrt.addEventListener('change',resizeCrt);
 document.body.classList.add('channel-crt-authentic');
}catch(error){console.warn('CRT optics unavailable',error);}
document.body.classList.add('simple-portfolio');
const touchControls=document.querySelector('#crt-touch-controls');
const channelIds=['projects','experience','competitions'];
const sound=createSoundController();
const dial=document.querySelector('#simple-dial'),power=document.querySelector('#simple-power');
document.querySelector('#simple-dial-marks').innerHTML=channelIds.map((_,i)=>`<span class="dial-mark" style="--angle:${-65+i*65}deg">0${i+1}</span>`).join('');
function switchChannel(delta){const i=channelIds.indexOf(channelForView());hardware('channel-'+channelIds[(i+delta+channelIds.length)%channelIds.length]);sound.clickSound();}
dial.addEventListener('click',()=>switchChannel(1));
dial.addEventListener('wheel',event=>{event.preventDefault();switchChannel(event.deltaY>0?1:-1);},{passive:false});
dial.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)){event.preventDefault();switchChannel(['ArrowLeft','ArrowUp'].includes(event.key)?-1:1);}});
document.querySelector('#simple-volume').addEventListener('input',event=>sound.setVolume(event.target.value));
power.addEventListener('click',()=>{const on=power.getAttribute('aria-checked')!=='true';power.setAttribute('aria-checked',String(on));document.querySelector('#simple-tv').classList.toggle('is-off',!on);screen.inert=!on;gallery?.setActive(on&&view==='work');sound.clickSound(true);});

function channelForView(){return view==='competitions'?'competitions':view==='experience'||view==='profile'||view==='atlas'?'experience':'projects';}
function syncControls(){const active=channelForView();touchControls.querySelectorAll('[data-crt^="channel-"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.crt==='channel-'+active)));const index=channelIds.indexOf(active);document.querySelector('#simple-dial').style.transform=`rotate(${-65+index*65}deg)`;document.querySelectorAll('.dial-mark').forEach((mark,i)=>mark.classList.toggle('active',i===index));}
touchControls.addEventListener('click',event=>{const b=event.target.closest('[data-crt]');if(b){hardware(b.dataset.crt);sound.clickSound();}});
const screen=document.querySelector('#channel-screen'),collection=document.querySelector('#channel-collection'),pages=document.querySelector('#channel-pages'),reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let gallery,projectIndex,page=null,view='work',projectId=null,selectedIndex=0,transition=null,ghost=null,disposed=false,ready=false,routeVersion=0,appliedHash=null,currentSection=null;
function cancelTransition(){transition?.kill();transition=null;ghost?.remove();ghost=null;gsap.set(pages,{clearProps:'opacity'});gsap.set(collection,{clearProps:'opacity'});screen.removeAttribute('data-transition');}
function focusPage(){const target=view==='work'?collection.querySelector('.collection-stage'):page?.focusTarget??page?.querySelector('h1')??page;if(target){if(view!=='work')target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}}
function hardware(id){
 if(id==='enter'){navigate('#work');return;}
 if(id==='dial'){const current=channelForView();return hardware('channel-'+channelIds[(channelIds.indexOf(current)+1)%channelIds.length]);}

 const action=id.replace('channel-','');const hash=({projects:'#work',experience:'#experience',competitions:'#competitions'})[action];if(hash)navigate(hash);
}
gallery=createGallery({mount:collection,projects:channelProjects,reducedMotion,onSelect:index=>{selectedIndex=index;const p=channelProjects[index];document.querySelector('#channel-context').textContent=p.medium;if(ready&&view==='work'){window.history.replaceState({...window.history.state,selectedIndex:index},'',location.href);document.querySelector('#channel-announcement').textContent=`${p.title}, project ${index+1} of ${channelProjects.length}`;}},onOpen:(id,card)=>navigate(`#projects/${id}`,{origin:card}),onIndex:trigger=>{cancelTransition();projectIndex.open(trigger);}});
gallery.select(1,{immediate:true});
projectIndex=createProjectIndex({host:document.querySelector('#channel-main'),backgrounds:[document.querySelector('.channel-nav'),collection,pages,document.querySelector('.channel-footer'),touchControls],projects:channelProjects,canOpen:()=>view==='work',onVisibility:open=>{if(open)gallery.select(gallery.getSelected(),{immediate:true});gallery.setActive(!open&&view==='work');},onOpen:id=>{const index=channelProjects.findIndex(p=>p.id===id);gallery.select(index,{immediate:true});navigate(`#projects/${id}`,{origin:gallery.getCard(index)});}});
function makeGhost(project,rect){const bounds=screen.getBoundingClientRect(),element=document.createElement('div');element.className='project-tape tape-ghost';element.dataset.project=project.id;element.innerHTML=tapeMarkup(project);element.setAttribute('aria-hidden','true');element.style.setProperty('--tape-width',`${rect.width}px`);Object.assign(element.style,{left:`${rect.left-bounds.left}px`,top:`${rect.top-bounds.top}px`,width:`${rect.width}px`,height:`${rect.height}px`});screen.append(element);ghost=element;return element;}
const resolve=hash=>{if(hash==='#experience'||hash==='#atlas')return {view:'experience'};if(hash==='#competitions'||hash==='#certifications'||hash==='#credentials')return {view:'competitions'};return resolveChannelRoute(hash,channelProjectsById);};
function navigate(hash,{history=true,origin=null,immediate=false}={}){
 if(['#room','#home'].includes(hash))hash='#work';
 if(power.getAttribute('aria-checked')==='false'){power.setAttribute('aria-checked','true');document.querySelector('#simple-tv').classList.remove('is-off');screen.inert=false;}
 const route=resolve(hash),previous=view,previousProject=projectId,version=++routeVersion;appliedHash=hash;projectIndex?.close({restoreFocus:false});
 const closing=route.view==='work'&&previous==='case';
 const closeRect=closing?page?.querySelector('.case-hero-media')?.getBoundingClientRect():null;
 const originRect=origin?.getBoundingClientRect();cancelTransition();page?.dispose?.();page=null;view=route.view;currentSection=route.section??null;projectId=route.projectId??null;
 if(history&&location.hash!==hash)window.history.pushState({selectedIndex},'',hash);
 collection.hidden=view!=='work';pages.hidden=view==='work';gallery.setActive(view==='work'&&power.getAttribute('aria-checked')==='true');pages.replaceChildren();
 if(view==='case'){
  const project=channelProjectsById[projectId],index=channelProjects.findIndex(p=>p.id===projectId);gallery.select(index,{immediate:true});page=renderCase(project,{reducedMotion});pages.append(page);document.title=`${project.title} — Khalil Mustafa`;document.querySelector('#channel-context').textContent=project.medium;
 }else if(view==='experience'){page=renderExperience({reducedMotion});pages.append(page);document.title='Experience — Khalil Mustafa';document.querySelector('#channel-context').textContent='Engineering / Amman ↔ Valencia';}
 else if(view==='competitions'){page=renderCompetitions();pages.append(page);document.title='Competitions — Khalil Mustafa';document.querySelector('#channel-context').textContent='Competition archive / 2025–26';}
 else if(view==='profile'){page=renderProfile({reducedMotion,section:route.section,school:route.school});pages.append(page);const label=({experience:'Experience',education:'Education',skills:'Skills',certifications:'Certifications',contact:'Contact'})[route.section]??'Profile';document.title=`${label} — Khalil Mustafa`;document.querySelector('#channel-context').textContent='Software / Amman ↔ Valencia';}
 else if(view==='atlas'){page=renderAtlas({reducedMotion});pages.append(page);document.title='Amman to Valencia — Khalil Mustafa';document.querySelector('#channel-context').textContent='Amman → Valencia · Erasmus+ 2026';}
 else{gallery.select(selectedIndex,{immediate:true});document.title='Khalil Mustafa — Personal Channel';document.querySelector('#channel-context').textContent=channelProjects[selectedIndex].medium;}
 document.querySelectorAll('[data-nav]').forEach(a=>{const current=a.dataset.nav===(channelForView()==='projects'?'work':channelForView());if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 syncControls();
 const wordmark=document.querySelector('.channel-wordmark');wordmark.innerHTML=view==='case'?'← Collection':'<i aria-hidden="true"></i>K. MUSTAFA';wordmark.toggleAttribute('data-return-collection',view==='case');wordmark.setAttribute('aria-label',view==='case'?'Back to project collection':'Khalil Mustafa, collection');if(view==='case')document.querySelector('#channel-context').textContent='Scroll to explore ↓';
 document.querySelector('#channel-announcement').textContent=view==='case'?`${channelProjectsById[projectId].title} opened`:view==='work'?'Project collection':view==='experience'?'Experience':view==='competitions'?'Competition records':view==='atlas'?'Amman to Valencia journey':'Profile';
 const focus=()=>{if(version!==routeVersion)return;if(page?.contains(document.activeElement)&&document.activeElement.matches('a,button,input,textarea,select,summary'))return;focusPage();};
 if(!immediate&&!reducedMotion.matches&&view==='case'&&originRect?.width){
  const project=channelProjectsById[projectId],element=makeGhost(project,originRect),bounds=screen.getBoundingClientRect(),destination=page.querySelector('.case-hero-media').getBoundingClientRect();screen.dataset.transition='opening';
  transition=gsap.timeline({onComplete:()=>{cancelTransition();focus();}}).set(pages,{opacity:0}).to(element,{left:destination.left-bounds.left,top:destination.top-bounds.top,width:destination.width,height:destination.height,duration:.7,ease:'power3.inOut'}).to(pages,{opacity:1,duration:.3},.38).to(element,{opacity:0,duration:.25},.48);
 }else if(!immediate&&!reducedMotion.matches&&closing&&closeRect?.width&&closeRect.bottom>screen.getBoundingClientRect().top&&closeRect.top<screen.getBoundingClientRect().bottom){
  const project=channelProjectsById[previousProject],destination=gallery.getCard(selectedIndex).getBoundingClientRect(),element=makeGhost(project,closeRect),bounds=screen.getBoundingClientRect();screen.dataset.transition='closing';
  transition=gsap.timeline({onComplete:()=>{cancelTransition();focus();}}).fromTo(collection,{opacity:0},{opacity:1,duration:.55}).to(element,{left:destination.left-bounds.left,top:destination.top-bounds.top,width:destination.width,height:destination.height,duration:.62,ease:'power3.inOut'},0).to(element,{opacity:0,duration:.2},.42);
 }else if(!immediate&&!reducedMotion.matches){transition=gsap.fromTo(view==='work'?collection:pages,{opacity:0},{opacity:1,duration:.32,ease:'power1.out',onComplete:()=>{cancelTransition();focus();}});}else if(!immediate)focus();
}
screen.addEventListener('click',event=>{const anchor=event.target.closest('a[href^="#"]');if(!anchor||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();navigate(anchor.getAttribute('href'));});
window.addEventListener('popstate',event=>{if(Number.isInteger(event.state?.selectedIndex)&&event.state.selectedIndex>=0&&event.state.selectedIndex<channelProjects.length)selectedIndex=event.state.selectedIndex;navigate(location.hash,{history:false});});window.addEventListener('hashchange',()=>{if(location.hash!==appliedHash)navigate(location.hash,{history:false});});
window.addEventListener('keydown',event=>{if(event.key==='Escape'&&view!=='work'&&!event.target.closest('video,input,textarea,select')){event.preventDefault();navigate('#work');}});

const motionPreference=()=>{cancelTransition();gallery.select(gallery.getSelected(),{immediate:true});};reducedMotion.addEventListener('change',motionPreference);
navigate(location.hash||'#work',{history:false,immediate:true});ready=true;focusPage();window.history.replaceState({...window.history.state,selectedIndex},'',location.href);
window.__personalChannel={get ready(){return ready;},get view(){return view;},get projectId(){return projectId;},get selectedIndex(){return selectedIndex;},get motion(){return gallery.getMotion();},get edition(){return 'simple-crt';}};
window.addEventListener('pagehide',event=>{if(event.persisted||disposed)return;disposed=true;cancelTransition();projectIndex.dispose();page?.dispose?.();gallery.dispose();reducedMotion.removeEventListener('change',motionPreference);});



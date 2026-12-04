import './style.css';
import './recruiter.css';
import { generateCrtBarrelMap } from '../core/crt.js';
import { renderExperience, renderCompetitions } from './recruiter-sections.js';
import gsap from 'gsap';
import { channelProjects,channelProjectsById,catalog } from './content.js';
import { createTvFrame } from './frame.js';
import { createGallery,tapeMarkup } from './gallery.js';
import { renderCase } from './case.js';
import { renderProfile } from './profile.js';
import { resolveChannelRoute } from './routes.js';
import { renderAtlas } from './atlas.js';
import { createProjectIndex } from './project-index.js';

document.body.className='personal-channel';
document.body.innerHTML=`<a class="channel-skip" href="#channel-main">Skip to content</a><canvas id="physical-crt" aria-label="The original cream and olive 3D television"></canvas><main id="channel-screen" aria-label="Khalil Mustafa’s personal channel"><div class="channel-crt-content"><header class="channel-nav"><a href="#work" class="channel-wordmark" aria-label="Khalil Mustafa, collection"><i aria-hidden="true"></i>K. MUSTAFA</a><nav aria-label="Portfolio"><a href="#work" data-nav="work">Projects</a><a href="#experience" data-nav="experience">Experience</a><a href="#competitions" data-nav="competitions">Competitions</a></nav></header><div id="channel-main" tabindex="-1"><section id="channel-collection" aria-label="Selected project collection"></section><div id="channel-pages" hidden></div></div><footer class="channel-footer"><span id="channel-context" hidden></span><a href="${catalog.contact.links.find(l=>l.id==='github').href}" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="${catalog.contact.links.find(l=>l.id==='linkedin').href}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="mailto:${catalog.contact.email.address}">Email ↗</a></footer></div><div class="channel-glass" aria-hidden="true"><div class="crt-scanlines"></div><div class="crt-phosphor-mask"></div><div class="crt-glass-curvature"></div></div><div id="channel-announcement" class="channel-sr" role="status" aria-live="polite"></div></main>`;
document.body.insertAdjacentHTML('beforeend',`<section id="desk-view" aria-label="Khalil’s retro desk"><header><span>Khalil Mustafa</span><a href="#work" id="desk-skip">Skip to the collection ↗</a></header><div class="desk-caption"><p>A little room.<br>A few things I’ve built.</p></div><div id="desk-enter-anchor"><button id="desk-enter">Enter ↗</button></div><footer><span>Amman, Jordan</span></footer></section><button id="desk-return" hidden>↙ Desk</button>`);
document.body.insertAdjacentHTML('beforeend',`<nav id="crt-touch-controls" aria-label="TV channel selector"><div class="crt-channel-keys"><button data-crt="channel-projects"><i aria-hidden="true"></i><span>Projects</span></button><button data-crt="channel-experience"><i aria-hidden="true"></i><span>Experience</span></button><button data-crt="channel-competitions"><i aria-hidden="true"></i><span>Competitions</span></button></div><div class="crt-speaker" aria-hidden="true"></div></nav>`);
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
document.body.dataset.desk='wide';
const touchControls=document.querySelector('#crt-touch-controls');
const channelIds=['projects','experience','competitions'];
function channelForView(){return view==='competitions'?'competitions':view==='experience'||view==='profile'||view==='atlas'?'experience':'projects';}
function syncControls(){const active=channelForView();touchControls.querySelectorAll('[data-crt^="channel-"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.crt==='channel-'+active)));frame?.setSelection(channelIds.indexOf(active));}
touchControls.addEventListener('click',event=>{const b=event.target.closest('[data-crt]');if(b)hardware(b.dataset.crt);});
const screen=document.querySelector('#channel-screen'),collection=document.querySelector('#channel-collection'),pages=document.querySelector('#channel-pages'),canvas=document.querySelector('#physical-crt'),reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const deskView=document.querySelector('#desk-view'),deskEnter=document.querySelector('#desk-enter'),deskAnchor=document.querySelector('#desk-enter-anchor'),deskReturn=document.querySelector('#desk-return');
let frame,gallery,projectIndex,page=null,view='work',projectId=null,selectedIndex=0,transition=null,ghost=null,disposed=false,ready=false,routeVersion=0,appliedHash=null,deskMoving=false,currentSection=null;
function cancelTransition(){transition?.kill();transition=null;ghost?.remove();ghost=null;gsap.set(pages,{clearProps:'opacity'});gsap.set(collection,{clearProps:'opacity'});screen.removeAttribute('data-transition');}
function focusPage(){if(frame&&frame.progress<.999)return;const target=view==='work'?collection.querySelector('.collection-stage'):page?.focusTarget??page?.querySelector('h1')??page;if(target){if(view!=='work')target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}}
function layout(rect,{cameraMoving=false,progress=1}={}){const interrupted=!cameraMoving&&Boolean(transition),version=routeVersion;if(!cameraMoving)cancelTransition();const placement={left:`${rect.x}px`,top:`${rect.y}px`,width:`${rect.width}px`,height:`${rect.height}px`};Object.assign(screen.style,placement,{opacity:String(Math.max(0,Math.min(1,(progress-.78)/.22))),visibility:progress>.78?'visible':'hidden'});Object.assign(deskAnchor.style,placement);deskView.style.opacity=String(1-Math.min(1,progress*3));screen.dataset.compact=String(innerWidth<900);if(interrupted)queueMicrotask(()=>{if(version===routeVersion&&!disposed)focusPage();});}
function deskState(inside,moving){deskMoving=moving;document.body.dataset.desk=moving?(inside?'entering':'leaving'):(inside?'inside':'wide');deskView.inert=inside||moving;screen.inert=!inside||moving;deskReturn.hidden=!inside&&!moving;touchControls.inert=!inside||moving;gallery?.setActive(inside&&!moving&&view==='work');if(ready&&!moving){if(inside)focusPage();else deskEnter.focus({preventScroll:true});}}
function fallback(){document.body.classList.add('channel-fallback');canvas.hidden=true;deskState(true,false);const resize=()=>layout({x:12,y:18,width:innerWidth-24,height:innerHeight-36});resize();window.addEventListener('resize',resize);deskReturn.hidden=true;}
function hardware(id){
 if(id==='enter'){navigate('#work');return;}
 if(id==='dial'){const current=channelForView();return hardware('channel-'+channelIds[(channelIds.indexOf(current)+1)%channelIds.length]);}
 if(id==='power'){if(frame)navigate(frame.isEntered?'#room':'#work');return;}
 const action=id.replace('channel-','');const hash=({projects:'#work',experience:'#experience',competitions:'#competitions'})[action];if(hash)navigate(hash);
}
frame=createTvFrame({canvas,onLayout:layout,onControl:hardware,onUnavailable:fallback,onState:deskState});
gallery=createGallery({mount:collection,projects:channelProjects,reducedMotion,onSelect:index=>{selectedIndex=index;const p=channelProjects[index];document.querySelector('#channel-context').textContent=p.medium;if(ready&&view==='work'){window.history.replaceState({...window.history.state,selectedIndex:index},'',location.href);document.querySelector('#channel-announcement').textContent=`${p.title}, project ${index+1} of ${channelProjects.length}`;}},onOpen:(id,card)=>navigate(`#projects/${id}`,{origin:card}),onIndex:trigger=>{cancelTransition();projectIndex.open(trigger);}});
gallery.select(1,{immediate:true});
projectIndex=createProjectIndex({host:document.querySelector('#channel-main'),backgrounds:[document.querySelector('.channel-nav'),collection,pages,document.querySelector('.channel-footer'),canvas,deskReturn,touchControls],projects:channelProjects,canOpen:()=>view==='work'&&(!frame||(frame.isEntered&&frame.progress===1)),onVisibility:open=>{if(open)gallery.select(gallery.getSelected(),{immediate:true});gallery.setActive(!open&&view==='work'&&(!frame||(frame.isEntered&&frame.progress===1)));},onOpen:id=>{const index=channelProjects.findIndex(p=>p.id===id);gallery.select(index,{immediate:true});navigate(`#projects/${id}`,{origin:gallery.getCard(index)});}});
function makeGhost(project,rect){const bounds=screen.getBoundingClientRect(),element=document.createElement('div');element.className='project-tape tape-ghost';element.dataset.project=project.id;element.innerHTML=tapeMarkup(project);element.setAttribute('aria-hidden','true');element.style.setProperty('--tape-width',`${rect.width}px`);Object.assign(element.style,{left:`${rect.left-bounds.left}px`,top:`${rect.top-bounds.top}px`,width:`${rect.width}px`,height:`${rect.height}px`});screen.append(element);ghost=element;return element;}
const resolve=hash=>{if(hash==='#experience'||hash==='#atlas')return {view:'experience'};if(hash==='#competitions'||hash==='#certifications'||hash==='#credentials')return {view:'competitions'};return resolveChannelRoute(hash,channelProjectsById);};
function navigate(hash,{history=true,origin=null,immediate=false}={}){
 const route=resolve(hash),previous=view,previousProject=projectId,version=++routeVersion;appliedHash=hash;projectIndex?.close({restoreFocus:false});
 const closing=route.view==='work'&&previous==='case';
 const closeRect=closing?page?.querySelector('.case-hero-media')?.getBoundingClientRect():null;
 const originRect=origin?.getBoundingClientRect();cancelTransition();page?.dispose?.();page=null;view=route.view;currentSection=route.section??null;projectId=route.projectId??null;
 const wantsInside=!['#room','#home'].includes(hash);if(frame&&(frame.isEntered!==wantsInside||immediate))frame.setEntered(wantsInside,{immediate});
 if(history&&location.hash!==hash)window.history.pushState({selectedIndex},'',hash);
 collection.hidden=view!=='work';pages.hidden=view==='work';gallery.setActive(view==='work'&&(!frame||(frame.isEntered&&frame.progress===1)));pages.replaceChildren();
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
deskEnter.addEventListener('click',()=>navigate('#work'));document.querySelector('#desk-skip').addEventListener('click',event=>{event.preventDefault();navigate('#work',{immediate:true});});deskReturn.addEventListener('click',()=>navigate('#room'));
window.addEventListener('keydown',event=>{if(event.key!=='Escape'||event.target.closest('video,input,textarea,select'))return;if(frame&&(deskMoving||view==='work')&&frame.progress>0){event.preventDefault();navigate('#room');}else if(view!=='work'){event.preventDefault();navigate('#work');}});

const motionPreference=()=>{cancelTransition();gallery.select(gallery.getSelected(),{immediate:true});};reducedMotion.addEventListener('change',motionPreference);
navigate(location.hash||'#work',{history:false,immediate:true});ready=true;if(!frame||frame.isEntered)focusPage();window.history.replaceState({...window.history.state,selectedIndex},'',location.href);
window.__personalChannel={get ready(){return ready;},get view(){return view;},get projectId(){return projectId;},get selectedIndex(){return selectedIndex;},get motion(){return gallery.getMotion();},get desk(){return {progress:frame?.progress??1,inside:frame?.isEntered??true,moving:deskMoving};},get frame(){return frame?.metrics()??{fallback:true};}};
window.addEventListener('pagehide',event=>{if(event.persisted||disposed)return;disposed=true;cancelTransition();projectIndex.dispose();page?.dispose?.();gallery.dispose();frame?.dispose();reducedMotion.removeEventListener('change',motionPreference);});



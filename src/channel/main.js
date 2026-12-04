import '../styles/main.css';
import './style.css';
import './recruiter.css';
import { createCrtController } from '../core/crt.js';
import { createTvController } from '../core/tv-controller.js';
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

document.body.className='personal-channel simple-portfolio';
document.body.innerHTML=`<svg width="0" height="0" style="position:absolute;left:-9999px;pointer-events:none;" aria-hidden="true">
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
  </svg>

  <main class="television tv-crt-authentic" id="tv" aria-label="Interactive television portfolio">
    <section class="screen-assembly" aria-label="Television screen">
      <div class="glass" id="glass">
        <div class="phosphor" id="phosphor">
          <div class="crt-screen-content-wrapper crt-warp">
            <header class="screen-header">
              <a class="channel-wordmark" href="#work" aria-label="Khalil Mustafa, collection">KHALIL / PERSONAL CHANNEL</a>
              <span class="header-loc">AMMAN, JORDAN</span>
              <div class="screen-header-right">
                <button type="button" class="header-search-btn" id="cmd-tuner-trigger" aria-label="Search channels, projects, and skills (Shortcut /)" aria-controls="cmd-tuner-modal" aria-expanded="false">
                  <svg class="ui-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.6"/><path d="M10.5 10.5L14 14"/></svg>
                  <span>SEARCH</span>
                  <kbd class="header-search-kbd">/</kbd>
                </button>
                <span id="channel-tag">CH 01</span>
              </div>
            </header>
            <div class="screen-progress-track" aria-hidden="true">
              <div class="screen-progress-bar" id="screen-progress-bar"></div>
            </div>
            <div class="screen-content" id="screen-content" role="region" tabindex="0" aria-label="Channel content"><div id="channel-screen"><div id="channel-main" tabindex="-1"><section id="channel-collection" aria-label="Selected project collection"></section><div id="channel-pages" hidden></div></div><span id="channel-context" hidden></span><div id="channel-announcement" class="channel-sr" role="status" aria-live="polite"></div></div></div>
            <footer class="screen-footer">
              <span class="footer-signal-status"><i class="signal-dot"></i> SIGNAL FOUND</span>
              <button type="button" class="footer-scroll-cue" id="scroll-cue-btn" hidden aria-label="Scroll down for more channel content">▼ SCROLL FOR MORE</button>
              <span class="hint" id="footer-static-hint">TURN DIAL · KEYS 1–3 · / SEARCH</span><span class="simple-contact-links"><a href="${catalog.contact.links.find(l=>l.id==='github').href}" target="_blank" rel="noopener noreferrer">GitHub</a> · <a href="${catalog.contact.links.find(l=>l.id==='linkedin').href}" target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href="mailto:${catalog.contact.email.address}">Email</a></span>
              <div class="screen-footer-actions">
                <button type="button" id="footer-sound-toggle" class="crt-preset-btn footer-sfx-btn" aria-pressed="false" title="Toggle interactive retro UI sound effects">SFX: <span id="footer-sound-label">OFF</span></button>
                <button type="button" id="crt-preset-toggle" class="crt-preset-btn" title="Toggle CRT rendering preset: Authentic / Performance / Off">CRT: <span id="crt-preset-label">AUTHENTIC</span></button>
                <button type="button" id="blank-toggle" aria-pressed="false">BLANK SCREEN</button>
              </div>
            </footer>
            <div class="cmd-tuner-modal" id="cmd-tuner-modal" role="dialog" aria-modal="true" aria-label="Broadcast frequency search" hidden></div>
          </div>
          <div class="channel-osd" id="channel-osd" aria-hidden="true">
            <span class="channel-osd-led"></span>
            <span class="channel-osd-code" id="channel-osd-code">CH 01</span>
            <span class="channel-osd-sep">//</span>
            <span class="channel-osd-name" id="channel-osd-name">HOME</span>
          </div>
          <div class="volume-osd" id="volume-osd" aria-hidden="true">
            <span>SOUND</span>
            <div class="volume-bars" id="volume-bars"></div>
            <span id="volume-value">00</span>
          </div>
        </div>
        <div class="crt-scanlines" aria-hidden="true"></div>
        <div class="crt-phosphor-mask" aria-hidden="true"></div>
        <div class="crt-glass-curvature" aria-hidden="true"></div>
        <div class="tuning" id="tuning" aria-hidden="true"></div>
        <div class="standby" id="standby" aria-hidden="true"><span>STANDBY</span></div>
      </div>
      <img class="bezel" src="assets/bezel.png" alt="" draggable="false" fetchpriority="high" decoding="async">
    </section>

    <aside class="controls" aria-label="TV controls">
      <div class="channel-control">
        <span class="engraved">CHANNEL</span>
        <div class="dial-face" id="dial-face">
          <div class="dial-marks" id="dial-marks" aria-hidden="true"></div>
          <div id="channel-dial" class="channel-dial" role="slider" tabindex="0" aria-label="Channel dial" aria-valuemin="1" aria-valuemax="7" aria-valuenow="1" aria-valuetext="Home" aria-describedby="dial-tip">
            <div class="dial-grip"></div>
          </div>
        </div>
        <span class="dial-tip" id="dial-tip">DRAG · SCROLL · ← →</span>
      </div>

      <nav class="channel-buttons" id="channel-buttons" aria-label="Channels"></nav>

      <div class="speaker" aria-hidden="true">
        <span></span><span></span><span></span><span></span><span></span>
      </div>

      <div class="bottom-controls">
        <div class="sound-control">
          <label class="engraved" for="volume">SOUND <output id="volume-label">OFF</output></label>
          <div class="sound-knob" id="sound-knob" role="slider" tabindex="0" aria-label="Sound volume knob" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
            <div class="sound-pointer"></div>
          </div>
          <input id="volume" type="range" min="0" max="100" value="0" aria-label="Sound volume">
        </div>
        <div class="power-control">
          <span class="engraved">POWER</span>
          <button type="button" id="power" class="power" role="switch" aria-checked="true" aria-label="Television power">
            <span class="power-on">I</span>
            <span class="power-off">O</span>
          </button>
          <span class="power-led" aria-hidden="true"></span>
        </div>
      </div>

      <div class="brand"><span></span>KHALIL<span></span></div>
      <span class="model">PERSONAL CHANNEL · 01</span>
    </aside>
  </main><p class="sr-only" id="status" role="status"></p>`;
const screen=document.querySelector('#channel-screen'),collection=document.querySelector('#channel-collection'),pages=document.querySelector('#channel-pages'),reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const touchControls=document.querySelector('.controls');
const channelIds=['projects','experience','competitions'];
const sound=createSoundController();
let gallery,projectIndex,page=null,view='work',projectId=null,selectedIndex=0,transition=null,ghost=null,disposed=false,ready=false,routeVersion=0,appliedHash=null,currentSection=null;
const tv=createTvController({sound,channels:channelIds.map((slug,index)=>({slug,index,label:slug[0].toUpperCase()+slug.slice(1)})),onSelectChannel:index=>{index=Math.max(0,Math.min(channelIds.length-1,index));const target=channelIds[index];if(target===channelForView()&&view!=='case')return;navigate(target==='projects'?'#work':'#'+target);tv.triggerTuningEffect();}});
tv.init();
const crt=createCrtController({tvElement:document.querySelector('#tv'),onToggleSound:()=>sound.clickSound()});crt.init();
document.querySelector('#power').addEventListener('click',()=>gallery?.setActive(tv.isPowered()&&view==='work'));
document.querySelector('#blank-toggle').addEventListener('click',()=>gallery?.setActive(tv.isPowered()&&!document.querySelector('#tv').classList.contains('is-blank')&&view==='work'));
document.querySelector('#cmd-tuner-trigger').addEventListener('click',event=>{if(view!=='work')navigate('#work',{immediate:true});projectIndex?.open(event.currentTarget);});
function channelForView(){return view==='competitions'?'competitions':view==='experience'||view==='profile'||view==='atlas'?'experience':'projects';}
function syncControls(){tv.syncShellState(channelIds.indexOf(channelForView()),view==='case'?channelProjectsById[projectId]?.title:null);}
function cancelTransition(){transition?.kill();transition=null;ghost?.remove();ghost=null;gsap.set(pages,{clearProps:'opacity'});gsap.set(collection,{clearProps:'opacity'});screen.removeAttribute('data-transition');}
function focusPage(){const target=view==='work'?collection.querySelector('.collection-stage'):page?.focusTarget??page?.querySelector('h1')??page;if(target){if(view!=='work')target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}}
gallery=createGallery({mount:collection,projects:channelProjects,reducedMotion,onSelect:index=>{selectedIndex=index;const p=channelProjects[index];document.querySelector('#channel-context').textContent=p.medium;if(ready&&view==='work'){window.history.replaceState({...window.history.state,selectedIndex:index},'',location.href);document.querySelector('#channel-announcement').textContent=`${p.title}, project ${index+1} of ${channelProjects.length}`;}},onOpen:(id,card)=>navigate(`#projects/${id}`,{origin:card}),onIndex:trigger=>{cancelTransition();projectIndex.open(trigger);}});
gallery.select(1,{immediate:true});
projectIndex=createProjectIndex({host:document.querySelector('#channel-main'),backgrounds:[document.querySelector('.screen-header'),collection,pages,document.querySelector('.screen-footer'),touchControls],projects:channelProjects,canOpen:()=>view==='work'&&tv.isPowered()&&!document.querySelector('#tv').classList.contains('is-blank'),onVisibility:open=>{if(open)gallery.select(gallery.getSelected(),{immediate:true});gallery.setActive(!open&&view==='work');},onOpen:id=>{const index=channelProjects.findIndex(p=>p.id===id);gallery.select(index,{immediate:true});navigate(`#projects/${id}`,{origin:gallery.getCard(index)});}});
function makeGhost(project,rect){const bounds=screen.getBoundingClientRect(),element=document.createElement('div');element.className='project-tape tape-ghost';element.dataset.project=project.id;element.innerHTML=tapeMarkup(project);element.setAttribute('aria-hidden','true');element.style.setProperty('--tape-width',`${rect.width}px`);Object.assign(element.style,{left:`${rect.left-bounds.left}px`,top:`${rect.top-bounds.top}px`,width:`${rect.width}px`,height:`${rect.height}px`});screen.append(element);ghost=element;return element;}
const resolve=hash=>{if(hash==='#experience'||hash==='#atlas')return {view:'experience'};if(hash==='#competitions'||hash==='#certifications'||hash==='#credentials')return {view:'competitions'};return resolveChannelRoute(hash,channelProjectsById);};
function navigate(hash,{history=true,origin=null,immediate=false}={}){
 if(['#room','#home'].includes(hash))hash='#work';
 const route=resolve(hash),previous=view,previousProject=projectId,version=++routeVersion;appliedHash=hash;projectIndex?.close({restoreFocus:false});
 const closing=route.view==='work'&&previous==='case';
 const closeRect=closing?page?.querySelector('.case-hero-media')?.getBoundingClientRect():null;
 const originRect=origin?.getBoundingClientRect();cancelTransition();page?.dispose?.();page=null;view=route.view;currentSection=route.section??null;projectId=route.projectId??null;
 if(history&&location.hash!==hash)window.history.pushState({selectedIndex},'',hash);
 collection.hidden=view!=='work';pages.hidden=view==='work';gallery.setActive(view==='work'&&tv.isPowered()&&!document.querySelector('#tv').classList.contains('is-blank'));pages.replaceChildren();
 if(view==='case'){
  const project=channelProjectsById[projectId],index=channelProjects.findIndex(p=>p.id===projectId);gallery.select(index,{immediate:true});page=renderCase(project,{reducedMotion});pages.append(page);document.title=`${project.title} — Khalil Mustafa`;document.querySelector('#channel-context').textContent=project.medium;
 }else if(view==='experience'){page=renderExperience({reducedMotion});pages.append(page);document.title='Experience — Khalil Mustafa';document.querySelector('#channel-context').textContent='Engineering / Amman ↔ Valencia';}
 else if(view==='competitions'){page=renderCompetitions();pages.append(page);document.title='Competitions — Khalil Mustafa';document.querySelector('#channel-context').textContent='Competition archive / 2025–26';}
 else if(view==='profile'){page=renderProfile({reducedMotion,section:route.section,school:route.school});pages.append(page);const label=({experience:'Experience',education:'Education',skills:'Skills',certifications:'Certifications',contact:'Contact'})[route.section]??'Profile';document.title=`${label} — Khalil Mustafa`;document.querySelector('#channel-context').textContent='Software / Amman ↔ Valencia';}
 else if(view==='atlas'){page=renderAtlas({reducedMotion});pages.append(page);document.title='Amman to Valencia — Khalil Mustafa';document.querySelector('#channel-context').textContent='Amman → Valencia · Erasmus+ 2026';}
 else{gallery.select(selectedIndex,{immediate:true});document.title='Khalil Mustafa — Personal Channel';document.querySelector('#channel-context').textContent=channelProjects[selectedIndex].medium;}
 document.querySelectorAll('[data-nav]').forEach(a=>{const current=a.dataset.nav===(channelForView()==='projects'?'work':channelForView());if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 syncControls();
 const wordmark=document.querySelector('.channel-wordmark');wordmark.innerHTML=view==='case'?'← Collection':'KHALIL / PERSONAL CHANNEL';wordmark.toggleAttribute('data-return-collection',view==='case');wordmark.setAttribute('aria-label',view==='case'?'Back to project collection':'Khalil Mustafa, collection');if(view==='case')document.querySelector('#channel-context').textContent='Scroll to explore ↓';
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
document.querySelector('.crt-screen-content-wrapper').addEventListener('click',event=>{const anchor=event.target.closest('a[href^="#"]');if(!anchor||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();navigate(anchor.getAttribute('href'));});
window.addEventListener('popstate',event=>{if(Number.isInteger(event.state?.selectedIndex)&&event.state.selectedIndex>=0&&event.state.selectedIndex<channelProjects.length)selectedIndex=event.state.selectedIndex;navigate(location.hash,{history:false});});window.addEventListener('hashchange',()=>{if(location.hash!==appliedHash)navigate(location.hash,{history:false});});
window.addEventListener('keydown',event=>{if(event.key==='Escape'&&view!=='work'&&!event.target.closest('video,input,textarea,select')){event.preventDefault();navigate('#work');}});

const motionPreference=()=>{cancelTransition();gallery.select(gallery.getSelected(),{immediate:true});};reducedMotion.addEventListener('change',motionPreference);
navigate(location.hash||'#work',{history:false,immediate:true});ready=true;focusPage();window.history.replaceState({...window.history.state,selectedIndex},'',location.href);
window.__personalChannel={get ready(){return ready;},get view(){return view;},get projectId(){return projectId;},get selectedIndex(){return selectedIndex;},get motion(){return gallery.getMotion();},get edition(){return 'simple-crt';}};
window.addEventListener('pagehide',event=>{if(event.persisted||disposed)return;disposed=true;cancelTransition();projectIndex.dispose();page?.dispose?.();gallery.dispose();reducedMotion.removeEventListener('change',motionPreference);});



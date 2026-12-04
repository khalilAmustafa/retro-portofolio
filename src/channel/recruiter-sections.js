import { catalog } from './content.js';
import { escapeHtml as e } from '../core/dom.js';
import { renderAtlas } from './atlas.js';

export function renderExperience({reducedMotion}) {
 const root=document.createElement('div');
 root.className='channel-scroll recruiter-experience';
 root.innerHTML='<header class="recruiter-heading"><span>CH 02 / FIELD NOTES</span><h1>Experience.</h1><p>Software engineering, product development and an international academic journey.</p></header>';
 const atlas=renderAtlas({reducedMotion});
 const map=document.createElement('div');map.className='recruiter-atlas';map.append(atlas);root.append(map);
 const history=document.createElement('section');history.className='recruiter-history';
 const roles=catalog.experience.filter(m=>!['competitive-programming','erasmus-upv-systems'].includes(m.id));
 history.innerHTML='<h2>Work & delivery.</h2>'+roles.map(m=>'<article><div class="recruiter-period">'+e(m.periodLabel)+'</div><div><h3>'+e(m.title)+'</h3><small>'+e(m.organization)+'</small><p>'+e(m.oneLineResult)+'</p><details><summary>Engineering contribution</summary><p>'+e(m.responsibility)+'</p><p>'+e(m.technicalDecisions)+'</p></details><div class="recruiter-project-links">'+m.relatedProjectIds.filter(id=>catalog.projects.some(p=>p.id===id)).map(id=>'<a href="#projects/'+e(id)+'">'+e(catalog.projects.find(p=>p.id===id).title)+' ↗</a>').join('')+'</div></div></article>').join('');
 history.querySelector('h2').insertAdjacentHTML('afterend','<article><div class="recruiter-period">2026</div><div><h3>Co-founder · VISION</h3><small>Product & software engineering</small><p>Building software products across education, applied AI and interactive experiences.</p><div class="recruiter-project-links"><a href="#projects/rooms">ROOMS ↗</a><a href="#projects/bandup">BandUp ↗</a></div></div></article>');
 root.append(history);
 const credentials=document.createElement('section');credentials.className='recruiter-credentials';credentials.innerHTML='<h2>Education & credentials.</h2>'+catalog.education.institutions.map(s=>'<p><strong>'+e(s.name)+'</strong><br>'+e(s.degreeOrProgram)+' · '+e(s.periodLabel)+'</p>').join('')+'<p><strong>AWS Certified Cloud Practitioner</strong> · May 2026</p><a href="assets/credentials/aws-cloud-practitioner.pdf" target="_blank" rel="noopener">View certificate ↗</a>';root.append(credentials);
 root.dispose=()=>atlas.dispose?.();root.focusTarget=root.querySelector('h1');return root;
}

export function renderCompetitions(){
 const root=document.createElement('div');root.className='channel-scroll recruiter-competitions';
 const entries=[
 {name:'SAKK',event:'Central Bank of Jordan AI Hackathon',stamp:'WINNER',kind:'award',date:'2026',copy:'AI-assisted cheque risk assessment and merchant credit decisions.',href:'https://github.com/L1iith/Sakk',external:true},
 {name:'ROOMS',event:'Replit AI Hackathon',stamp:'03 / PODIUM',kind:'award',date:'2026',copy:'Third-place team project: AI-assisted multiplayer learning.',href:'#projects/rooms'},
 {name:'Future Health Impact',event:'Impact Health Hackathon 2',stamp:'TOP 10',kind:'finalist',date:'2026',copy:'Colorectal cancer early-detection awareness and screening concept.'},
 {name:'Amman CPC',event:'Collegiate Programming Contest',stamp:'CONTESTANT',kind:'contest',date:'2025',copy:'Timed team algorithmic problem solving.'},
 {name:'IEEEXtreme 19.0',event:'IEEE Global Programming Competition',stamp:'24H',kind:'contest',date:'2025',copy:'Global 24-hour programming competition.'},
 {name:'AI & Engineering Sprints',event:'AI Week · Hack Ramadan · UNI Agents',stamp:'BUILDS',kind:'contest',date:'2025–26',copy:'Applied-AI and software prototypes built under competition constraints.'}
 ];
 root.innerHTML='<header class="recruiter-heading"><span>CH 03 / COMPETITION ARCHIVE</span><h1>Competition records.</h1><p>Building under pressure, competing in teams, and turning ideas into working prototypes.</p></header><div class="competition-board">'+entries.map((a,i)=>'<article class="competition-ticket" data-kind="'+a.kind+'"><div class="ticket-top"><span>ENTRY '+String(i+1).padStart(2,'0')+'</span><span>'+e(a.date)+'</span></div><div class="ticket-stamp">'+e(a.stamp)+'</div><h2>'+e(a.name)+'</h2><div class="ticket-event">'+e(a.event)+'</div><p>'+e(a.copy)+'</p><footer><span class="ticket-barcode" aria-hidden="true"></span>'+(a.href?'<a href="'+e(a.href)+'" '+(a.external?'target="_blank" rel="noopener noreferrer"':'')+'>Project ↗</a>':'<span>Competition record</span>')+'</footer></article>').join('')+'</div>';
 root.focusTarget=root.querySelector('h1');return root;
}

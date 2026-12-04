import { sakkPhoto } from './portfolio-photo-previews.js';
import roomsPhoto from './competition-rooms-photo.js';
import grandtechPhoto from './competition-grandtech-photo.js';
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
 history.querySelector('h2').insertAdjacentHTML('afterend','<article><div class="recruiter-period">2026</div><div><h3>Co-founder · VISION</h3><small>Product & software engineering</small><p>Building software products across education, FinTech, applied AI and interactive experiences.</p><div class="recruiter-project-links"><a href="#projects/rooms">ROOMS ↗</a><a href="#projects/bandup">BandUp ↗</a><a href="#projects/sakk">SAKK ↗</a><a href="#projects/balak">Balak ↗</a><a href="#projects/athar">Athar ↗</a></div></div></article>');
 root.append(history);
 const credentials=document.createElement('section');credentials.className='recruiter-credentials';credentials.innerHTML='<h2>Education & credentials.</h2>'+catalog.education.institutions.map(s=>'<p><strong>'+e(s.name)+'</strong><br>'+e(s.degreeOrProgram)+' · '+e(s.periodLabel)+'</p>').join('')+'<p><strong>AWS Certified Cloud Practitioner</strong> · May 2026</p><a href="assets/credentials/aws-cloud-practitioner.pdf" target="_blank" rel="noopener">View certificate ↗</a>';root.append(credentials);
 root.dispose=()=>atlas.dispose?.();root.focusTarget=root.querySelector('h1');return root;
}

export function renderCompetitions(){
 const root=document.createElement('div');root.className='channel-scroll recruiter-competitions';
 const entries=[
 {name:'SAKK',event:'Jo-FinCERT AI Hackathon · Central Bank of Jordan',stamp:'2ND PLACE WINNER',kind:'award',date:'2026',copy:'Won second place and a JOD 4,000 team prize for AI-assisted cheque risk assessment and merchant credit decisions.',href:'#projects/sakk',photo:sakkPhoto,proof:'https://jo.linkedin.com/in/yousef-kitaneh/ar'},
 {name:'ROOMS by VISION',event:'THE AI HACKATHON · Replit & Fikr Ventures',stamp:'3RD PLACE WINNER',kind:'award',date:'2026',copy:'Won third place with my co-founder Raed Khalil among 45+ teams and 180+ participants. We built AI-powered multiplayer learning games.',href:'#projects/rooms',photo:roomsPhoto,proof:'https://jo.linkedin.com/in/jalal-masoud-0b2610132/ar'},
 {name:'Balak · VISION',event:'GrandTech’26 · IEEE Computer Society, Hashemite University',stamp:'2ND PLACE WINNER',kind:'award',date:'2026',copy:'Won second place with Team VISION for an Arabic-first AI mental wellness application combining private conversations and voice analysis.',href:'#projects/balak',photo:grandtechPhoto,proof:'https://lnkd.in/p/d75AZJzk'},
 {name:'Future Health Impact',event:'Future Health Impact Hackathon 2026',stamp:'TOP 10 FINALIST',kind:'finalist',date:'2026',copy:'Our team qualified among the top 10 projects out of 35 teams with a colorectal cancer early-detection concept.',proof:'https://ps.linkedin.com/company/aspujordan'}
 ];
 root.innerHTML='<header class="recruiter-heading"><span>CH 03 / COMPETITION ARCHIVE</span><h1>Competition records.</h1><p>Building under pressure, competing in teams, and turning ideas into working prototypes.</p></header><div class="competition-board">'+entries.map((a,i)=>'<article class="competition-ticket" data-kind="'+a.kind+'"><div class="ticket-top"><span>ENTRY '+String(i+1).padStart(2,'0')+'</span><span>'+e(a.date)+'</span></div>'+(a.photo?'<figure class="ticket-photo"><img loading="lazy" src="'+e(a.photo)+'" alt="'+e(a.name)+' event photograph"></figure>':'')+'<div class="ticket-stamp">'+e(a.stamp)+'</div><h2>'+e(a.name)+'</h2><div class="ticket-event">'+e(a.event)+'</div><p>'+e(a.copy)+'</p><footer><span class="ticket-barcode" aria-hidden="true"></span>'+(a.href?'<a href="'+e(a.href)+'" '+(a.external?'target="_blank" rel="noopener noreferrer"':'')+'>Project ↗</a>':'<span>Competition record</span>')+(a.proof?'<a href="'+e(a.proof)+'" target="_blank" rel="noopener noreferrer">Evidence ↗</a>':'')+'</footer></article>').join('')+'</div>';
 root.focusTarget=root.querySelector('h1');return root;
}

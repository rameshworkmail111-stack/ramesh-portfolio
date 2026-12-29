import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Sparkles, BrainCircuit, Code2, Database, Layers3, ExternalLink, CheckCircle2, Send, X, Terminal, Activity, ChevronRight, Command, Cpu, Search } from 'lucide-react'
import Navbar from './components/Navbar'
import SectionHeading from './components/SectionHeading'
import { profile, projects, skillGroups, milestones, education, certifications } from './data/portfolio'

const projectLinks = {
  'Context-Aware Toxic Comment Detection': 'https://github.com/rameshworkmail111-stack/Context-Aware-Toxic-Comment-Detection-DL-Attention-Mechanisms-Transfer-Learning-',
  'CARGO AI — Shipment Risk Intelligence': 'https://github.com/Madhukunchala99/CargoAI-Agent',
  'Supporting Agent': 'https://github.com/rameshworkmail111-stack/supporting-agent-ai-it-support-system-langchain-langgraph-langsmith-',
}
const filters = ['All work', 'AI / ML', 'Agentic AI', 'Data', 'Full-stack']
const categoryFor = p => p.category.includes('AGENT') ? 'Agentic AI' : p.category.includes('DATA') ? 'Data' : p.category.includes('FULL-STACK') || p.category.includes('FRONTEND') || p.category.includes('BACKEND') ? 'Full-stack' : 'AI / ML'

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) { nodes.forEach(n => n.classList.add('is-visible')); return }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.12 })
    nodes.forEach(n => observer.observe(n))
    return () => observer.disconnect()
  }, [])
}

function NeuralVisual() {
  const nodes = [[10,42],[23,18],[25,68],[43,34],[47,76],[62,17],[66,51],[80,32],[87,69],[97,44]]
  const links = [[0,1],[0,2],[1,3],[2,3],[2,4],[3,5],[3,6],[4,6],[5,7],[6,7],[6,8],[7,9],[8,9],[1,5],[4,8]]
  return <div className="neural-stage" aria-label="Animated neural network illustration">
    <div className="neural-halo halo-a"/><div className="neural-halo halo-b"/>
    <svg className="neural-svg" viewBox="0 0 110 90" role="img" aria-hidden="true">
      {links.map(([a,b],i)=><line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className="neural-link" style={{animationDelay:`${i*90}ms`}}/>)}
      {nodes.map(([x,y],i)=><g key={i} className="neural-node" style={{animationDelay:`${i*140}ms`}}><circle cx={x} cy={y} r={i%3===0?2.3:1.5}/><circle cx={x} cy={y} r="5.2" className="node-pulse"/></g>)}
    </svg>
    <div className="neural-label label-one"><span className="tiny-dot"/> MODEL PIPELINE <b>ACTIVE</b></div>
    <div className="neural-label label-two"><Cpu size={13}/> DATA → INSIGHT → ACTION</div>
    <div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/>
  </div>
}

function Hero() {
 return <section id="home" className="hero container hero-updated">
  <div className="hero-copy">
   <div className="availability"><span className="pulse"/> OPEN TO AI/ML OPPORTUNITIES</div>
   <p className="hero-kicker">HELLO, I'M</p>
   <h1 className="hero-name">VALLE<br/><span>RAMESH.</span></h1>
   <h2>AI / ML Engineer <span className="hero-divider">—</span> <em>building intelligent systems.</em></h2>
   <p className="hero-description">Focused on Machine Learning, Deep Learning, NLP and Generative AI — turning complex problems into practical, evidence-driven solutions.</p>
   <div className="hero-actions"><a className="button button-primary" href="#projects">Explore selected work <ArrowUpRight size={17}/></a><a className="button button-ghost" href="#contact">Let's connect <ArrowRight size={16}/></a></div>
   <div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><span><MapPin size={15}/> India</span></div>
  </div>
  <div className="hero-visual hero-photo-visual">
   <div className="photo-aura"/><div className="photo-grid-lines"/>
   <div className="profile-frame"><img src="/images/profile.jpg" alt="Valle Ramesh — AI/ML Engineer"/></div>
   <div className="hero-float float-top"><BrainCircuit size={16}/><span><b>Applied AI</b><small>Models · Agents · Systems</small></span></div>
   <div className="hero-float float-bottom"><Activity size={16}/><span><b>Build / Evaluate / Improve</b><small>Project-driven engineering</small></span></div>
   <div className="visual-index">01 <span>AI / ML ENGINEERING</span></div>
  </div>
  <a href="#about" className="scroll-cue"><ArrowDown size={14}/> SCROLL TO EXPLORE</a>
 </section>
}
function Ticker(){return <div className="ticker"><div className="ticker-track">{Array.from({length:2}).map((_,i)=><span key={i}>MACHINE LEARNING <i>✳</i> DEEP LEARNING <i>✳</i> NATURAL LANGUAGE PROCESSING <i>✳</i> GENERATIVE AI <i>✳</i> AGENTIC SYSTEMS <i>✳</i> DATA ENGINEERING <i>✳</i></span>)}</div></div>}

function About(){
 return <section id="about" className="section container"><SectionHeading eyebrow="01 / THE ENGINEER" title={<>Curiosity, translated into <span className="gradient-text">working systems.</span></>} description="A practical learning journey shaped by experimentation, engineering fundamentals and real-world problem statements."/>
  <div className="about-grid"><article className="about-main panel" data-reveal><div className="panel-top"><span>PROFILE / 001</span><span className="live-indicator">● CURRENTLY LEARNING</span></div><h3>I enjoy solving the part between a promising idea and a dependable implementation.</h3><p>My approach moves from understanding the problem to exploring data, building and evaluating models, and shaping useful applications. I am especially interested in NLP, foundation models and agentic workflows.</p><p>I value measurable results, responsible AI practices, clean engineering and honest communication about what a system can — and cannot — do.</p><a className="text-link" href="#approach">Explore my engineering approach <ArrowUpRight size={15}/></a></article>
   <div className="about-stats"><div className="stat-card" data-reveal><BrainCircuit/><b>AI + ML</b><small>Core focus</small></div><div className="stat-card" data-reveal><Database/><b>Data-driven</b><small>Evidence first</small></div><div className="stat-card" data-reveal><Layers3/><b>End-to-end</b><small>From data to product</small></div><div className="stat-card" data-reveal><Sparkles/><b>Always learning</b><small>Build and iterate</small></div></div>
  </div>
 </section>
}

function Projects(){
 const [filter,setFilter]=useState('All work'), [selected,setSelected]=useState(null)
 const visible=useMemo(()=>projects.filter(p=>filter==='All work'||categoryFor(p)===filter),[filter])
 return <section id="projects" className="section section-alt"><div className="container"><SectionHeading eyebrow="02 / SELECTED WORK" title={<>Projects with a <span className="gradient-text">problem to solve.</span></>} description="Explore selected academic, personal and collaborative projects. Open a project to see its focus, approach and technology choices."/>
  <div className="project-toolbar"><div className="filter-tabs" role="tablist" aria-label="Filter projects">{filters.map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)} role="tab" aria-selected={filter===f}>{f}</button>)}</div><span className="result-count">{String(visible.length).padStart(2,'0')} PROJECTS</span></div>
  <div className="projects-grid">{visible.map((p,i)=><button type="button" className={`project-card accent-${p.accent}`} key={p.number} onClick={()=>setSelected(p)} data-reveal><div className="project-top"><span className="project-number">{p.number}</span><span className="project-category">{p.category}</span><span className="project-arrow"><ArrowUpRight size={18}/></span></div><h3>{p.title}</h3><p>{p.description}</p><div className="project-outcome"><CheckCircle2 size={15}/><span>{p.outcome}</span></div><div className="tag-list">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="card-open">OPEN CASE STUDY <ChevronRight size={14}/></div></button>)}</div>
  <p className="project-note">Project descriptions are concise summaries. Open each case study for context; repository links are shown only where a matching public repository is known.</p>
 </div>
 {selected&&<div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close"><X/></button><span className="eyebrow">PROJECT / {selected.number}</span><h2 id="modal-title">{selected.title}</h2><p>{selected.description}</p><div className="modal-block"><b>Engineering focus</b><span>{selected.outcome}</span></div><div className="modal-block"><b>Technology stack</b><div className="tag-list">{selected.stack.map(s=><span key={s}>{s}</span>)}</div></div><div className="modal-actions">{projectLinks[selected.title]?<a className="button button-primary" href={projectLinks[selected.title]} target="_blank" rel="noreferrer">View repository <Github size={16}/></a>:<span className="repo-note">Repository link not added yet</span>}<button className="button button-ghost" onClick={()=>setSelected(null)}>Close <X size={15}/></button></div></section></div>}
 </section>
}

function Skills(){
 const [active,setActive]=useState(0), icons=[Code2,Database,BrainCircuit,Layers3,Sparkles]
 return <section id="skills" className="section container"><SectionHeading eyebrow="03 / TECHNICAL TOOLKIT" title={<>A toolkit for <span className="gradient-text">building end to end.</span></>} description="Select a discipline to explore the technologies and methods I have worked with."/>
  <div className="skills-explorer" data-reveal><div className="skill-tabs">{skillGroups.map((g,i)=>{const Icon=icons[i%icons.length];return <button key={g.title} className={active===i?'selected':''} onClick={()=>setActive(i)}><Icon size={17}/><span>{g.title}</span><ChevronRight size={14}/></button>})}</div><div className="skill-detail"><div className="skill-detail-top"><span>SKILL CLUSTER / 0{active+1}</span><span>{String(skillGroups[active].items.length).padStart(2,'0')} TECHNOLOGIES</span></div><h3>{skillGroups[active].title}</h3><p>Tools and concepts used across learning exercises and project work.</p><div className="skill-cloud">{skillGroups[active].items.map((item,i)=><span key={item} style={{'--i':i}}>{item}</span>)}</div><div className="skill-footnote"><span className="tiny-dot"/> Select another category to explore</div></div></div>
 </section>
}

function Approach(){
 const steps=[['01','Understand','Define the user, business problem, constraints and success criteria.'],['02','Investigate','Explore data quality, patterns, assumptions and potential risks.'],['03','Build & evaluate','Choose a suitable baseline, validate rigorously and compare alternatives.'],['04','Deploy responsibly','Add access controls, human review, observability and clear limitations.']]
 return <section id="approach" className="section section-alt"><div className="container"><SectionHeading eyebrow="04 / ENGINEERING APPROACH" title={<>From question to <span className="gradient-text">reliable outcome.</span></>} description="A repeatable workflow for turning a problem statement into a solution that can be tested, explained and improved."/><div className="approach-grid">{steps.map(([n,t,d])=><article className="approach-card" key={n} data-reveal><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div><div className="approach-note"><Terminal size={17}/><p><b>Engineering principle</b> — a model or agent is only one component. Data quality, deterministic checks, evaluation, permissions and human accountability matter just as much.</p></div></div></section>
}

function Journey(){
 return <section id="journey" className="section container"><div className="journey-layout"><div><SectionHeading eyebrow="05 / THE JOURNEY" title={<>Learning by <span className="gradient-text">building.</span></>} description="A foundation shaped by education, professional experience and applied project work."/></div><div className="timeline">{milestones.map((m,i)=><article className="timeline-item" key={m.title} data-reveal><div className="timeline-marker">0{i+1}</div><div className="timeline-content"><span className="eyebrow">{m.period}</span><h3>{m.title}</h3><b>{m.organization}</b><p>{m.detail}</p></div></article>)}</div></div>
 <div className="credentials-grid"><div><SectionHeading eyebrow="ACADEMIC BACKGROUND" title={<>Education<span className="gradient-text">.</span></>}/><div className="credential-list">{education.map(item=><article className="credential-card" key={item.institution}><span className="eyebrow">{item.period} · {item.location}</span><h3>{item.institution}</h3><p>{item.qualification}</p><b>{item.score}</b></article>)}</div></div><div><SectionHeading eyebrow="CERTIFICATIONS" title={<>Credentials<span className="gradient-text">.</span></>}/><div className="credential-list">{certifications.map(item=><article className="credential-card" key={item.name}><span className="eyebrow">{item.issuer}</span><h3>{item.name}</h3></article>)}</div></div></div>
 </section>
}

function Contact(){return <section id="contact" className="section container"><div className="contact-panel" data-reveal><div className="contact-glow"/><div className="contact-content"><span className="eyebrow">06 / LET'S CONNECT</span><h2>Have a problem<br/>worth <span className="gradient-text">solving?</span></h2><p>Interested in AI/ML, collaborative projects or new opportunities? Let's exchange ideas and build something useful.</p><a className="button button-primary" href={`mailto:${profile.email}?subject=Let's%20connect`}>Start a conversation <Send size={16}/></a></div><div className="contact-details"><a href={`mailto:${profile.email}`}><Mail size={16}/>{profile.email}<ArrowUpRight size={14}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/>LinkedIn<ArrowUpRight size={14}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/>GitHub<ArrowUpRight size={14}/></a></div></div></section>}

function Footer(){return <footer className="footer container"><a className="brand" href="#home"><span className="brand-mark">VR</span><span>valle<span className="muted">.dev</span></span></a><span>Designed with curiosity. Built with intent.</span><a href="#home">Back to top ↑</a><small>© {new Date().getFullYear()} Valle Ramesh</small></footer>}

export default function App(){useReveal();return <><Navbar/><main><Hero/><Ticker/><About/><Projects/><Skills/><Approach/><Journey/><Contact/></main><Footer/></>}

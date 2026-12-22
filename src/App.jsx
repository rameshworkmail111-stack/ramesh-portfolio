import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Sparkles, BrainCircuit, Code2, Database, Layers3, ExternalLink, CheckCircle2, Send } from 'lucide-react'
import Navbar from './components/Navbar'
import SectionHeading from './components/SectionHeading'
import { profile, projects, skillGroups, milestones, education, certifications } from './data/portfolio'

function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false)
  return <section id="home" className="hero container">
    <div className="hero-copy">
      <div className="availability"><span className="pulse"/> OPEN TO LEARNING & OPPORTUNITIES</div>
      <p className="hero-kicker">Hello, I’m</p>
      <h1>Valle <span>Ramesh.</span></h1>
      <h2>Building intelligent solutions<br/><em>with data & AI.</em></h2>
      <p className="hero-description">{profile.intro} I enjoy turning complex problems into practical, thoughtful technology.</p>
      <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button button-ghost" href="#contact">Get in touch <ArrowRight size={16}/></a></div>
      <div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><span><MapPin size={16}/> {profile.location}</span></div>
    </div>
    <div className="hero-visual">
      <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
      <div className="profile-frame">
        {!photoFailed ? <img src="/images/profile.jpg" alt="Valle Ramesh" onError={() => setPhotoFailed(true)}/> : <div className="photo-placeholder"><span>VR</span><small>YOUR PHOTO</small><p>Add your image at<br/><code>public/images/profile.jpg</code></p></div>}
      </div>
      <div className="float-card float-top"><span className="float-icon"><BrainCircuit size={18}/></span><div><b>AI / ML</b><small>Problem solving</small></div></div>
      <div className="float-card float-bottom"><span className="float-icon cyan"><Code2 size={18}/></span><div><b>Build · Learn · Iterate</b><small>Project-driven mindset</small></div></div>
      <div className="visual-caption"><span>01 / 05</span><span>CURIOUS BY DESIGN</span></div>
    </div>
    <a href="#about" className="scroll-cue"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
  </section>
}

function About() {
  return <section id="about" className="section container"><SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curiosity meets <span className="gradient-text">engineering.</span></>} description="I’m interested in the space where data, machine learning and useful products come together."/>
    <div className="about-grid"><div className="about-main panel"><span className="panel-index">01 — THE APPROACH</span><h3>From understanding the problem to building a working solution.</h3><p>My learning journey is centered on applying AI and data technologies to real-world use cases. I work across the project lifecycle — understanding the problem, exploring data, building models, evaluating results and shaping the solution into an application.</p><p>I value clear reasoning, responsible use of AI and solutions that are useful beyond a demo.</p><a className="text-link" href="#projects">See selected projects <ArrowUpRight size={16}/></a></div>
      <div className="about-stats"><div className="stat-card"><span className="stat-icon"><BrainCircuit/></span><strong>AI + ML</strong><small>Core focus</small></div><div className="stat-card"><span className="stat-icon"><Database/></span><strong>Data-driven</strong><small>Problem solving</small></div><div className="stat-card"><span className="stat-icon"><Layers3/></span><strong>End-to-end</strong><small>Project mindset</small></div><div className="stat-card"><span className="stat-icon"><Sparkles/></span><strong>Always learning</strong><small>Emerging technology</small></div></div>
    </div>
  </section>
}

function Projects() {
  return <section id="projects" className="section section-alt"><div className="container"><SectionHeading eyebrow="SELECTED WORK" title={<>Projects built around <span className="gradient-text">real problems.</span></>} description="A selection of academic, personal and team-based projects across AI, machine learning and data engineering."/>
    <div className="projects-grid">{projects.map(p => <article className={`project-card accent-${p.accent}`} key={p.number}><div className="project-top"><span className="project-number">{p.number}</span><span className="project-category">{p.category}</span><span className="project-arrow"><ArrowUpRight size={18}/></span></div><h3>{p.title}</h3><p>{p.description}</p><div className="project-outcome"><CheckCircle2 size={15}/><span>{p.outcome}</span></div><div className="tag-list">{p.stack.map(s => <span key={s}>{s}</span>)}</div></article>)}</div>
    <p className="project-note">Project descriptions summarize work and prototypes; implementation details and outcomes can be expanded as each repository is published.</p>
  </div></section>
}

function Skills() {
  const icons = [<Code2/>, <Database/>, <BrainCircuit/>, <Layers3/>, <Sparkles/>]
  return <section id="skills" className="section container"><SectionHeading eyebrow="TECHNICAL TOOLKIT" title={<>Tools I use to <span className="gradient-text">make things work.</span></>} description="A growing toolkit across software development, analytics, machine learning and AI engineering."/>
    <div className="skills-grid">{skillGroups.map((group, i) => <div className="skill-card" key={group.title}><div className="skill-card-head"><span className="skill-icon">{icons[i % icons.length]}</span><span className="skill-count">0{i + 1}</span></div><h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
  </section>
}

function Journey() {
  return <section id="journey" className="section section-alt"><div className="container">
    <div className="journey-layout"><div><SectionHeading eyebrow="THE JOURNEY" title={<>Learning by <span className="gradient-text">building.</span></>} description="A foundation shaped by education, professional experience and project-based learning."/></div><div className="timeline">{milestones.map((m, i) => <div className="timeline-item" key={m.title}><div className="timeline-marker">0{i + 1}</div><div className="timeline-content"><span className="eyebrow">{m.period}</span><h3>{m.title}</h3><b>{m.organization}</b><p>{m.detail}</p></div></div>)}</div></div>
    <div className="credentials-grid"><div><SectionHeading eyebrow="ACADEMIC BACKGROUND" title={<>Education<span className="gradient-text">.</span></>}/><div className="credential-list">{education.map(item => <article className="credential-card" key={item.institution}><span className="eyebrow">{item.period} · {item.location}</span><h3>{item.institution}</h3><p>{item.qualification}</p><b>{item.score}</b></article>)}</div></div><div><SectionHeading eyebrow="CERTIFICATIONS" title={<>Credentials<span className="gradient-text">.</span></>}/><div className="credential-list">{certifications.map(item => <article className="credential-card" key={item.name}><span className="eyebrow">{item.issuer}</span><h3>{item.name}</h3></article>)}</div></div></div>
  </div></section>
}

function Contact() {
  return <section id="contact" className="section container"><div className="contact-panel"><div className="contact-glow"/><div className="contact-content"><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let’s build something<br/><span className="gradient-text">meaningful.</span></h2><p>Interested in AI/ML, collaborative projects or new opportunities? I’d be glad to connect.</p><a className="button button-primary" href={`mailto:${profile.email}?subject=Let%27s%20connect`}>Send me a message <Send size={16}/></a></div><div className="contact-details"><a href={`mailto:${profile.email}`}><Mail size={17}/>{profile.email}<ArrowUpRight size={15}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/>LinkedIn<ArrowUpRight size={15}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/>GitHub<ArrowUpRight size={15}/></a></div></div></section>
}

function Footer() {
  return <footer className="footer container"><a className="brand" href="#home"><span className="brand-mark">VR</span><span>valle<span className="muted">.dev</span></span></a><span>Designed & built with curiosity.</span><a href="#home">Back to top ↑</a><small>© {new Date().getFullYear()} Valle Ramesh</small></footer>
}

export default function App() {
  return <><Navbar/><main><Hero/><div className="ticker"><div className="ticker-track"><span>ARTIFICIAL INTELLIGENCE</span><i>✳</i><span>MACHINE LEARNING</span><i>✳</i><span>DEEP LEARNING</span><i>✳</i><span>NATURAL LANGUAGE PROCESSING</span><i>✳</i><span>GENERATIVE AI</span><i>✳</i><span>ARTIFICIAL INTELLIGENCE</span><i>✳</i></div></div><About/><Projects/><Skills/><Journey/><Contact/></main><Footer/></>
}

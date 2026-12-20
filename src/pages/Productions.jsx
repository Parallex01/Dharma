import { useState } from "react";
import { projects } from "../data";
import { ArrowUpRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export default function Productions() {
  const [active, setActive] = useState(null);
  return (
    <>
      <section className="page-hero productions-hero" style={{"--page-image":"url(/image/bg2.png)"}}>
        <span className="eyebrow">SELECTED WORK / DHARMA FILM STUDIO</span><h1>Stories that<br/><em>stay with you.</em></h1><p>Films, images and ideas made to move people.</p>
      </section>
      <section className="portfolio-page section-wrap">
        <div className="portfolio-intro"><span className="eyebrow">THE PORTFOLIO</span><p>A selection of projects shaped by collaboration, curiosity and a love for the moving image.</p></div>
        <div className="portfolio-grid">{projects.map((p, i) => <motion.button whileHover={{y:-7}} className={`portfolio-card portfolio-${i+1}`} key={p.title} onClick={() => setActive(p)}><img src={p.image} alt={p.title}/><span className="portfolio-meta"><small>{p.type} · {p.year}</small><strong>{p.title}</strong><ArrowUpRight size={17}/></span></motion.button>)}</div>
      </section>
      <AnimatePresence>{active && <motion.div className="project-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setActive(null)}><motion.div className="modal-card" initial={{y:25,scale:.97}} animate={{y:0,scale:1}} exit={{y:20}} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setActive(null)}><X/></button><img src={active.image} alt={active.title}/><span className="eyebrow">{active.type} / {active.year}</span><h2>{active.title}</h2><p>{active.description}</p></motion.div></motion.div>}</AnimatePresence>
      <section className="home-cta"><p className="eyebrow">YOUR STORY COULD BE NEXT</p><h2>Have a project in mind?</h2><Link className="outline-btn" to="/contact">Discuss Your Project <ArrowUpRight size={15}/></Link></section>
    </>
  );
}

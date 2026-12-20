import { services } from "../data";
import { ArrowUpRight, Clapperboard, Camera, Film, Palette, Video, Lightbulb } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { Link } from "react-router-dom";
const icons = [Clapperboard, Camera, Film, Palette, Video, Lightbulb];

export default function Services() {
  return (
    <>
      <section className="page-hero services-hero" style={{"--page-image":"url(/image/bg8.png)"}}>
        <span className="eyebrow">IDEAS INTO IMAGES</span><h1>From first thought<br/>to <em>final frame.</em></h1><p>Creative vision, production expertise and a love for the details.</p>
      </section>
      <section className="services-page section-wrap"><SectionHeading eyebrow="WHAT WE DO" title="A complete creative" accent="process." text="We bring the right people, craft and perspective to every stage of production."/><div className="services-grid">{services.map((s,i)=>{const Icon=icons[i];return <article className="service-card" key={s.number}><div className="service-top"><span>{s.number}</span><Icon size={23}/></div><h3>{s.title}</h3><p>{s.text}</p><Link to="/contact" aria-label={`Enquire about ${s.title}`}><ArrowUpRight size={18}/></Link></article>})}</div></section>
      <section className="process-band"><span className="eyebrow">HOW WE WORK</span><div className="process-steps"><div><b>01</b><h3>Discover</h3><p>Listen, question and understand the story.</p></div><div><b>02</b><h3>Create</h3><p>Shape the concept, plan and production.</p></div><div><b>03</b><h3>Produce</h3><p>Bring the vision to life on set.</p></div><div><b>04</b><h3>Deliver</h3><p>Refine every frame for its audience.</p></div></div></section>
      <section className="home-cta services-cta">
        <p className="eyebrow">LET'S COLLABORATE</p>
        <h2>Have a story worth telling?</h2>
        <div className="services-cta-copy">
          <p>Every great story begins with a spark — an idea, an emotion, or a vision waiting to come alive. At DHARMA, we believe storytelling is more than creating films; it is about capturing moments, expressing emotions, and building experiences that leave a lasting impression. Whether you are imagining a cinematic film, a powerful brand campaign, a documentary, a music video, or a completely new creative concept, we are here to bring your vision to life.</p>
          <p>We believe every project deserves its own identity, every frame should have a purpose, and every story should connect with its audience. From the first conversation to the final frame, we approach every collaboration with creativity, passion, and attention to detail.</p>
          <p>Our team brings together visual storytelling, cinematic direction, creative thinking, and technical expertise to transform ideas into meaningful experiences. We don't simply focus on what the audience sees; we care about what they feel.</p>
          <p>Have an idea that deserves to be seen? A story waiting to be told? Or a vision you have always wanted to bring to the screen?</p>
          <p>Let's start a conversation and create something extraordinary together.</p>
          <p className="services-cta-signoff"><strong>DHARMA — Stories That Stay.</strong></p>
        </div>
        <Link className="outline-btn" to="/contact">Start a Project <ArrowUpRight size={15}/></Link>
      </section>
    </>
  );
}

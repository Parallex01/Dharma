import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Play, ArrowRight, ArrowUpRight, MoveDown } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data";
import { useRef, useState } from "react";

const heroImage = "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=2200&q=90";

export default function Home() {
  const [showReel, setShowReel] = useState(null);
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const voiceoverRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const reduceMotion = useReducedMotion();
  const heroImageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <>
      <section ref={heroRef} className="hero" style={{ "--hero-image": `url(${heroImage})` }}>
        <motion.div aria-hidden="true" className="hero-image" style={{ scale: reduceMotion ? 1 : heroImageScale, y: reduceMotion ? 0 : heroImageY }} />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="eyebrow">DREAM. CREATE. INSPIRE.</span>
          <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>Dharma<br/><em>Film</em> Studio</motion.h1>
          <p>Bringing stories to life through<br className="desktop-only"/> cinema, with passion and purpose.</p>
          <button
            type="button"
            className="play-link"
            onClick={() => setShowReel("p1")}
          >
            <span><Play size={15} fill="currentColor"/></span>
            Watch Our Reel
          </button>
        </div>
        <a className="scroll-cue" href="#about"><MoveDown size={15}/> <span>Scroll Down</span></a>
        <div className="hero-caption">INDEPENDENT FILM & CREATIVE PRODUCTION</div>
      </section>

      <section className="about-preview section-wrap" id="about">
        <div className="about-photo image-frame"><img src="https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1200&q=85" alt="Film crew working on a production set"/></div>
        <div className="about-copy"><span className="eyebrow">ABOUT DHARMA</span><h2>More Than a Studio.<br/><em>A Creative Home.</em></h2><p>Dharma Film Studio is where ideas meet execution — crafting powerful stories for the big screen and beyond. We bring people, perspectives and moving images together with purpose.</p><Link className="outline-btn" to="/about">Know More <ArrowUpRight size={15}/></Link></div>
        <div className="stats"><div><strong>500+</strong><span>Films & Projects</span></div><div><strong>25+</strong><span>Years of Excellence</span></div><div><strong>1</strong><span>Shared Passion</span></div></div>
      </section>

      <section className="work-preview section-wrap">
        <div className="work-intro"><span className="eyebrow">OUR WORK</span><h2>Stories<br/>That <em>Stay.</em></h2><p>A journey of creativity,<br/>across genres and generations.</p><Link className="outline-btn" to="/productions">Explore All Projects <ArrowUpRight size={15}/></Link></div>
        <div className="project-strip">{projects.map((p, i) => <Link to="/productions" className="project-tile" key={p.title}><img src={p.image} alt={p.title}/><span className="tile-overlay"><small>{p.type} / {p.year}</small><b>{p.title}</b></span></Link>)}</div>
      </section>

      <section className="reel-banner" id="showreel">
        <div className="reel-bg" />
        <button
          type="button"
          className="reel-play"
          aria-label="Play Dharma showreel"
          onClick={() => setShowReel("p2")}
        >
          <Play fill="currentColor" size={17}/>
        </button>
        <div><span className="eyebrow">DHARMA SHOWREEL</span><h2>Every Frame Has a <em>Feeling.</em></h2></div>
        <a href="mailto:hello@dharmastudio.in" className="text-link">Request the showreel <ArrowUpRight size={15}/></a>
      </section>

      <section className="home-cta home-story">
        <div className="home-story-copy">
          <h2>Every human being carries a story within them.</h2>
          <p>Some are filled with happiness, some with unfulfilled dreams, and others hold emotions that words can never fully express.</p>
          <p>At DHARMA, we have always believed that cinema is more than just moving images and sound. It is an emotion. It has the power to take us back to forgotten memories, transport us into unfamiliar worlds, and sometimes help us discover parts of ourselves we never knew existed.</p>
          <p><strong>DHARMA was born from this belief.</strong></p>
          <p>It began with a vision to create a space where every story finds its identity, every frame carries an emotion, and every scene has a purpose.</p>
          <p>We believe that filmmaking is not simply about achieving perfection. It is about capturing authenticity. Because the most powerful stories are not just the ones people watch, but the ones they feel long after the screen fades to black.</p>
          <p>Today, DHARMA represents more than a film production house. It is a vision brought together by creators, dreamers, and storytellers who see the world differently and believe in the power of storytelling to make people feel, think, and remember.</p>
        </div>
        <Link className="outline-btn" to="/contact">Get in Touch <ArrowRight size={15}/></Link>
      </section>
      <motion.section
        className="collaboration-cta"
        aria-labelledby="collaboration-cta-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.75, ease: "easeOut" }}
      >
        <p className="eyebrow collaboration-cta-label">LET'S CREATE SOMETHING MEANINGFUL</p>
        <h2 id="collaboration-cta-heading">Every great story deserves a screen.</h2>
        <p className="collaboration-cta-copy">
          Have a vision, a story, or an idea? Let's bring it to life through the power of cinema.
        </p>
        <Link className="collaboration-cta-button" to="/contact">
          <span>Start a Project</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <p className="collaboration-cta-footer">DHARMA FILM STUDIO · STORIES THAT STAY</p>
      </motion.section>
{showReel && (
  <div className="video-modal" onClick={() => setShowReel(false)}>
    <button
      className="video-close"
      onClick={() => setShowReel(false)}
    >
      ×
    </button>
<video
  key={showReel}
  ref={videoRef}
  src={`/video/${showReel}.mp4`}
  controls
  autoPlay
  playsInline
  preload="auto"
  className="showreel-video"
  onClick={(e) => e.stopPropagation()}
  onPlay={(e) => {
    const voiceover = voiceoverRef.current;
    if (!voiceover) return;
    if (voiceover.readyState > 0) {
      voiceover.currentTime = e.currentTarget.currentTime;
    }
    voiceover.play().catch((error) => {
      console.error("Could not play the showreel voice-over:", error);
    });
  }}
  onPause={() => voiceoverRef.current?.pause()}
  onSeeking={(e) => {
    const voiceover = voiceoverRef.current;
    if (voiceover?.readyState > 0) {
      voiceover.currentTime = Math.min(
        e.currentTarget.currentTime,
        Number.isFinite(voiceover.duration)
          ? voiceover.duration
          : e.currentTarget.currentTime,
      );
    }
  }}
  onTimeUpdate={(e) => {
    const voiceover = voiceoverRef.current;
    if (!voiceover || voiceover.readyState === 0) return;
    const targetTime = Math.min(
      e.currentTarget.currentTime,
      Number.isFinite(voiceover.duration)
        ? voiceover.duration
        : e.currentTarget.currentTime,
    );
    if (Math.abs(voiceover.currentTime - targetTime) > 0.5) {
      voiceover.currentTime = targetTime;
    }
  }}
  onLoadedMetadata={(e) => {
    e.currentTarget.volume = 0.35;
  }}
/>
<audio
  ref={voiceoverRef}
  src={`/voice/${showReel}voice.mp3`}
  preload="auto"
  aria-hidden="true"
  onLoadedMetadata={(e) => {
    e.currentTarget.volume = 1;
    if (videoRef.current) {
      e.currentTarget.currentTime = videoRef.current.currentTime;
    }
  }}
  onError={() => {
    console.error(`Could not load the showreel voice-over: /voice/${showReel}voice.mp3`);
  }}
/>
  </div>
)}
    </>
  );
}

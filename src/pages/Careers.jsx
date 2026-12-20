import {
  ArrowUpRight,
  Clapperboard,
  Camera,
  Scissors,
  PenTool,
} from "lucide-react";

// CAREER ROLES DATA
const roles = [
  {
    icon: Clapperboard,
    title: "Assistant Director",
    type: "Production · Freelance",
  },
  {
    icon: Camera,
    title: "Cinematographer",
    type: "Camera · Project based",
  },
  {
    icon: Scissors,
    title: "Video Editor",
    type: "Post-production · Freelance",
  },
  {
    icon: PenTool,
    title: "Creative Intern",
    type: "Creative · Internship",
  },
];

export default function Careers() {
  return (
    <>
      {/* CAREERS HERO SECTION */}
      <section
        className="page-hero careers-hero"
        style={{
          "--page-image":
            "url(https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?auto=format&fit=crop&w=2000&q=85)",
        }}
      >
        <span className="eyebrow">MAKE YOUR MARK</span>

        <h1>
          Good work takes
          <br />
          <em>good people.</em>
        </h1>

        <p>
          Join a curious, collaborative team that believes in the power
          of cinema.
        </p>
      </section>

      {/* CAREERS INTRO SECTION */}
      <section className="careers-intro section-wrap">
        <div>
          <span className="eyebrow">LIFE AT DHARMA</span>

          <h2>
            Bring your perspective.
            <br />
            <em>Build something lasting.</em>
          </h2>
        </div>
<p class="small-note">
          Every unforgettable film begins with a vision, but behind every powerful frame is a creative mind willing to see the world differently. At DHARMA, we are always looking for individuals who think beyond the ordinary, find beauty in the details, and believe that stories have the power to move people.

We welcome filmmakers, storytellers, cinematographers, editors, designers, artists, and dreamers who are driven by curiosity and a passion for creating something extraordinary. Whether you have years of experience or are just beginning to discover your creative voice, what matters to us is your perspective, your imagination, and the stories you are eager to tell.

We believe great cinema is never created alone. It takes different minds, unique talents, bold ideas, and countless moments of collaboration to turn an empty frame into something unforgettable. Here, every idea has the potential to become a story, every perspective adds a new dimension, and every creative mind becomes part of something bigger.

So, if you see stories where others see moments, if you find inspiration in the smallest details, and if you are ready to turn imagination into motion, we would love to meet you.

Bring your vision. Find your frame. Let's create something timeless.

Your story could begin here.</p>
        <p>
          We value original thinking, care for craft and people who are
          excited to make things together. Whether you're experienced or
          just starting out, we'd love to hear what you bring to the frame.
        </p>
      </section>

      {/* AVAILABLE ROLES SECTION */}
      <section className="roles-section">
        <div className="roles-heading">
          <span className="eyebrow">OPPORTUNITIES</span>

          <h2>
            Find your <em>place.</em>
          </h2>
        </div>

        <div className="role-list">
          {roles.map(({ icon: Icon, title, type }) => (
            <article className="role-row" key={title}>
              <Icon size={22} />

              <div>
                <h3>{title}</h3>
                <span>{type}</span>
              </div>

              <a
                href={`mailto:careers@dharmastudio.in?subject=${encodeURIComponent(
                  "Application: " + title
                )}`}
              >
                <span>Apply Now</span>
                <ArrowUpRight size={18} />
              </a>
            </article>
          ))}
        </div>

        <p className="small-note">
          These are example opportunities. Email us with your portfolio
          for future openings.
        </p>
      </section>

      {/* CALL TO ACTION SECTION */}
      <section className="home-cta">
        <p className="eyebrow">DON'T SEE YOUR ROLE?</p>

        <h2>Tell us what you do best.</h2>
        <p className="best-at-text">
          We bring stories to life through cinematic filmmaking,
          creative direction, and powerful visual storytelling.
          From concept development and scripting to filming,
          production, and post-production, we transform ideas into 
          compelling visual experiences that connect with audiences
          and leave a lasting impression. Our passion lies in creating films,
          commercials, documentaries, and branded content that inspire, engage,
          and tell stories worth remembering.</p>
               <p className="best-at-text">At DHARMA, we specialize in transforming ideas into powerful cinematic experiences through the art of storytelling, filmmaking,
                 and visual expression. We bring together creativity, technology, and artistic vision to produce content that does more than capture
                  attention — it creates an emotional connection with its audience.
                  From conceptualizing original stories and developing creative narratives to directing,
                   cinematography, production design, editing, and final post-production, we approach every project with a 
                   commitment to quality and detail. Our work spans film production, short films, documentaries, music videos,
                    commercial advertisements, brand films, promotional campaigns, and digital visual content.
                   We believe every frame has a purpose, every story carries an emotion, and every project deserves a distinctive visual identity. 
                   Our creative process combines thoughtful direction, cinematic composition, immersive sound design, compelling visuals, and seamless 
                   storytelling to deliver meaningful experiences. We collaborate with individuals, brands, businesses, artists, and creative teams to bring ambitious ideas to life. Whether it is a simple concept or a large-scale production, we focus on understanding the vision behind every project and translating it into something visually exceptional.
                   For us, filmmaking is not simply about cameras, locations, or editing timelines. It is about creating an atmosphere, building a connection, and making people feel something long after the screen goes dark.
                   At DHARMA, we don't just produce content. We craft stories, shape perspectives, and create cinematic experiences that deserve to be remembered.</p>

        <a
          className="outline-btn"
          href="mailto:careers@dharmastudio.in"
        >
          Introduce Yourself
          <ArrowUpRight size={15} />
        </a>
      </section>
    </>
  );
}
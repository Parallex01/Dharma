
import SectionHeading from "../components/SectionHeading";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      {/* ABOUT HERO SECTION */}
      <section
        className="page-hero about-hero"
        style={{ "--page-image": "url(/image/bg3.png)" }}
      >
        <div className="about-hero-layout">
          <div className="about-hero-heading">
            <span className="eyebrow">THE PEOPLE BEHIND THE PICTURE</span>
            <h1>
              WE BELIEVE
              <br />
              <em>Power Of Stories.</em>
            </h1>
          </div>
        </div>
        <div className="about-project-details">
          <span>PROJECT </span>
          <span>STORIES </span>
          <span>CINEMA  </span>
        </div>
      </section>

      {/* OUR STORY SECTION */}
      <section className="story-section about-story-section">
        <div className="story-image image-frame">
          <img
            src="/image/bg4.png"
            alt="Cinematic landscape"
          />
        </div>

        <div className="story-copy">
          <SectionHeading
            eyebrow="OUR STORY"
            title="A VISION SHAPED BY"
            accent="cinema."
          />

          <p>
            DHARMA is more than a creative film studio; it is a place where emotions 
            find their voice and ordinary moments become extraordinary memories.
             We believe that the most beautiful stories are not always the loudest ones,
              but the ones that touch something deep within us. A mother's silent prayer
              , a father's unspoken love, a friendship that survives time, a dream that 
              refuses to fade, or a goodbye that stays in the heart forever — these are
               the moments that make life meaningful, and these are the stories we love
                to bring to the screen. Through the art of filmmaking, we transform feelings
                 into frames, imagination into experiences, and simple ideas into stories 
                 that connect people beyond words. Every project begins with a thought, 
                 grows through creativity, and comes to life through passion, patience,
                  and the dedication of people who believe in the magic of cinema. 
                  We pay attention to every detail, every emotion, every silence, 
                  and every frame because we know that sometimes the smallest moments leave the deepest impressions.
                   For us, filmmaking is not just about creating something beautiful to watch; it is about creating something meaningful to remember.
                    We want our stories to make people smile, bring back forgotten memories, inspire new dreams, and remind them of the emotions that make us human. 
                    Because long after the lights go down and the screen goes dark, a truly meaningful story continues to live within us. At DHARMA, we do not simply make films; we create experiences that stay, 
                    emotions that connect, and memories that time cannot easily erase.
                     **Because some stories are not just meant to be watched; they are meant to be felt, remembered, and carried forever.**
          </p>

          <p>
            From early conversations and first treatments to the final
            colour grade, we care about every decision that makes a
            story feel honest and memorable.
          </p>
        </div>
      </section>

      {/* OUR VALUES SECTION */}
      <section className="values-section">
        <div className="section-heading values-heading">
          <span className="eyebrow">WHAT GUIDES US</span>
          <h2>
            <span className="values-heading-line">
              <span className="values-purpose">PURPOSE</span>
              <span className="values-every">IN EVERY</span>
            </span>
            <em>FRAME</em>
          </h2>
          <p>
            DHARMA creates meaningful cinematic experiences through powerful
            storytelling, creative vision, and authentic filmmaking. We
            transform emotions into unforgettable stories that inspire, connect
            people, and remain timeless beyond the screen.
          </p>
        </div>

        <div className="value-grid">

          {/* VALUE 01 */}
          <article>
            <b>01</b>

            <h3>CURIOSITY</h3>
          </article>

          {/* VALUE 02 */}
          <article>
            <b>02</b>

            <h3>CRAFT</h3>
          </article>

          {/* VALUE 03 */}
          <article>
            <b>03</b>

            <h3>COLLABORATION</h3>
          </article>

        </div>
      </section>

      {/* CINEMA MANIFESTO AND CALL TO ACTION */}
      <section className="home-cta about-manifesto">
        <div className="about-manifesto-inner">
          <header className="about-manifesto-heading">
            <p className="eyebrow">DHARMA PRODUCTIONS</p>
            <h2>
              CINEMA IS MORE STORIES
              <br />
              <em>It's how they make us feel.</em>
            </h2>
          </header>

          <div className="about-manifesto-copy">
            <p>
              Cinema is not just about stories; it is about the emotions that
              make us feel alive. It is about the moments that bring tears to
              our eyes, the smiles that stay with us long after the screen
              fades, and the characters who somehow become a part of our own
              lives. At Dharma Productions, every story begins with an emotion,
              a dream, or a feeling that deserves to be shared with the world.
            </p>
            <p>
              From the magic of falling in love to the pain of letting someone
              go, from the warmth of family relationships to the courage of
              following our hearts, every film creates a world where audiences
              can discover a little piece of themselves. We believe that the
              most beautiful stories are not always perfect; they are real,
              emotional, unforgettable, and deeply human. Every frame is an
              opportunity to create a memory, every soundtrack carries a
              feeling, and every character has a journey that connects with
              millions of hearts.
            </p>
            <p>
              Our stories travel beyond theatres, becoming conversations
              between generations, memories shared with friends, and moments
              that people carry throughout their lives. Some stories remind us
              of our childhood, some bring back memories of people we miss,
              while others inspire us to believe in love, friendship, family,
              and second chances. Through powerful performances, breathtaking
              visuals, soulful music, and meaningful storytelling, we bring
              imagination to life and transform ordinary moments into
              extraordinary cinematic experiences.
            </p>
            <p>
              Because for us, filmmaking is more than creating entertainment;
              it is about building emotional connections that last forever. We
              don't just want audiences to watch our films; we want them to
              experience every heartbeat, every goodbye, every celebration, and
              every beautiful beginning. Years may pass, trends may change, and
              new stories may emerge, but the emotions created by great cinema
              never truly disappear. They remain in our memories, in our
              conversations, and in the smallest moments of everyday life.
            </p>
            <p>
              This is the magic of storytelling, where a few hours on screen
              can become a lifetime of memories. Dharma Productions is a
              celebration of those emotions, those unforgettable journeys, and
              those stories that remind us what it truly means to be human.
              Because the best films are not simply remembered for what
              happened on screen, but for how they made us feel long after the
              story ended.
            </p>
          </div>

          <div className="about-manifesto-cta">
            <p className="eyebrow">LET'S MAKE SOMETHING MEANINGFUL</p>
            <Link className="outline-btn" to="/contact">
              Start a Conversation
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

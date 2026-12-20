import { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
} from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  // HANDLE CONTACT FORM SUBMISSION
  function handleSubmit(e) {
    e.preventDefault();

    const data = new FormData(e.currentTarget);

    const subject = encodeURIComponent(
      `Project enquiry — ${data.get("name")}`
    );

    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nProject type: ${data.get("type")}\nMessage: ${data.get("message")}`
    );

    window.location.href =
      `mailto:hello@dharmastudio.in?subject=${subject}&body=${body}`;

    setSubmitted(true);
  }

  return (
    <>
      {/* CONTACT HERO SECTION */}
      <section
        className="page-hero contact-hero"
        style={{ "--page-image": "url(/image/bg6.png)" }}
      >
        <span className="eyebrow">
          LET'S BEGIN A CONVERSATION
        </span>

        <h1>
          Every great film starts with
          <br />
          <em>a hello.</em>
        </h1>

        <p>
          Tell us about the story you want to bring to life.
        </p>
      </section>

      {/* CONTACT LAYOUT SECTION */}
      <section className="contact-layout section-wrap">

        {/* CONTACT INFORMATION */}
        <div className="contact-info">
          <span className="eyebrow">GET IN TOUCH</span>

          <h2>
            Let's make
            <br />
            <em>something matter.</em>
          </h2>

          <p>
            Have a film, campaign or creative idea in mind?
            Share a few details and our team will get back to you.
          </p>

          {/* EMAIL DETAIL */}
          <div className="contact-detail">
            <Mail />

            <div>
              <small>EMAIL</small>
              <a href="mailto:hello@dharmastudio.in">
                hello@dharmastudio.in
              </a>
            </div>
          </div>

          {/* PHONE DETAIL */}
          <div className="contact-detail">
            <Phone />

            <div>
              <small>PHONE</small>
              <a href="tel:+919876543210">
                +91 98765 43210
              </a>
            </div>
          </div>

          {/* STUDIO DETAIL */}
          <div className="contact-detail">
            <MapPin />

            <div>
              <small>STUDIO</small>
              <span>India · Working everywhere</span>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}
        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          <div className="form-heading">
            <span className="eyebrow">PROJECT ENQUIRY</span>
            <p>Fields marked with * are required.</p>
          </div>

          {/* NAME FIELD */}
          <label>
            Your Name *

            <input
              name="name"
              placeholder="Name"
              required
            />
          </label>

          {/* EMAIL FIELD */}
          <label>
            Email Address *

            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </label>

          {/* PROJECT TYPE FIELD */}
          <label>
            What are you looking for?

            <select
              name="type"
              defaultValue=""
            >
              <option value="" disabled>
                Select a service
              </option>

              <option>Film Production</option>
              <option>Commercial / Brand Film</option>
              <option>Documentary</option>
              <option>Cinematography</option>
              <option>Editing & Post-production</option>
              <option>Other</option>
            </select>
          </label>

          {/* PROJECT MESSAGE FIELD */}
          <label>
            Tell us about your project *

            <textarea
              name="message"
              rows="5"
              placeholder="A little about your idea, timeline and goals..."
              required
            />
          </label>

          {/* SUBMIT BUTTON */}
          <button
            className="solid-btn"
            type="submit"
          >
            Send Enquiry
            <Send size={15} />
          </button>

          {/* SUCCESS MESSAGE */}
          {submitted && (
            <p className="form-success">
              Your email app should open with your enquiry. Thank you!
            </p>
          )}
        </form>
      </section>
    </>
  );
}
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowUpRight, Camera, CirclePlay, BriefcaseBusiness } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand"><span>DHARMA</span><small>FILM STUDIO</small></Link>
          <p className="serif italic">Dream. Create. Inspire.</p>
        </div>
        <div className="footer-col"><h4>Quick Links</h4><Link to="/about">About</Link><Link to="/productions">Productions</Link><Link to="/services">Services</Link><Link to="/careers">Careers</Link><Link to="/contact">Contact</Link></div>
        <div className="footer-col contact-col"><h4>Contact Studio</h4><a href="mailto:hello@dharmastudio.in"><Mail size={14}/> hello@dharmastudio.in</a><a href="tel:+919876543210"><Phone size={14}/> +91 98765 43210</a><span><MapPin size={14}/> India</span></div>
        <div className="footer-col"><h4>Follow Us</h4><div className="socials"><a href="https://instagram.com" aria-label="Instagram"><Camera/></a><a href="https://youtube.com" aria-label="YouTube"><CirclePlay/></a><a href="https://linkedin.com" aria-label="LinkedIn"><BriefcaseBusiness/></a></div><p className="footer-note">Stories, frames and everything in between.</p></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Dharma Film Studio. All rights reserved.</span><div><a href="#privacy">Privacy Policy</a><i /> <a href="#terms">Terms of Use</a><ArrowUpRight size={13}/></div></div>
    </footer>
  );
}

import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  ["About", "/about"],
  ["Productions", "/productions"],
  ["Services", "/services"],
  ["Careers", "/careers"],
  ["Contact", "/contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <span>DHARMA</span><small>FILM STUDIO</small>
      </Link>
      <div className="nav-divider" />
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
      </nav>
      <Link className="nav-cta" to="/contact">Let's Create <ArrowUpRight size={14} /></Link>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </header>
  );
}

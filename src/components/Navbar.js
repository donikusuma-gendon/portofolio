import { useState } from "react";
import "../css/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="navbar">
      <div className="navbar-logo">
        Portofolio Doni Kusuma
      </div>

      {/* Tombol Hamburger dengan logika class dinamis */}
      <div
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`ul-navbar ${menuOpen ? "active" : ""}`}>
        <li className="li-navbar">
          <a href="#portofolio">Portofolio</a>
        </li>

        <li className="li-navbar">
          <a href="https://drive.google.com/uc?export=download&id=11LXu3hYTfZN9pdsDkk0dSKzm4eJS_BRT">
            Curriculum Vitae
          </a>
        </li>

        <li className="li-navbar">
          <a
            href="https://www.linkedin.com/in/doni-kusuma/"
            target="_blank"
            rel="noreferrer"
          >
            Linkedin
          </a>
        </li>

        <li className="li-navbar">
          <a href="#Contact">Contact</a>
        </li>
      </ul>
    </div>
  );
}

export default Navbar;
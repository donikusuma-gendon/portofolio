import "../css/Footer.css";

function Footer() {
  return (
    <div className="footer-div" id="Contact">
      <div className="footer-left">
          <h4>Contact</h4>
        <p>
          <i className="bi bi-envelope-fill"></i> donikusuma.ak1@gmail.com
        </p>
        <p>
          <i className="bi bi-whatsapp"></i> +62 853-1420-3247
        </p>
        <p>
          <i className="bi bi-geo-alt-fill"></i> Tulang Bawang, Lampung
        </p>
      </div>

      <div className="footer-center">
        <h4>Sosial Media</h4>

        <span className="icon-sosmed">
          <a href="https://www.instagram.com/berandadoni/" target="_blank" rel="noreferrer">
            <i className="bi bi-instagram"></i>
          </a>
        </span>

        <span className="icon-sosmed">
          <a href="https://www.linkedin.com/in/doni-kusuma/" target="_blank" rel="noreferrer">
            <i className="bi bi-linkedin"></i>
          </a>
        </span>

        <span className="icon-sosmed">
          <a href="https://github.com/USERNAME" target="_blank" rel="noreferrer">
            <i className="bi bi-github"></i>
          </a>
        </span>

        <span className="icon-sosmed">
          <a href="https://www.youtube.com/@gendonku" target="_blank" rel="noreferrer">
            <i className="bi bi-youtube"></i>
          </a>
        </span>
      </div>

      <div className="footer-right">
      <p>Copyright © 2026 Doni Kusuma</p>
      </div>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" />
    </div>
  );
}

export default Footer;
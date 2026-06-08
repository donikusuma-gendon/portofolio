import ima from "../../image/logo ima media.jpg";
import fluffy from "../../image/nobg - fluffytwist.png";

function Pekerjaan() {
  return (
    <div>
      <div className="div-content">
        <img className="foto-content" src={ima} alt="" />

        <div className="text-content">
          <h1>Graphic Designer Freelance - Ima Media</h1>
          <p>
            Bertanggung jawab dalam pembuatan desain grafis untuk kebutuhan
            promosi dan media digital, termasuk konten media sosial, poster,
            banner, dan materi branding.
          </p>
        </div>
      </div>

      <div className="div-content">
        <img className="foto-content" src={fluffy} alt="" />

        <div className="text-content">
          <h1>Graphic Designer - Fluffytwist</h1>
          <p>
            Proyek pribadi bersama teman pada jasa pembuatan buket (Piplepine),
            di mana saya berfokus pada graphic design untuk pengembangan
            branding dan materi promosi.
          </p>
            <div className="cek-button">
          <button
            className="cek-aktivitas"
            onClick={() =>
              window.open("https://www.instagram.com/fluffytwist.id/", "_blank")
            }
          >
            Cek Instagram
          </button>
        </div>
        </div>
      </div>
    </div>
  );
}

export default Pekerjaan;

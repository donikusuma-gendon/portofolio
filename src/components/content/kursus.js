import gamelab from "../../image/gamelab logo.png";
import myskill from "../../image/myskill logo.png";
import digitalent from "../../image/digitalent logo.png";
import dicoding from "../../image/dicoding logo.png";
import "../../css/peringatan.css";

function Kursus() {
  return (
    <div>
      <div className="div-content">
        <img className="foto-content" src={gamelab} alt="" />

        <div className="text-content">
          <h1>Gamelab Indonesia</h1>
          <p>
            Gamelab Indonesia merupakan mitra yang saya ikuti dalam program
            Magang & Studi Independen Bersertifikat (MSIB) Batch 6. Melalui
            program ini, saya memperoleh pengalaman belajar berbasis proyek
            serta mengembangkan keterampilan yang relevan dengan kebutuhan
            industri.
          </p>

          <div className="cek-button">
            <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://drive.google.com/drive/folders/1V8ZXUFMksBpD6kMLVz2-nAzjVPqjXnOI?usp=drive_link",
                  "_blank",
                )
              }
            >
              Cek Serifikat
            </button>
          </div>
        </div>
      </div>

      <div className="div-content">
        <img className="foto-content" src={myskill} alt="" />

        <div className="text-content">
          <h1>MySkill</h1>

          <p>
            Melalui MySkill, saya mengikuti program pembelajaran yang membantu
            mengembangkan keterampilan teknis dan profesional, sekaligus
            memperluas pemahaman terhadap dunia kerja dan industri kreatif.
          </p>

          <div className="cek-button">
            <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://drive.google.com/drive/folders/1_MugsS-vX4ULleN0q__z4c0m29xvbKYz?usp=sharing",
                  "_blank",
                )
              }
            >
              Cek Serifikat
            </button>
          </div>
        </div>
      </div>

      <div className="div-content">
        <img className="foto-content" src={digitalent} alt="" />

        <div className="text-content">
          <h1>Digitalent</h1>

          <p>
            Digital Talent Scholarship merupakan program pelatihan yang saya
            ikuti untuk meningkatkan kompetensi digital melalui pembelajaran
            yang berfokus pada pengembangan keterampilan sesuai kebutuhan
            industri teknologi dan kreatif.
          </p>

          <div className="cek-button">
            <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://drive.google.com/drive/folders/1_MugsS-vX4ULleN0q__z4c0m29xvbKYz?usp=sharing",
                  "_blank",
                )
              }
            >
              Cek Serifikat
            </button>
          </div>
        </div>
      </div>

      <div className="div-content">
        <img className="foto-content" src={dicoding} alt="" />

        <div className="text-content">
          <h1>Dicoding Indonesia</h1>

          <p>
            Melalui Dicoding, saya mengikuti berbagai kelas pembelajaran yang
            berfokus pada pengembangan keterampilan teknis dan penyelesaian
            proyek berbasis praktik, sehingga membantu meningkatkan kompetensi
            sesuai kebutuhan industri.
          </p>

          <div className="cek-button">
            <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://drive.google.com/drive/folders/1wPLI77RJJPtpZteJXBTZxQLo4R74TdP1?usp=drive_link",
                  "_blank",
                )
              }
            >
              Cek Serifikat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Kursus;

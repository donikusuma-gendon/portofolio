import nhta from "../../image/Nusantara Heroes.png";
import bocar from "../../image/bocar logo.png";
import djMusik from "../../image/dj-musik-online logo.png";

function Projek() {
  return (
    <div>

      <div className="peringatan">
        <p>* Detail beberapa aktivitas hanya tersedia bagi pihak yang memiliki hak akses.</p>
      </div>
      <div className="div-content">
        <img className="foto-content" src={nhta} alt="" />

        <div className="text-content">
          <h1>
            Nusantara Heroes The adventure 
          </h1>
          <p>
            Game edukasi yang dikembangkan sebagai proyek tugas akhir dengan
            tujuan memperkenalkan budaya dan pahlawan Indonesia melalui media
            pembelajaran interaktif. Proyek ini mencakup proses perancangan,
            pengembangan, dan pengujian aplikasi hingga tahap implementasi.
          </p>
          <div className="cek-button">
            <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://drive.google.com/drive/folders/1BWS40KtlPaodNDutgccrZPSDNhx6_l7N?usp=sharing",
                  "_blank",
                )
              }
            >
              Cek Assets
            </button>
            <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://apkpure.com/nusantara-heroes-the-adventure/com.berandadoni.NusantaraHeroesTheAdventure",
                  "_blank",
                )
              }
            >
              Unduh
            </button>
          </div>
        </div>
      </div>

      <div className="div-content">
        <img className="foto-content" src={bocar} alt="" />

        <div className="text-content">
          <h1>
            UI/UX - Bocar - Jasa Rental Mobil
          </h1>
          <p>
            Game edukasi yang dikembangkan sebagai proyek tugas akhir dengan
            tujuan memperkenalkan budaya dan pahlawan Indonesia melalui media
            pembelajaran interaktif. Proyek ini mencakup proses perancangan,
            pengembangan, dan pengujian aplikasi hingga tahap implementasi.
          </p>
          <div className="cek-button">
            <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://www.figma.com/design/mZt20Xgdqr91WjSapafUWc/TUGAS-DGA?node-id=0-1&p=f&t=gx8b2jM0Gma8krrJ-0",
                  "_blank",
                )
              }
            >
              Lihat Detail
            </button>
          </div>
        </div>
      </div>

       <div className="div-content">
        <img className="foto-content" src={djMusik} alt="" />

        <div className="text-content">
          <h1>
            UI/UX - Dj Musik Online
          </h1>
          <p>
            Game edukasi yang dikembangkan sebagai proyek tugas akhir dengan
            tujuan memperkenalkan budaya dan pahlawan Indonesia melalui media
            pembelajaran interaktif. Proyek ini mencakup proses perancangan,
            pengembangan, dan pengujian aplikasi hingga tahap implementasi.
          </p>
          <div className="cek-button">
            <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://www.figma.com/design/LalGQloyIeEZ5KKsYVdCDM/Aplikasi-musik?node-id=4-2&p=f&t=o6LXSpdeImMAZ3Ys-0",
                  "_blank",
                )
              }
            >
              Lihat Detail
            </button>
          </div>
        </div>
      </div>        

    </div>
  );
}

export default Projek;

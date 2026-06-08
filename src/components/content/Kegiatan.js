import ukmbs from "../../image/logo ukmbs.jpg";
import pkpm from "../../image/logo pkpm.jpg";
import msib from "../../image/logo msib.png";

function Kegiatan() {
  return (
    <div>
      <div className="div-content">
        <img className="foto-content" src={ukmbs} alt="" />

        <div className="text-content">
          <h1>Unit Kegiatan Mahasiswa Bidang Seni Musik</h1>
          <p>
            Berpartisipasi dalam pelaksanaan berbagai event musik di lingkungan
            kampus serta memiliki pengalaman sebagai anggota studio yang
            mendukung persiapan dan operasional acara.
          </p>

          <div className="cek-button">
            <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://drive.google.com/drive/folders/1yUucFkfXPD_Mj7bsrSXib8q0AfR0g_4P?usp=sharing",
                  "_blank",
                )
              }
            >
              Cek Dokumentasi
            </button>
          </div>
        </div>
      </div>

      <div className="div-content">
        <img className="foto-content" src={pkpm} alt="" />

        <div className="text-content">
          <h1>Praktik Kerja Pengabdian Masyarakat</h1>
          <p>
            Praktik Kerja Pengabdian Masyarakat merupakan salah satu kegiatan
            akademik pada masa perkuliahan yang bertujuan untuk menerapkan ilmu
            yang telah dipelajari secara langsung di lingkungan masyarakat
            melalui program kerja yang bermanfaat.
          </p>

          <div className="cek-button">
            <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://drive.google.com/drive/folders/1zn_zcLSUqrmq_eyGDzzsCEZldZYHlbGC?usp=drive_link",
                  "_blank",
                )
              }
            >
              Cek Dokumentasi
            </button>
          </div>
        </div>
      </div>

      <div className="div-content">
        <img className="foto-content" src={msib} alt="" />

        <div className="text-content">
          <h1>Magang & Studi Independen Bersertifikat</h1>
          <p>
            Saya mengikuti program Magang & Studi Independen Bersertifikat
            (MSIB) Batch 6 bersama mitra Gamelab Indonesia, di mana saya
            mendapatkan pengalaman belajar dan praktik langsung di dunia
            industri serta mengerjakan berbagai proyek sesuai bidang yang saya
            tekuni.
          </p>

          <div className="cek-button">
            <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://drive.google.com/drive/folders/1Rtm3aB8a-LyIqGinC2Ec_lfdvDrEH10-?usp=sharing",
                  "_blank",
                )
              }
            >
              Cek Dokumentasi
            </button>
             <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://drive.google.com/drive/folders/1V8ZXUFMksBpD6kMLVz2-nAzjVPqjXnOI?usp=sharing",
                  "_blank",
                )
              }
            >
              Cek Sertifikat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Kegiatan;

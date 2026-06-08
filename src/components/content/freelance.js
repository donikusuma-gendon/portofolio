import nl from "../../image/Logo - White Background.jpg";
import syaqira from "../../image/syaqira cake.png";
import cincau from "../../image/Banner Cincau.jpg";
import ocha from "../../image/ocha-voucher.jpg";
import vector from "../../image/vektor.jpg";
import vidIllustration from "../../image/Mentahan Animasi-06.png";

function Freelance() {
  return (
    <div>
      <div className="div-content">
        <img className="foto-content" src={nl} alt="" />

        <div className="text-content">
          <h1>
            NL Beauty - <i>Logo Designer</i>
          </h1>
          <p>
            <li>Mendesain logo untuk brand jasa makeup dan kecantikan.</li>
            <li>
              Mengembangkan identitas visual sesuai dengan karakter dan target
              pasar bisnis.
            </li>
            <li>
              Menyesuaikan desain berdasarkan masukan klien hingga mencapai
              hasil akhir yang disepakati.
            </li>
          </p>
        </div>
      </div>

      <div className="div-content">
        <img className="foto-content" src={syaqira} alt="" />

        <div className="text-content">
          <h1>
            Syaqira Cake & Coockies - <i>Logo Designer</i>
          </h1>
          <p>
            <li>
              Mendesain logo untuk usaha cake dan cookies sebagai identitas
              visual brand.
            </li>
            <li>
              Menyesuaikan konsep desain dengan karakter bisnis kuliner dan
              preferensi klien.
            </li>
            <li>
              Mengembangkan identitas visual yang mencerminkan produk dan nilai
              bisnis klien.
            </li>
          </p>
        </div>
      </div>

      <div className="div-content">
        <img className="foto-content" src={cincau} alt="" />

        <div className="text-content">
          <h1>
            Banner Es Cincau - <i>Banner Designer</i>
          </h1>
          <p>
            <li>
              Mengembangkan konsep visual banner promosi untuk usaha minuman Es
              Cincau.
            </li>
            <li>
              Menata elemen grafis dan informasi produk agar mudah dipahami
              pelanggan.
            </li>
            <li>
              Menyesuaikan desain dengan kebutuhan pemasaran dan identitas
              usaha.
            </li>
          </p>
        </div>
      </div>

      <div className="div-content">
        <img className="foto-content" src={ocha} alt="" />

        <div className="text-content">
          <h1>
            Ocha Voucher - <i>Banner Designer</i>
          </h1>
          <p>
            <li>
              Perancangan desain voucher untuk kebutuhan promosi dan pemasaran.
            </li>
            <li>
              Penyesuaian elemen visual agar selaras dengan identitas brand.
            </li>
            <li>
              Kolaborasi dengan klien dalam proses revisi hingga desain final
              siap digunakan.
            </li>
          </p>
        </div>
      </div>

      <div className="div-content">
        <img className="foto-content" src={vector} alt="" />

        <div className="text-content">
          <h1>
            Vector - <i>Design Ilustration</i>
          </h1>
          <p>
            Berikut ini merupakan kumpulan desain vektor yang pernah saya buat
            dalam berbagai proyek. Setiap karya dibuat berdasarkan kebutuhan dan
            konsep yang berbeda, dengan fokus pada ketelitian detail, kerapian
            bentuk, serta penyesuaian terhadap tujuan visual yang diinginkan.
          </p>
          <div className="cek-button">
            <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://drive.google.com/drive/folders/1V9HvwQv2ieoL3zmytaJqSKX2g0EebDyL?usp=sharing",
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
        <img className="foto-content" src={vidIllustration} alt="" />

        <div className="text-content">
          <h1>
            Ilustration Video - <i>Client : Rini</i>
          </h1>
          <p>
            Berikut merupakan kumpulan video ilustrasi yang pernah saya buat
            dalam berbagai proyek dengan konsep dan kebutuhan yang berbeda.
          </p>
          <div className="cek-button">
            <button
              className="cek-aktivitas"
              onClick={() =>
                window.open(
                  "https://drive.google.com/drive/folders/1lsa3dt4Cybs-QbJBZx0x6w1lbvx1dij7?usp=sharing",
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

export default Freelance;

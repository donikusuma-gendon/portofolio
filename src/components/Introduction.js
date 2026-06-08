import foto from "../image/aku (3).png";
import "../css/Introduction.css";

function Introduction() {
  return (
    <div className="img-introduce">
      <img src={foto} alt="image-introduce" />

      <div>
        <h1>
          <span className="sapa">Halo, Saya</span> <br />
          Doni Kusuma, S.Kom
        </h1>
        <p>
          Lulusan Teknik Informatika
          dari IIB Darmajaya dengan ketertarikan di bidang desain dan teknologi.
          Terbiasa bekerja secara disiplin, mudah beradaptasi, dan fokus
          menyelesaikan tugas secara efektif. Siap berkontribusi, belajar dan
          berkembang bersama perusahaan
        </p>
      </div>
      
    </div>
  );
}

export default Introduction;

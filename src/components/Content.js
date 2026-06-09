import "../css/Content.css";
import { useState } from "react";

import Kursus from "../components/content/kursus";
import Projek from "./content/projek";
import Freelance from "./content/freelance";
import Kegiatan from "./content/Kegiatan";
import Pekerjaan from "./content/pekerjaan";

function Content() {
  const [active, setActive] = useState("freelance");

  const menu = [
    { key: "kursus", label: "Pelatihan", component: <Kursus /> },
    { key: "projek", label: "Projek", component: <Projek /> },
    { key: "freelance", label: "Freelance", component: <Freelance /> },
    { key: "kegiatan", label: "Kegiatan", component: <Kegiatan /> },
    { key: "pekerjaan", label: "Pekerjaan", component: <Pekerjaan /> },
  ];

  const sortedMenu = [...menu].sort((a, b) =>
    a.label.localeCompare(b.label)
  );

  return (
    <div className="button-content" id="portofolio">
      {sortedMenu.map((item) => (
        <button
          key={item.key}
          className="menu-btn"
          onClick={() => setActive(item.key)}
        >
          {item.label}
        </button>
      ))}

      <div>
        {sortedMenu.find((item) => item.key === active)?.component}
      </div>
    </div>
  );
}

export default Content;
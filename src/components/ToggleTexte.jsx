import { useState } from "react";

function ToggleTexte() {
  const [visible, setVisible] = useState(true);

  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Masquer" : "Afficher"} le texte
      </button>

      {visible && <p>Voici un paragraphe de texte dynamique !</p>}
    </div>
  );
}
export default ToggleTexte;
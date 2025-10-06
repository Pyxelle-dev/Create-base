import Titre from "./components/Titre";
import ListeFruits from "./components/ListeFruits";
import Family from "./components/Family";
import CarteProfil from "./components/CarteProfil";
import Article from "./components/Article";
import Compteur from "./components/Compteur";
import ToggleTexte from "./components/ToggleTexte";

import { fruits } from "./data/fruits";
import { family } from "./data/family";

function App() {
  return (
    <main style={{ padding: 16 }}>
      <ListeFruits items={fruits} />

      <Family members={family} />

      <section style={{ marginTop: 24 }}>
        <h1>Jour 3 — Les composants</h1>
        <Titre texte="Coucou depuis React !" />
        <Titre texte="Et moi aussi je suis un composant 😊" />
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Jour 3 — Composants React</h2>
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          <CarteProfil
            nom="Sabrina"
            image="https://i.pravatar.cc/150?img=5"
            bio="Développeuse front créative et passionnée par le design 🌿"
          />
          <CarteProfil
            nom="Pierre"
            image="https://i.pravatar.cc/150?img=12"
            bio="Amoureux de la nature, créateur dans l’âme ✨"
          />
          <CarteProfil
            nom="Luna"
            image="https://i.pravatar.cc/150?img=47"
            bio="Designer UX, rêveuse et rigoureuse ☀️"
          />
        </div>
      </section>
      <div>
        <Article 
          titre="Mon premier article" 
          contenu="Voici le contenu de mon tout premier article." 
        />

        <Article 
          titre="Un autre sujet passionnant" 
          contenu="Ce deuxième article parle de React et de la magie des props." 
        />

        <Article 
          titre="Et encore un !" 
          contenu="Chaque composant est réutilisable avec du contenu différent." 
        />
      </div>
      <div>
        <h1>Exercices avec useState</h1>
        <Compteur />
        <ToggleTexte />
      </div>
    </main>
  );
}

export default App;
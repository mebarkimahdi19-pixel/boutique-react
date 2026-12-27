
import './App.css';
import { useState } from 'react';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import ProductList from './components/ProductList';
import Section from './components/Section';
import produits from './data/produits';
import Panier from './components/Panier';

function App() {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);

  // Filtre par catégorie
  const [categorie, setCategorie] = useState('Tous');

  const produitsFiltres = categorie === 'Tous'
    ? produits
    : produits.filter((p) => p.category === categorie);

  const basculerFavori = (id) => {
    if (favoris.includes(id)) {
      setFavoris(favoris.filter((f) => f !== id));
    } else {
      setFavoris([...favoris, id]);
    }
  };
  const supprimerDuPanier = (id) => {
  setPanier(panier.filter((p) => p.id !== id));
};

  const ajouterAuPanier = (produit) => {
  const dejaDansPanier = panier.some((p) => p.id === produit.id);

  if (dejaDansPanier) {
    return;
  }

  setPanier([...panier, produit]);
};

  return (
    <>
      <Header count={panier.length} />

      <main>
        <Section titre="Nos produits">

          {/* Filtre */}
          <select
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
          >
            <option value="Tous">Toutes les catégories</option>
            <option value="beauty">Beauty</option>
            <option value="fragrances">Fragrances</option>
            <option value="groceries">Groceries</option>
          </select>

          <ProductList
            produits={produitsFiltres}
            onAjouterAuPanier={ajouterAuPanier}
            favoris={favoris}
            onBasculerFavori={basculerFavori}
          />
        </Section>

        <Section titre="Mon panier">
          <Panier articles={panier} onSupprimer={supprimerDuPanier} />
        </Section>
      </main>

      <Footer />
      
    </>
  );
}

export default App;

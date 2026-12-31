
import './App.css';
import { useState } from 'react';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import ProductList from './components/ProductList';
import Section from './components/Section';
import produits, { categories } from './data/produits';
import Panier from './components/Panier';
import CategoryFilter from './components/CategoryFilter';
import BarreRecherche from './components/BarreRecherche';
import FormulaireContact from './components/FormulaireContact';
import FormulaireCommande from './components/FormulaireCommande';

function App() {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);

  const [categorie, setCategorie] = useState('tous');

  const [recherche, setRecherche] = useState('');
  const [client, setClient] = useState('');

  const produitsCategorie = categorie === 'tous' ? produits : produits.filter((p) => p.category === categorie);

  

  const produitsFiltres = produitsCategorie.filter((p) =>
  p.title.toLowerCase().includes(recherche.toLowerCase())
 );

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
  setClient('');
};

const confirmerCommande = (nom) => {
  setClient(nom);
  setPanier([]);
};

  return (
    <>
      <Header count={panier.length} />

      <main>
        <Section titre="Catégories">
          <CategoryFilter
            categories={categories}
            categorieChoisie={categorie}
            onChoisir={setCategorie}
          />
        </Section>

    <Section titre="Nos produits">
      <BarreRecherche valeur={recherche} onChanger={setRecherche} />
     <ProductList
        produits={produitsFiltres}
        onAjouterAuPanier={ajouterAuPanier}
        favoris={favoris}
        onBasculerFavori={basculerFavori}
      />
    </Section>

        <Section titre="Mon panier">
       <Panier articles={panier} onSupprimer={supprimerDuPanier} />
      {panier.length > 0 && <FormulaireCommande onConfirmer={confirmerCommande} />}
     {client && <p className="succes">Merci {client}, votre commande est enregistrée</p>}
     </Section>
      

        <Section titre="Contactez-nous">  
          <FormulaireContact />
        </Section>
      
      </main>

      <Footer />
      
    </>
  );
}

export default App;

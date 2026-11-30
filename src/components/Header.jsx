
const Header = ({ count }) => {
  return (
    <header>
      <h1>🛒 Ma boutique</h1>
      <nav>
        <a href="#Accueil">Accueil</a>
        <a href="#Produits">Produits</a>
        <a href="#Panier">Panier ({count})</a>
      </nav>
    </header>
  );
};

export { Header };

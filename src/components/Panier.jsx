import { formatPrix } from '../utils/format';

function Panier({ articles, onSupprimer }) {
  if (articles.length === 0) {
    return <p className="vide">Votre panier est vide</p>;
  }

  const total = articles.reduce((somme, article) => somme + article.price, 0);

  return (
    <div className="panier">
      {articles.map((article) => (
        <div className="panier-ligne" key={article.id}>
          <span>{article.title}</span>
          <span>{formatPrix(article.price)}</span>
          <button onClick={() => onSupprimer(article.id)}>Supprimer</button>
        </div>
      ))}
      <p className="panier-total">Total : {formatPrix(total)}</p>
    </div>
  );
}

export default Panier;
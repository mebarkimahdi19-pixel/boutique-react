import { formatPrix } from '../utils/format';

function ProductCard({
  title,
  price,
  image,
  discountPercentage,
  stock,
  onAjouterAuPanier,
  estFavori,
  onBasculerFavori,
}) {
  return (
    <div className="product-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{formatPrix(price)}</p>

      <div className="badges">
        {discountPercentage > 10 && <span className="promo">Promo</span>}
        {stock < 10 && <span className="stock">Stock limité</span>}
      </div>

      <button className="coeur" onClick={onBasculerFavori}>
        {estFavori ? '♥' : '♡'}
      </button>
      <button onClick={onAjouterAuPanier}>Ajouter au panier</button>
    </div>
  );
}

export default ProductCard;
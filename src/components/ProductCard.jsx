import { formatPrix } from '../utils/format';

function ProductCard({
  title,
  price,
  image,
  discountPercentage,
  stock,
  onAjouterAuPanier,
  onAjouterAuxFavoris,
}) {
  return (
    <div className="product-card">
      <img src={image} alt={title} />

      <h3>{title}</h3>

      <p>{formatPrix(price)}</p>

      <div className="badges">
        {discountPercentage > 10 && (
          <span className="promo">Promo</span>
        )}

        {stock < 10 && (
          <span className="stock">Stock limité</span>
        )}
      </div>
      
      <button onClick={onAjouterAuPanier}>
        Ajouter au panier
      </button>

      <button onClick={onAjouterAuxFavoris}>
        ❤️ Ajouter aux favoris
      </button>
    </div>
  );
}

export default ProductCard;

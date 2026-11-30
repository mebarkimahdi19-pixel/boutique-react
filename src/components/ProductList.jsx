
import ProductCard from './ProductCard';

function ProductList({
  produits,
  onAjouterAuPanier,
  onAjouterAuxFavoris
}) {
  if (produits.length === 0) {
    return <p>Aucun produit</p>;
  }

  return (
    <div className="products">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          title={produit.title}
          price={produit.price}
          image={produit.thumbnail}
          discountPercentage={produit.discountPercentage}
          stock={produit.stock}
          onAjouterAuPanier={() => onAjouterAuPanier(produit)}
          onAjouterAuxFavoris={() => onAjouterAuxFavoris(produit)}
        />
      ))}
    </div>
  );
}

export default ProductList;

import ProductCard from './ProductCard';

function ProductList({ produits, onAjouterAuPanier, favoris, onBasculerFavori }) {
  if (produits.length === 0) {
    return <p className="vide">Aucun produit</p>;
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
          estFavori={favoris.includes(produit.id)}
          onBasculerFavori={() => onBasculerFavori(produit.id)}
        />
      ))}
    </div>
  );
}

export default ProductList;
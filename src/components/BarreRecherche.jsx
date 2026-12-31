function BarreRecherche({ valeur, onChanger }) {
  return (
    <input
      type="text"
      className="recherche"
      placeholder="Rechercher un produit"
      value={valeur}
      onChange={(e) => onChanger(e.target.value)}
    />
  );
}

export default BarreRecherche;
import { useState } from 'react';

function FormulaireCommande({ onConfirmer }) {
  const [form, setForm] = useState({ nom: '', adresse: '', telephone: '', paiement: 'livraison' });

  const modifier = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const envoyer = (e) => {
    e.preventDefault();
    onConfirmer(form.nom);
  };

  return (
    <form className="formulaire" onSubmit={envoyer}>
      <input required name="nom" placeholder="Nom" value={form.nom} onChange={modifier} />
      <input required name="adresse" placeholder="Adresse" value={form.adresse} onChange={modifier} />
      <input required name="telephone" placeholder="Téléphone" value={form.telephone} onChange={modifier} />
      <select required name="paiement" value={form.paiement} onChange={modifier}>
        <option value="livraison">Paiement à la livraison</option>
        <option value="carte">Carte bancaire</option>
      </select>
      <button type="submit">Confirmer la commande</button>
    </form>
  );
}

export default FormulaireCommande;
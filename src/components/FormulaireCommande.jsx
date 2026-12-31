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
      <input name="nom" placeholder="Nom" value={form.nom} onChange={modifier} />
      <input name="adresse" placeholder="Adresse" value={form.adresse} onChange={modifier} />
      <input name="telephone" placeholder="Téléphone" value={form.telephone} onChange={modifier} />
      <select name="paiement" value={form.paiement} onChange={modifier}>
        <option value="livraison">Paiement à la livraison</option>
        <option value="carte">Carte bancaire</option>
      </select>
      <button type="submit">Confirmer la commande</button>
    </form>
  );
}

export default FormulaireCommande;
function CategoryFilter({ categories, categorieChoisie, onChoisir }) {
  return (
    <div className="filtre">
      {['tous', ...categories].map((c) => (
        <button
          key={c}
          className={c === categorieChoisie ? 'actif' : ''}
          onClick={() => onChoisir(c)}
        >
          {c === 'tous' ? 'Tous' : c}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
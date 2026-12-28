function CategoryFilter({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="category-filter" aria-label="Transaction categories">
      {/* Lab 3: the click updates state in App through this callback prop. */}
      {categories.map((category) => (
        <button
          type="button"
          key={category}
          className={`category-filter__item ${category === activeCategory ? 'category-filter__item--active' : ''}`}
          aria-pressed={category === activeCategory}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;

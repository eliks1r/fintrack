import React from 'react';
import Button from '../Button.jsx';
import Badge from '../Badge.jsx';
import { formatMoney } from '../../context/TransactionsContext.jsx';

// Эту же функцию используем без memo в режиме «До оптимизации».
export function ProductItem({ product, onAddToCart }) {
  return <article className="plan-card lab-product">
    <div className="plan-card__body">
      <Badge label={product.category} colorScheme="green" />
      <h3>{product.name}</h3>
      <div className="rating" aria-label={`Рейтинг: ${product.rating} из 5`}>
        <span className="rating__stars" aria-hidden="true">★</span>
        <span className="lab-muted">{product.rating.toFixed(1)} / 5</span>
      </div>
      <div className="plan-card__bottom">
        <div><span className="plan-card__price-label">Цена</span><strong>{formatMoney(product.price)}</strong></div>
        <Button text="Добавить в корзину" variant="outline" onClick={() => onAddToCart(product.id)} />
      </div>
    </div>
  </article>;
}

// Сравнивает props. При стабильных product и onAddToCart пропускает рендер.
export default React.memo(ProductItem);

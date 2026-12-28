import Badge from './Badge.jsx';
import Button from './Button.jsx';
import RatingStars from './RatingStars.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useTransactions } from '../context/TransactionsContext.jsx';

function Card({ title, description, imageUrl, price, category, badgeLabel, badgeColor, score, reviewsCount, onAddFunds, isFavorite, onToggleFavorite }) {
  const { theme } = useTheme();
  const { isLoading } = useTransactions();
  return (
    <article className="plan-card" data-theme={theme}>
      <div className="plan-card__image-wrap">
        <img className="plan-card__image" src={imageUrl} alt="" />
        <Badge label={badgeLabel} colorScheme={badgeColor} />
        <button
          type="button"
          className={`plan-card__favorite ${isFavorite ? 'plan-card__favorite--active' : ''}`}
          aria-label={`${isFavorite ? 'Remove' : 'Add'} ${title} ${isFavorite ? 'from' : 'to'} favorites`}
          aria-pressed={isFavorite}
          onClick={onToggleFavorite}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>
      <div className="plan-card__body">
        <span className="eyebrow">{category}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <RatingStars score={score} reviewsCount={reviewsCount} />
        <div className="plan-card__bottom">
          <div>
            <span className="plan-card__price-label">Start from</span>
            <strong>{price}</strong>
          </div>
          <Button text="Add funds" variant="outline" onClick={onAddFunds} isDisabled={isLoading} />
        </div>
      </div>
    </article>
  );
}

export default Card;

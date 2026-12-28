function RatingStars({ score, reviewsCount }) {
  const filledStars = Math.round(score);
  const stars = '★'.repeat(filledStars) + '☆'.repeat(5 - filledStars);

  return (
    <div className="rating" aria-label={`${score} out of 5 stars from ${reviewsCount} reviews`}>
      <span className="rating__stars" aria-hidden="true">{stars}</span>
      <span className="rating__text">{score.toFixed(1)} ({reviewsCount} reviews)</span>
    </div>
  );
}

export default RatingStars;

function TestimonialCard({ authorName, authorRole, avatar, text, date }) {
  return (
    <article className="testimonial-card">
      <span className="testimonial-card__quote" aria-hidden="true">“</span>
      <p>“{text}”</p>
      <div className="testimonial-card__person">
        <img src={avatar} alt="" width="42" height="42" />
        <div><strong>{authorName}</strong><span>{authorRole}</span></div>
        <time>{date}</time>
      </div>
    </article>
  );
}

export default TestimonialCard;

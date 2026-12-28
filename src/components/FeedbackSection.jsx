import SectionHeader from './SectionHeader.jsx';
import TestimonialCard from './TestimonialCard.jsx';
import { testimonials } from '../data/content.js';

export default function FeedbackSection() {
  return <section className="section feedback" aria-label="User feedback">
    <SectionHeader title="What users are saying" subtitle="Real thoughts from people using FinTrack" align="center" />
    <div className="feedback__grid">{testimonials.map((item) => <TestimonialCard key={item.id} {...item} />)}</div>
  </section>;
}

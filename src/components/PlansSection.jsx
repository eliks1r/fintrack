import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Card from './Card.jsx';
import SectionHeader from './SectionHeader.jsx';
import { financialCards } from '../data/content.js';

const STORAGE_KEY = 'fintrack-favorite-plans';

export default function PlansSection() {
  const { openAdd } = useOutletContext();
  const [favoritePlans, setFavoritePlans] = useState(() => {
    try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); return Array.isArray(saved) ? saved : []; }
    catch { return []; }
  });
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(favoritePlans)); }, [favoritePlans]);

  function toggleFavorite(id) {
    setFavoritePlans((previous) => previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id]);
  }

  return <section className="section plans" id="plans" aria-label="Recommended financial plans">
    <SectionHeader title="Recommended plans" subtitle="Simple options for managing your money" align="center" />
    <p className="plans__hint">Choose a plan that fits your next money goal.</p>
    <div className="plans__grid">
      {financialCards.map((card) => <Card key={card.id} {...card} onAddFunds={openAdd} isFavorite={favoritePlans.includes(card.id)} onToggleFavorite={() => toggleFavorite(card.id)} />)}
    </div>
  </section>;
}

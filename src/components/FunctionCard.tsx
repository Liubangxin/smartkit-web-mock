import type { FunctionCardData } from '../types';

interface FunctionCardProps {
  card: FunctionCardData;
}

export function FunctionCard({ card }: FunctionCardProps) {
  return (
    <div className="func-card">
      <div className="card-icon">{card.icon}</div>
      <div className="card-title">{card.title}</div>
      <div className="card-list">
        {card.items.map((item, idx) => (
          <div key={idx} className="card-item">
            <span className="item-dot">{item.label.startsWith('【') ? '○' : '⊙'}</span>
            {item.label}
            {item.engineerOnly && <span className="item-badge">👤</span>}
          </div>
        ))}
      </div>
      {card.hasMore && (
        <a href="#" className="card-more" onClick={(e) => e.preventDefault()}>更多 &gt;</a>
      )}
    </div>
  );
}

interface FunctionCardGridProps {
  cards: FunctionCardData[];
}

export function FunctionCardGrid({ cards }: FunctionCardGridProps) {
  return (
    <div className="card-grid">
      {cards.map((card, idx) => (
        <FunctionCard key={idx} card={card} />
      ))}
    </div>
  );
}

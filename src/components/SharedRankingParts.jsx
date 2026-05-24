import React from 'react';
import { ArrowDownUp, Check, Package } from 'lucide-react';
import './SharedRankingParts.css';

export function ProgressLine({ value }) {
  return (
    <div className="progress-line">
      <div className="progress-track">
        <span className="progress-fill" style={{ width: `${value}%` }} />
        <span className="progress-flag" style={{ left: `${value}%` }}>
          {value}%
        </span>
        <span className="progress-marker" />
      </div>
    </div>
  );
}

export function MetricBox({ label, children, tone }) {
  return (
    <div className="metric-box">
      <span className="metric-label">{label}</span>
      <strong className={tone}>{children}</strong>
    </div>
  );
}

export function OfficeAvatar({ variant = 'person' }) {
  return (
    <div className={`avatar ${variant === 'appliance' ? 'appliance-avatar' : ''}`} aria-hidden="true">
      {variant === 'appliance' ? (
        <img src="/images/appliance-category-avatar.jpg" alt="" />
      ) : (
        <img src="/images/office-worker-avatar.png" alt="" />
      )}
    </div>
  );
}
//дааа я знаю что картинка денег низкополигональная и смотреть на нее больно, но почему то от нее на душе теплее
export function SortControl({ sortBy, onSortChange }) {
  const [sortOpen, setSortOpen] = React.useState(false);
  const sortOptions = [
    { id: 'amount', label: 'По сумме', iconSrc: '/icons/moneys.png' },
    { id: 'quantity', label: 'По количеству', icon: Package },
  ];

  return (
    <div className={sortOpen ? 'sort-control open' : 'sort-control'}>
      <button
        className="sort-button"
        aria-expanded={sortOpen}
        aria-label="Сортировка"
        onClick={() => setSortOpen((isOpen) => !isOpen)}
      >
        <ArrowDownUp size={16} strokeWidth={1.9} />
      </button>

      {sortOpen && (
        <div className="sort-popover">
          {sortOptions.map((option) => {
            const Icon = option.icon;
            return (
              <button
                className="sort-option"
                key={option.id}
                onClick={() => {
                  onSortChange(option.id);
                  setSortOpen(false);
                }}
              >
                {option.iconSrc ? (
                  <img className="sort-option-icon" src={option.iconSrc} alt="" />
                ) : (
                  <Icon className="sort-option-icon" size={20} strokeWidth={1.8} />
                )}
                <span>{option.label}</span>
                {sortBy === option.id && <Check className="sort-check" size={20} strokeWidth={2.1} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function EmptyState({ subtitle, title, withPlaceholder = false }) {
  return (
    <div className="empty-state-wrap">
      <div className="empty-state">
        <span className="empty-state-icon">!</span>
        <div>
          <strong>{title}</strong>
          <span>{subtitle}</span>
        </div>
      </div>
      {withPlaceholder && <div className="empty-state-placeholder" />}
    </div>
  );
}

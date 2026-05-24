import React, { useState } from 'react';
import { EmptyState, SortControl } from './SharedRankingParts.jsx';
import './TopClientsCitiesCard.css';

const clients = [
  { name: 'Айзада Midou Бейнеу', phone: '+7 (701) 484 82 40', amount: '1 345 456 ₸' },
  { name: 'Данияр Султанов Атырау', phone: '+7 (705) 123 45 67', amount: '2 000 300 ₸' },
  { name: 'Алия Жунусова Алматы', phone: '+7 (707) 234 56 78', amount: '1 500 000 ₸' },
  { name: 'Сергей Петров Нур-Султан', phone: '+7 (701) 345 67 89', amount: '3 000 000 ₸' },
  { name: 'Мадина Тулешова Шымкент', phone: '+7 (708) 456 78 90', amount: '4 200 100 ₸' },
  { name: 'Игорь Сидоров Караганда', phone: '+7 (709) 567 89 01', amount: '950 000 ₸' },
  { name: 'Заира Кайратова Павлодар', phone: '+7 (706) 678 90 12', amount: '2 800 500 ₸' },
  { name: 'Дмитрий Карпов Усть-Каменогорск', phone: '+7 (702) 789 01 23', amount: '1 200 000 ₸' },
];

const cities = [
  {
    name: 'Алматы',
    customers: '4 567',
    amount: '1 345 456 ₸',
    quantity: '300 шт',
  },
  {
    name: 'Астана',
    customers: '3 210',
    amount: '987 654 ₸',
    quantity: '150 шт',
  },
  {
    name: 'Шымкент',
    customers: '2 800',
    amount: '654 321 ₸',
    quantity: '200 шт',
  },
  {
    name: 'Караганда',
    customers: '1 900',
    amount: '432 100 ₸',
    quantity: '100 шт',
  },
  {
    name: 'Талдыкорган',
    customers: '1500',
    amount: '321 000 ₸',
    quantity: '80 шт',
  },
  {
    name: 'Павлодар',
    customers: '1200',
    amount: '210 500 ₸',
    quantity: '70 шт',
  },
  {
    name: 'Усть-Каменогорск',
    customers: '950',
    amount: '180 000 ₸',
    quantity: '60 шт',
  },
  {
    name: 'Усть-Каменогорск',
    customers: '880',
    amount: '170 000 ₸',
    quantity: '55 шт',
  },
];

function AmountPair({ amount, quantity, sortBy }) {
  if (!quantity) {
    return <strong>{amount}</strong>;
  }

  const primary = sortBy === 'amount' ? amount : quantity;
  const secondary = sortBy === 'amount' ? quantity : amount;

  return (
    <strong>
      {primary} <em>- {secondary}</em>
    </strong>
  );
}

function ClientRow({ client }) {
  return (
    <article className="client-city-row">
      <div className="client-city-copy">
        <h3>{client.name}</h3>
        <span>{client.phone}</span>
      </div>
      <div className="client-city-value">
        <span>Куплено на:</span>
        <AmountPair amount={client.amount} />
      </div>
    </article>
  );
}

function CityRow({ city, sortBy }) {
  return (
    <article className="client-city-row">
      <div className="client-city-copy">
        <h3>{city.name}</h3>
        <span>Покупателей: {city.customers}</span>
      </div>
      <div className="client-city-value">
        <span>Куплено на:</span>
        <AmountPair amount={city.amount} quantity={city.quantity} sortBy={sortBy} />
      </div>
    </article>
  );
}

//я такаие суммы только в кино 
function ClientsContent() {
  return (
    <div className="client-city-list">
      {clients.map((client) => (
        <ClientRow client={client} key={client.name} />
      ))}
    </div>
  );
}

function CitiesContent({ sortBy }) {
  return (
    <div className="client-city-list">
      {cities.map((city, index) => (
        <CityRow city={city} key={`${city.name}-${index}`} sortBy={sortBy} />
      ))}
    </div>
  );
}

export function TopClientsCitiesCard({ empty = false, initialTab = 'clients' }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [sortBy, setSortBy] = useState('amount');
  const isCitiesTab = activeTab === 'cities';

  return (
    <section className="ranking-card client-city-card">
      <header className="tabs client-city-tabs">
        <div className="tabGroup">
          <button
            className={activeTab === 'clients' ? 'ranking-tab active' : 'ranking-tab'}
            onClick={() => setActiveTab('clients')}
          >
            <span>Топ клиентов</span>
          </button>
          <button
            className={activeTab === 'cities' ? 'ranking-tab active' : 'ranking-tab'}
            onClick={() => setActiveTab('cities')}
          >
            <span>Топ городов</span>
          </button>
        </div>
        {isCitiesTab && <SortControl sortBy={sortBy} onSortChange={setSortBy} />}
      </header>

      <div className="ranking-content">
        {empty ? (
          <EmptyState
            subtitle={`Нет найденных ${isCitiesTab ? 'городов' : 'клиентов'} за данный период`}
            title={isCitiesTab ? 'Нет городов' : 'Нет клиентов'}
          />
        ) : isCitiesTab ? (
          <CitiesContent sortBy={sortBy} />
        ) : (
          <ClientsContent />
        )}
      </div>
    </section>
  );
}

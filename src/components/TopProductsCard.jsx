import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { EmptyState, MetricBox, OfficeAvatar, SortControl } from './SharedRankingParts.jsx';
import './TopProductsCard.css';

export const products = [
  {
    title: 'Гель для стирки Midou 2л',
    article: '95950803030949',
    sold: '64 шт',
    soldMoney: '1 345 456 ₸',
    stock: '64 шт',
    stockMoney: '1 345 456 ₸',
    returns: '0 шт',
    returnsMoney: '0 ₸',
  },
  {
    title: 'Ультрамягкие натуральные бума...',
    article: '95950803030949',
    sold: '64 шт',
    soldMoney: '1 345 456 ₸',
    stock: '64 шт',
    stockMoney: '1 345 456 ₸',
    returns: '0 шт',
    returnsMoney: '0 ₸',
  },
  {
    title: 'Омолаживающий набор с 24K зол...',
    article: '95950803030949',
    sold: '300 шт',
    soldMoney: '50 000 ₸',
    stock: '64 шт',
    stockMoney: '1 345 456 ₸',
    returns: '0 шт',
    returnsMoney: '0 ₸',
  },
];

const categories = [
  {
    title: 'Бытовая техника',
    subtitle: 'Холодильники, пылесосы, утюги и др.',
    sold: '64 шт',
    soldMoney: '1 345 456 ₸',
    returns: '0 шт',
    returnsMoney: '0 ₸',
  },
  {
    title: 'Малая техника для кухни',
    subtitle: 'Мультиварки, блендеры, миксеры и др.',
    sold: '64 шт',
    soldMoney: '1 345 456 ₸',
    returns: '0 шт',
    returnsMoney: '0 ₸',
  },
];

const returns = [
  {
    title: 'Телевизор PD',
    article: '95950803030949',
    returned: '301 шт',
    returnedMoney: '10 млн ₸',
    stock: '32 шт',
    stockMoney: '1 345 456 ₸',
    sold: '105 шт',
    soldMoney: '700 220 ₸',
  },
  {
    title: 'Ультрамягкие натуральные бума...',
    article: '95950803030949',
    returned: '245 шт',
    returnedMoney: '5 млн ₸',
    stock: '12 шт',
    stockMoney: '50 000 ₸',
    sold: '100 шт',
    soldMoney: '345 220 ₸',
  },
];

//не могу сказать что я верстал как сеньёр , но когда она смотрела я кричал дайте мне таск 
function ProductHeader({ item, image = 'person' }) {
  return (
    <div className="product-row-head">
      <OfficeAvatar variant={image} />
      <div className="product-title">
        <h3>{item.title}</h3>
        <span>{item.article ? `артикул: ${item.article}` : item.subtitle}</span>
      </div>
      <button className="play-button" aria-label={`Открыть ${item.title}`}>
        <ChevronRight size={17} />
      </button>
    </div>
  );
}

function SortableMetric({ label, amount, quantity, tone, sortBy }) {
  const primary = sortBy === 'amount' ? amount : quantity;
  const secondary = sortBy === 'amount' ? quantity : amount;

  return (
    <MetricBox label={label} tone={tone}>
      {primary} <em>- {secondary}</em>
    </MetricBox>
  );
}

function ProductRow({ item, sortBy }) {
  return (
    <article className="ranking-row product-row">
      <ProductHeader item={item} />
      <div className="product-metrics three">
        <SortableMetric
          label="Продано:"
          amount={item.soldMoney}
          quantity={item.sold}
          tone="positive"
          sortBy={sortBy}
        />
        <SortableMetric
          label="Остаток:"
          amount={item.stockMoney}
          quantity={item.stock}
          tone="neutral"
          sortBy={sortBy}
        />
        <SortableMetric
          label="Возврат:"
          amount={item.returnsMoney}
          quantity={item.returns}
          tone="negative"
          sortBy={sortBy}
        />
      </div>
    </article>
  );
}

function CategoryRow({ item, sortBy }) {
  return (
    <article className="ranking-row category-row">
      <ProductHeader item={item} image="appliance" />
      <div className="category-divider" />
      <div className="product-metrics two">
        <SortableMetric
          label="Продано:"
          amount={item.soldMoney}
          quantity={item.sold}
          tone="positive"
          sortBy={sortBy}
        />
        <SortableMetric
          label="Возвраты:"
          amount={item.returnsMoney}
          quantity={item.returns}
          tone="negative"
          sortBy={sortBy}
        />
      </div>
    </article>
  );
}

function ReturnRow({ item, sortBy }) {
  return (
    <article className="ranking-row product-row">
      <ProductHeader item={item} />
      <div className="product-metrics three">
        <SortableMetric
          label="Возврат:"
          amount={item.returnedMoney}
          quantity={item.returned}
          tone="negative"
          sortBy={sortBy}
        />
        <SortableMetric
          label="Остаток:"
          amount={item.stockMoney}
          quantity={item.stock}
          tone="neutral"
          sortBy={sortBy}
        />
        <SortableMetric
          label="Продано:"
          amount={item.soldMoney}
          quantity={item.sold}
          tone="positive"
          sortBy={sortBy}
        />
      </div>
    </article>
  );
}

function ProductsContent({ sortBy }) {
  return (
    <div className="products-list">
      {products.map((item) => (
        <ProductRow item={item} key={item.title} sortBy={sortBy} />
      ))}
    </div>
  );
}

function CategoriesContent({ sortBy }) {
  return (
    <div className="products-list">
      {categories.map((item) => (
        <CategoryRow item={item} key={item.title} sortBy={sortBy} />
      ))}
    </div>
  );
}

function ReturnsContent({ sortBy }) {
  return (
    <div className="products-list">
      {returns.map((item) => (
        <ReturnRow item={item} key={item.title} sortBy={sortBy} />
      ))}
    </div>
  );
}

const contentByTab = {
  products: ProductsContent,
  categories: CategoriesContent,
  returns: ReturnsContent,
};

const emptyByTab = {
  products: {
    title: 'Нет товаров',
    subtitle: 'Нет найденных товаров за данный период',
  },
  categories: {
    title: 'Нет категорий товаров',
    subtitle: 'Нет найденных категорий товаров за данный период',
  },
  returns: {
    title: 'Нет возвратов',
    subtitle: 'Нет возвратов за данный период',
  },
};

export function TopProductsCard({ empty = false, initialTab = 'products' }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [sortBy, setSortBy] = useState('amount');
  const ActiveContent = contentByTab[activeTab];

  return (
    <section className="ranking-card product-card">
      <header className="tabs product-tabs">
        <div className="tabGroup">
          <button
            className={activeTab === 'products' ? 'ranking-tab active' : 'ranking-tab'}
            onClick={() => setActiveTab('products')}
          >
            <span>Топ товаров</span>
          </button>
          <button
            className={activeTab === 'categories' ? 'ranking-tab active' : 'ranking-tab'}
            onClick={() => setActiveTab('categories')}
          >
            <span>Топ категорий</span>
          </button>
          <button
            className={activeTab === 'returns' ? 'ranking-tab active' : 'ranking-tab'}
            onClick={() => setActiveTab('returns')}
          >
            <span>Топ возвратов</span>
          </button>
        </div>
        <SortControl sortBy={sortBy} onSortChange={setSortBy} />
      </header>

      <div className="ranking-content">
        {empty ? (
          <EmptyState {...emptyByTab[activeTab]} />
        ) : (
          <ActiveContent sortBy={sortBy} />
        )}
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './SalesWarehouseSummary.css';

const warehouseCards = [
  {
    rows: [
      { label: 'Склад обработка:', value: '0 ₸', docs: '0 документов' },
      { label: 'Склад готово:', value: '1 345 222 ₸', docs: '5 документов', tone: 'ready' },
    ],
  },
  {
    rows: [
      { label: 'В ожидании:', value: '0 ₸', docs: '0 документов' },
      { label: 'Касса обработка:', value: '0 ₸', docs: '5 документов', tone: 'cash' },
    ],
  },
];

export function SalesWarehouseSummary() {
  const [warehouseIndex, setWarehouseIndex] = useState(0);
  const activeWarehouse = warehouseCards[warehouseIndex];

  function showWarehouse(direction) {
    setWarehouseIndex((current) => (current + direction + warehouseCards.length) % warehouseCards.length);
  }

  return (
    <section className="sales-warehouse">
      <article className="sales-month-card">
        <p>Продажи за июль</p>
        <strong>1 629 619 ₸</strong>
        <span>-66% от прошлого месяца</span>

        <div className="sales-plan-box">
          <span>План:</span>
          <div className="sales-plan">
            <em>0 ₸</em>
            <b>0%</b>
          </div>
          <div className="sales-progress" aria-hidden="false" />
        </div>
      </article>

      <article className="warehouse-card">
        {activeWarehouse.rows.map((row) => (
          <div className="warehouse-row" key={row.label}>
            <div>
              <span>{row.label}</span>
              <strong className={row.tone || ''}>{row.value}</strong>
            </div>
            <em>{row.docs}</em>
          </div>
        ))}

        <div className="warehouse-actions">
          <button aria-label="Предыдущая карточка календаря" onClick={() => showWarehouse(-1)} type="button">
            <ChevronLeft size={27} fill="currentColor" />
          </button>
          <button aria-label="Следующая карточка календаря" onClick={() => showWarehouse(1)} type="button">
            <ChevronRight size={27} fill="currentColor" />
          </button>
        </div>
      </article>
    </section>
  );
}

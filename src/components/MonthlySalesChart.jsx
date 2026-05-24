import React from 'react';
import { products } from './TopProductsCard.jsx';
import './MonthlySalesChart.css';

const previousMonth = {
  amount: 1000400,
  docs: 154,
};

const currentReturns = {
  amount: 300000,
  docs: 3,
};

const chartSeries = {
  current: [0, 0, 0, 520000, 860000, 95000, 1800000, 420000, 160000, 780000, 0, 1080000, 210000, 100000, 1550000, 280000, 0, 1080000, 25000, 0, 0, 0, 0, 780000, 560000, 880000, 85000, 1800000, 420000, 160000, 780000, 0, 1080000, 180000],
  previous: [0, 720000, 0, 50000, 0, 1080000, 190000, 1040000, 160000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  returns: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 720000, 0, 60000, 0, 1080000, 180000, 1040000, 160000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
};

function toNumber(value) {
  return Number(String(value).replace(/[^\d]/g, '')) || 0;
}

function formatTenge(value) {
  return `${value.toLocaleString('ru-RU').replace(/\u00a0/g, ' ')} ₸`;
}

function getPoints(values, maxValue, width, height, left, top) {
  const step = width / (values.length - 1);

  return values.map((value, index) => {
    const x = left + index * step;
    const y = top + height - (value / maxValue) * height;
    return [x, y];
  });
}

function pointsToPath(points) {
  return points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
}

function pointsToArea(points, bottom) {
  const first = points[0];
  const last = points[points.length - 1];
  return `${pointsToPath(points)} L ${last[0].toFixed(1)} ${bottom} L ${first[0].toFixed(1)} ${bottom} Z`;
}

function ChartLine({ points, color, fill }) {
  return (
    <>
      <path d={pointsToArea(points, 258)} fill={fill} />
      <path d={pointsToPath(points)} fill="none" stroke={color} strokeWidth="2.2" />
      {points.map(([x, y], index) => (
        <circle cx={x} cy={y} fill={color} key={index} r="3" />
      ))}
    </>
  );
}

function SummaryTile({ label, amount, docs, tone }) {
  return (
    <div className={`monthly-summary-tile ${tone}`}>
      <div>
        <span>{label}</span>
        <strong>{amount}</strong>
      </div>
      <i />
      <em>{docs} док.</em>
    </div>
  );
}

export function MonthlySalesChart() {
  const currentAmount = 1711400 || products.reduce((sum, product) => sum + toNumber(product.soldMoney), 0);
  const currentDocs = toNumber(products[0]?.sold);
  const chartWidth = 1274;
  const chartHeight = 216;
  const chartLeft = 25;
  const chartTop = 42;
  const maxValue = 2000000;
  const currentPoints = getPoints(chartSeries.current, maxValue, chartWidth, chartHeight, chartLeft, chartTop);
  const previousPoints = getPoints(chartSeries.previous, maxValue, chartWidth, chartHeight, chartLeft, chartTop);
  const returnsPoints = getPoints(chartSeries.returns, maxValue, chartWidth, chartHeight, chartLeft, chartTop);
  const dateLabels = ['01.12.25', '03.12.25', '05.12.25', '07.12.25', '09.12.25', '11.12.25', '13.12.25', '15.12.25', '17.12.25', '19.12.25', '21.12.25', '23.12.25', '25.12.25', '27.12.25', '29.12.25', '31.12.25'];

  return (
    <section className="monthly-chart-card">
      <div className="monthly-summary">
        <SummaryTile label="Текущий месяц:" amount={formatTenge(currentAmount)} docs={currentDocs} tone="current" />
        <SummaryTile label="Предыдущий месяц:" amount={formatTenge(previousMonth.amount)} docs={previousMonth.docs} tone="previous" />
        <SummaryTile label="Возвраты текущего месяца:" amount={formatTenge(currentReturns.amount)} docs={currentReturns.docs} tone="returns" />
      </div>

      <svg className="monthly-chart" viewBox="0 0 1322 285" role="img" aria-label="График продаж по дням">
        <text x="0" y="35" className="chart-axis-label">2.000.000 ₸</text>
        <line x1="0" x2="1322" y1="44" y2="44" className="chart-top-line" />
        {Array.from({ length: 34 }).map((_, index) => {
          const x = chartLeft + index * (chartWidth / 33);
          return <line className="chart-grid-line" key={index} x1={x} x2={x} y1="44" y2="258" />;
        })}
        <ChartLine points={previousPoints} color="#f2b600" fill="rgba(242, 182, 0, 0.12)" />
        <ChartLine points={returnsPoints} color="#ff3838" fill="rgba(255, 56, 56, 0.16)" />
        <ChartLine points={currentPoints} color="#087cff" fill="rgba(8, 124, 255, 0.12)" />
        {dateLabels.map((label, index) => {
          const x = chartLeft + (index * 2 + 1) * (chartWidth / 33);
          return (
            <text className="chart-date-label" key={label} x={x} y="276">
              {label}
            </text>
          );
        })}
      </svg>
    </section>
  );
}

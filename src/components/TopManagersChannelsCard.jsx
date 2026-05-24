import React, { useState } from 'react';
import { ChevronDown, ChevronRight, ChevronsUpDown, X } from 'lucide-react';
import { EmptyState, MetricBox, OfficeAvatar, ProgressLine } from './SharedRankingParts.jsx';
import './TopManagersChannelsCard.css';

const cities = [
  {
    name: 'Алматы',
    count: '2 кан.',
    channels: [
      {
        name: 'Айдын опт',
        shipmentPoints: 2,
        soldUnits: 4,
        soldAmount: '134 315 ₸',
        planStatus: 'Перевыполнение',
        planAmount: '134 315 ₸',
        returnsUnits: 0,
        returnsAmount: '0 ₸',
        progress: 0,
      },
      {
        name: 'Айдын опт',
        shipmentPoints: 2,
        soldUnits: 4,
        soldAmount: '134 315 ₸',
        planStatus: 'Перевыполнение',
        planAmount: '134 315 ₸',
        returnsUnits: 0,
        returnsAmount: '0 ₸',
        progress: 53,
      },
    ],
  },
  {
    name: 'Шымкент',
    count: '5 кан.',
    channels: [
      {
        name: 'Береке маркет',
        shipmentPoints: 3,
        soldUnits: 8,
        soldAmount: '245 900 ₸',
        planStatus: 'Выполнено',
        planAmount: '220 000 ₸',
        returnsUnits: 1,
        returnsAmount: '12 500 ₸',
        progress: 64,
      },
      {
        name: 'Орда опт',
        shipmentPoints: 2,
        soldUnits: 6,
        soldAmount: '198 430 ₸',
        planStatus: 'Перевыполнение',
        planAmount: '175 000 ₸',
        returnsUnits: 0,
        returnsAmount: '0 ₸',
        progress: 72,
      },
      {
        name: 'Шымкент снаб',
        shipmentPoints: 4,
        soldUnits: 11,
        soldAmount: '312 700 ₸',
        planStatus: 'В плане',
        planAmount: '360 000 ₸',
        returnsUnits: 2,
        returnsAmount: '18 000 ₸',
        progress: 45,
      },
      {
        name: 'Тауар плюс',
        shipmentPoints: 1,
        soldUnits: 3,
        soldAmount: '91 250 ₸',
        planStatus: 'Выполнено',
        planAmount: '90 000 ₸',
        returnsUnits: 0,
        returnsAmount: '0 ₸',
        progress: 58,
      },
      {
        name: 'Mega Trade',
        shipmentPoints: 2,
        soldUnits: 5,
        soldAmount: '156 840 ₸',
        planStatus: 'В плане',
        planAmount: '210 000 ₸',
        returnsUnits: 1,
        returnsAmount: '7 900 ₸',
        progress: 39,
      },
    ],
  },
  {
    name: 'Астана',
    count: '1 кан.',
    channels: [
      {
        name: 'Capital opt',
        shipmentPoints: 1,
        soldUnits: 7,
        soldAmount: '276 100 ₸',
        planStatus: 'Перевыполнение',
        planAmount: '240 000 ₸',
        returnsUnits: 0,
        returnsAmount: '0 ₸',
        progress: 81,
      },
    ],
  },
];

const managers = [
  {
    name: 'Алия Нурбекова',
    location: 'Каспи',
    sold: '2 500 200 ₸',
    soldUnits: 30,
    returns: '100 ₸',
    returnsUnits: 1,
    progress: 0,
  },
  {
    name: 'Данияр Султанов',
    location: 'Halyk',
    sold: '3 100 000 ₸',
    soldUnits: 50,
    returns: '200 ₸',
    returnsUnits: 2,
    progress: 53,
  },
  {
    name: 'Айгуль Тулегенова',
    location: 'Финанс',
    sold: '1 800 500 ₸',
    soldUnits: 20,
    returns: '150 ₸',
    returnsUnits: 1,
    progress: 48,
  },
  {
    name: 'Руслан Жумабаев',
    location: 'Тенге',
    sold: '1 420 900 ₸',
    soldUnits: 18,
    returns: '0 ₸',
    returnsUnits: 0,
    progress: 37,
  },
];

//я тут чуть чуть дополнил города , в надежде что вы не заметите что флажок другой (от него уже не тепло на душе)
function ChannelRow({ channel }) {
  return (
    <article className="card">
      <header className="row-title">
        <h3>{channel.name}</h3>
        <button className="shipment-button">
          <span>Точки отгрузки</span>
          <b>{channel.shipmentPoints}</b>
          <ChevronDown size={15} />
        </button>
      </header>

      <div className="channel-metrics">
        <MetricBox label={`Продано: ${channel.soldUnits} шт`} tone="positive">
          {channel.soldAmount}
        </MetricBox>
        <MetricBox
          label={
            <>
              План: <span className="plan-status">{channel.planStatus}</span>
            </>
          }
          tone="neutral"
        >
          {channel.planAmount}
        </MetricBox>
        <MetricBox label={`Возвраты: ${channel.returnsUnits} шт`} tone="negative">
          {channel.returnsAmount}
        </MetricBox>
      </div>

      <ProgressLine value={channel.progress} />
    </article>
  );
}

function ChannelsContent({ empty, openCities, onToggleCity }) {
  return (
    <div className="channels-list">
      {cities.map((city) => (
        <section className="city-group" key={city.name}>
          <button
            className="city-header"
            onClick={() => {
              if (!empty) onToggleCity(city.name);
            }}
            type="button"
          >
            <div>
              {!empty && openCities.includes(city.name) ? <X size={17} /> : <ChevronsUpDown size={16} />}
              <h2>{city.name}</h2>
            </div>
            <span>{city.count}</span>
          </button>

          {!empty && openCities.includes(city.name) && (
            <div className="city-items">
              {city.channels.map((channel, index) => (
                <ChannelRow channel={channel} key={`${channel.name}-${index}`} />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

function ManagerRow({ manager }) {
  return (
    <article className="ranking-row manager-row">
      <div className="manager-main">
        <OfficeAvatar />
        <div className="manager-info">
          <h3>{manager.name}</h3>
          <span>{manager.location}</span>
        </div>
        <button className="play-button" aria-label={`Открыть ${manager.name}`}>
          <ChevronRight size={17} />
        </button>
      </div>

      <div className="manager-metrics">
        <MetricBox label="Продано:" tone="positive">
          {manager.sold} <em>- {manager.soldUnits} шт</em>
        </MetricBox>
        <MetricBox label="Возврат:" tone="negative">
          {manager.returns} <em>- {manager.returnsUnits} шт</em>
        </MetricBox>
      </div>

      <ProgressLine value={manager.progress} />
    </article>
  );
}

function ManagersContent({ empty }) {
  if (empty) {
    return (
      <EmptyState
        subtitle="Нет найденных менеджеров за данный период"
        title="Нет менеджеров"
        withPlaceholder
      />
    );
  }

  return (
    <div className="managers-list">
      {managers.map((manager) => (
        <ManagerRow manager={manager} key={manager.name} />
      ))}
    </div>
  );
}

export function TopManagersChannelsCard({ empty = false, initialTab = 'channels' }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [openCities, setOpenCities] = useState(['Алматы']);

  function toggleCity(cityName) {
    setOpenCities((current) =>
      current.includes(cityName)
        ? current.filter((name) => name !== cityName)
        : [...current, cityName],
    );
  }

  return (
    <section className="ranking-card top-channels-managers-card">
      <header className="tabs">
        <div className="tabGroup">
          <button
            className={activeTab === 'channels' ? 'ranking-tab active' : 'ranking-tab'}
            onClick={() => setActiveTab('channels')}
          >
            <span>Топ каналов</span>
          </button>
          <button
            className={activeTab === 'managers' ? 'ranking-tab active' : 'ranking-tab'}
            onClick={() => setActiveTab('managers')}
          >
            <span>Топ менеджеров</span>
          </button>
        </div>
        <button className="reset-button" onClick={() => setOpenCities(['Алматы'])} type="button">
          <span>Сбросить</span>
        </button>
      </header>

      <div className="ranking-content">
        {activeTab === 'channels' ? (
          <ChannelsContent empty={empty} onToggleCity={toggleCity} openCities={empty ? [] : openCities} />
        ) : (
          <ManagersContent empty={empty} />
        )}
      </div>
    </section>
  );
}

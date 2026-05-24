import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Bell,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  ClipboardList,
  Database,
  FileText,
  Home,
  Menu,
  Moon,
  Search,
  Settings,
  Store,
  Truck,
  Users,
} from 'lucide-react';
import { TopManagersChannelsCard } from './components/TopManagersChannelsCard.jsx';
import { TopProductsCard } from './components/TopProductsCard.jsx';
import { TopClientsCitiesCard } from './components/TopClientsCitiesCard.jsx';
import { MonthlySalesChart } from './components/MonthlySalesChart.jsx';
import { SalesWarehouseSummary } from './components/SalesWarehouseSummary.jsx';
import { CalendarRangePicker } from './components/CalendarRangePicker.jsx';
import './styles.css';

// тот кто будет проверять код , я тут посхалки забаыные оставил что бы у вас хоть чуть чуть настроение поднялось))


const navItems = [
  { label: 'Главная', icon: Home },
  { label: 'CRM', icon: Users },
  { label: 'Менеджер задач', icon: ClipboardList },
  { label: 'Склад', icon: Store, hasChevron: true },
  { label: 'Организация', icon: Building2 },
  { label: 'Бухгалтерия', icon: Database },
  { label: 'Аналитика', icon: ChartNoAxesCombined, active: true },
  { label: 'Отчеты', icon: FileText, hasChevron: true },
];

function Sidebar({ collapsed, onToggle }) {
  const [darkTheme, setDarkTheme] = useState(false);

  return (
    <aside className="dashboard-sidebar">
      <button
        className={collapsed ? 'sidebar-menu active' : 'sidebar-menu'}
        aria-label={collapsed ? 'Развернуть меню' : 'Свернуть меню'}
        onClick={onToggle}
        type="button"
      >
        <Menu size={18} />
      </button>

      <nav className="dashboard-nav" aria-label="Основная навигация">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button className={item.active ? 'dashboard-nav-item active' : 'dashboard-nav-item'} key={item.label}>
              <Icon size={16} />
              <span>{item.label}</span>
              {item.hasChevron && <ChevronDown size={14} />}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-secondary">
        <button className="dashboard-nav-item">
          <BookOpen size={16} />
          <span>Справочник</span>
        </button>
        <button className="dashboard-nav-item">
          <Settings size={16} />
          <span>Настройки</span>
        </button>
        <button
          className={darkTheme ? 'theme-row active' : 'theme-row'}
          type="button"
          aria-pressed={darkTheme}
          onClick={() => setDarkTheme((isActive) => !isActive)}
        >
          <Moon size={16} />
          <span>Темная тема</span>
          <i />
        </button>
      </div>

      <div className="office-switcher">
        <b>Z</b>
        <span>Zymyran Office</span>
        <ChevronDown size={15} />
      </div>
    </aside>
  );
}

function TopBar() {
  return (
    <header className="dashboard-topbar">
      <label className="dashboard-search">
        <Search size={15} />
        <input placeholder="Поиск" />
      </label>
      <div className="topbar-actions">
        <BriefcaseBusiness size={15} />
        <Bell size={15} />
        <img className="topbar-user-avatar" src="/images/topbar-user-avatar.png" alt="" />
        <ChevronDown size={15} />
      </div>
    </header>
  );
}

function FilterButton({ className = '', icon: Icon, label, onClick, value }) {
  return (
    <button className={`dashboard-filter ${className}`} onClick={onClick} type="button">
      <Icon size={15} />
      <span>
        <span className="filter-label">{label}:</span> <span className="filter-value">{value}</span>
      </span>
      <ChevronDown size={15} />
    </button>
  );
}

function rangeToTimePair(range) {
  return range
    .split('-')
    .map((date) => {
      const [month, day, year] = date.split('.').map(Number);
      return new Date(2000 + year, month - 1, day).getTime();
    })
    .sort((a, b) => a - b)
    .join('-');
}

function App() {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  //дефолтное значение календаря при котором будет видна инфа из карточек 
  const defaultDateRange = '07.01.25-07.31.25';
  const [dateRange, setDateRange] = useState(defaultDateRange);
  const emptyCards = rangeToTimePair(dateRange) !== rangeToTimePair(defaultDateRange);

  return (
    <div className={sidebarCollapsed ? 'dashboard-page sidebar-collapsed' : 'dashboard-page'}>
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((value) => !value)} />
      <div className="dashboard-shell">
        <TopBar />
        <main className="dashboard-main">
          <header className="dashboard-header">
            <div>
              <h1>Аналитика</h1>
              <div className="dashboard-tabs">
                <button className="active">Топ продаж</button>
                <button>Для брендов</button>
                <button>Power BI</button>
              </div>
            </div>
            <div className="dashboard-filters">
              <FilterButton icon={Building2} label="Город" value="Все" />
              <FilterButton icon={Truck} label="Канал" value="Все каналы" />
              <FilterButton
                className="date-filter"
                icon={CalendarDays}
                label="Дата"
                onClick={() => setCalendarOpen(true)}
                value={dateRange}
              />
            </div>
          </header>

          <section className="dashboard-top-grid">
            <SalesWarehouseSummary />
            <MonthlySalesChart />
          </section>

          <section className="dashboard-card-grid">
            <TopManagersChannelsCard empty={emptyCards} initialTab="channels" />
            <TopProductsCard empty={emptyCards} initialTab="products" />
            <TopClientsCitiesCard empty={emptyCards} initialTab="clients" />
          </section>
        </main>
      </div>
      {calendarOpen && (
        <CalendarRangePicker
          value={dateRange}
          onApply={(nextRange) => {
            setDateRange(nextRange);
            setCalendarOpen(false);
          }}
          onClose={() => setCalendarOpen(false)}
        />
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);

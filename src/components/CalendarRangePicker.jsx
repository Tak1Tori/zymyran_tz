import React from 'react';
import { ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight } from 'lucide-react';
import './CalendarRangePicker.css';

const days = ['Mon', 'Tue', 'Wen', 'Thu', 'Fri', 'Sat', 'Sun'];
const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function addMonths(monthDate, offset) {
  return new Date(monthDate.getFullYear(), monthDate.getMonth() + offset, 1);
}

function toKey(date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

function formatDate(date) {
  return `${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}.${String(date.getFullYear()).slice(2)}`;
}

function parseDate(value) {
  const [month, day, year] = value.split('.').map(Number);
  return new Date(2000 + year, month - 1, day);
}

function parseRange(value) {
  const [start, end] = value.split('-');
  return {
    start: parseDate(start),
    end: parseDate(end),
  };
}
//да я не самый приятный и обоятельныц календарь, но что бы ни кто(
function makeMonthDays(monthDate) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const first = new Date(year, month, 1);
  const mondayIndex = (first.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - mondayIndex);

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return {
      date,
      muted: date.getMonth() !== month,
      value: date.getDate(),
    };
  });
}

function isBetween(date, start, end) {
  const time = date.getTime();
  return time >= Math.min(start.getTime(), end.getTime()) && time <= Math.max(start.getTime(), end.getTime());
}

function CalendarMonth({ monthDate, range, onDateClick, onMonthChange }) {
  return (
    <section className="calendar-month">
      <header className="calendar-month-header">
        <div className="calendar-nav">
          <button type="button" onClick={() => onMonthChange(-12)} aria-label="Предыдущий год">
            <ChevronsLeft size={18} />
          </button>
          <button type="button" onClick={() => onMonthChange(-1)} aria-label="Предыдущий месяц">
            <ChevronLeft size={18} />
          </button>
        </div>
        <strong>{monthNames[monthDate.getMonth()]}&nbsp;&nbsp;{monthDate.getFullYear()}</strong>
        <div className="calendar-nav">
          <button type="button" onClick={() => onMonthChange(1)} aria-label="Следующий месяц">
            <ChevronRight size={18} />
          </button>
          <button type="button" onClick={() => onMonthChange(12)} aria-label="Следующий год">
            <ChevronsRight size={18} />
          </button>
        </div>
      </header>
      <div className="calendar-days">
        {days.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="calendar-grid">
        {makeMonthDays(monthDate).map(({ date, muted, value }) => {
          const selected = toKey(date) === toKey(range.start) || (range.end && toKey(date) === toKey(range.end));
          const inRange = range.end && isBetween(date, range.start, range.end);
          const className = [
            'calendar-date',
            muted ? 'muted' : '',
            inRange ? 'range' : '',
            selected ? 'selected' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button
              className={className}
              key={toKey(date)}
              onClick={() => onDateClick(date)}
              type="button"
            >
              {value}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function CalendarRangePicker({ onApply, onClose, value = '01.09.20-01.17.20' }) {
  const initialRange = React.useMemo(() => parseRange(value), [value]);
  const [visibleMonth, setVisibleMonth] = React.useState(
    new Date(initialRange.start.getFullYear(), initialRange.start.getMonth(), 1),
  );
  const [range, setRange] = React.useState(initialRange);

  function handleDateClick(date) {
    setRange((current) => {
      if (current.end || date < current.start) {
        return { start: date, end: null };
      }
      return { start: current.start, end: date };
    });
  }

  function handleApply() {
    onApply(`${formatDate(range.start)}-${formatDate(range.end ?? range.start)}`);
  }

  function handleMonthChange(offset) {
    setVisibleMonth((current) => addMonths(current, offset));
  }

  return (
    <div className="calendar-backdrop">
      <div className="calendar-popover">
        <div className="calendar-months">
          <CalendarMonth
            monthDate={visibleMonth}
            onDateClick={handleDateClick}
            onMonthChange={handleMonthChange}
            range={range}
          />
          <CalendarMonth
            monthDate={addMonths(visibleMonth, 1)}
            onDateClick={handleDateClick}
            onMonthChange={handleMonthChange}
            range={range}
          />
        </div>
        <footer className="calendar-footer">
          <button type="button" onClick={handleApply}>
            Ok
          </button>
          <button className="calendar-cancel" type="button" onClick={onClose}>
            Cancel
          </button>
        </footer>
      </div>
    </div>
  );
}

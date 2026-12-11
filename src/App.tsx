import { FC, useMemo, useState } from 'react';
import './App.css';
import { DateTime } from "luxon";
import { WeekContainer } from './components/WeekContainer';
import { getLifeWeeks } from './lifeWeeks';

const DEFAULT_YEARS = 90;
/** The page opens on a sample person this old, so there is something to see before any input. */
export const SAMPLE_AGE = 38;

const fmt = (n: number) => n.toLocaleString();

export const App: FC = () => {
  const today = useMemo(() => DateTime.local().startOf("day"), []);
  const [birth, setBirth] = useState<DateTime>(() => today.minus({ years: SAMPLE_AGE }));
  const [isSample, setIsSample] = useState(true);
  const [showExact, setShowExact] = useState(false);
  const [years, setYears] = useState<number>(DEFAULT_YEARS);

  const weeks = useMemo(() => getLifeWeeks(birth, years, today), [birth, years, today]);
  const age = Math.max(0, Math.floor(today.diff(birth, "years").years));
  const weekNumber = weeks.current === null ? weeks.lived : weeks.current + 1;
  const percent = weeks.total ? Math.round((weeks.lived / weeks.total) * 100) : 0;

  const updateBirth = (next: DateTime) => {
    if (!next.isValid) return;
    setBirth(next > today ? today : next);
    setIsSample(false);
  };

  return (
    <div className="App">
      <h1>Life in Weeks</h1>

      <p className="Summary">
        {isSample ? `Meet someone who is ${SAMPLE_AGE}. ` : `You are ${age}. `}
        {weeks.current === null && weeks.lived === weeks.total
          ? `That's past all ${fmt(weeks.total)} weeks of a ${years}-year life.`
          : <>This is week <strong>{fmt(weekNumber)}</strong> of {fmt(weeks.total)}, about {percent}% of a {years}-year life.</>}
      </p>

      <div className="Controls">
        <label className="SliderLabel" htmlFor="birth-year">
          Born in <strong>{birth.year}</strong>
        </label>
        <input id="birth-year" className="Slider" type="range"
          min={today.year - years} max={today.year} value={birth.year}
          onChange={e => updateBirth(birth.set({ year: Number(e.target.value) }))} />

        <div className="SecondaryControls">
          {showExact
            ? <input aria-label="Exact birthday" type="date" max={today.toISODate() ?? undefined}
                value={birth.toISODate() ?? ""}
                onChange={e => updateBirth(DateTime.fromISO(e.target.value))} />
            : <button className="LinkButton" onClick={() => setShowExact(true)}>Use my exact birthday</button>}
          <label htmlFor="life-span">
            Life span <input id="life-span" type="number" min={1} max={120} value={years}
              onChange={e => setYears(Math.min(120, Math.max(1, Number(e.target.value) || 1)))} /> years
          </label>
        </div>
      </div>

      <WeekContainer weeks={weeks} years={Math.floor(years)} />

      <p className="InfoText">Each box is one week. Filled boxes are weeks already lived, and the red one is this week.
        Inspired by <a href="https://waitbutwhy.com/2014/05/life-weeks.html">Wait But Why</a>.</p>
    </div>
  );
}

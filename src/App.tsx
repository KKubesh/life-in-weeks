import { FC, useMemo, useState } from 'react';
import './App.css';
import { DateTime } from "luxon";
import { WeekContainer } from './components/WeekContainer';
import { getLifeWeeks } from './lifeWeeks';

const DEFAULT_YEARS = 90;

export const App: FC = () => {
  const [startDate, setStartDate] = useState<string>('');
  const [years, setYears] = useState<number>(DEFAULT_YEARS);

  const weeks = useMemo(() => {
    const birth = DateTime.fromISO(startDate);
    if (!startDate || !birth.isValid || years < 1) return null;
    return getLifeWeeks(birth, years);
  }, [startDate, years]);

  return (
    <div className="App">
      <div className="FormContainer">
        <div className="Label">
          <label htmlFor="birth-date">Start Date (Birth Date)</label>
          <input id="birth-date" className="Input" type="date" value={startDate}
            onChange={e => setStartDate(e.target.value)} />
        </div>
        <div className="Label">
          <label htmlFor="life-span">Years (Life Span)</label>
          <input id="life-span" type="number" min={1} max={150} value={years}
            onChange={e => setYears(Number(e.target.value))} />
        </div>
      </div>
      <h1>
        Life in Weeks
      </h1>
      {weeks ?
        <WeekContainer weeks={weeks} years={Math.floor(years)} />
        : <p className="InfoText">I believe how we approach our everyday is based on the perspective
        in which you view your life. This chart always interest me because it often felt like a
        different approach. I recall seeing this chart a while back and I recently pulled it back up.
        Printed my paper out and started coloring in the squares. I made it about 5 years in and
        decided I would build this tool myself. Read the original article and get the original chart
        by <a href="https://waitbutwhy.com/2014/05/life-weeks.html">Wait But Why</a></p>
      }
    </div>
  );
}

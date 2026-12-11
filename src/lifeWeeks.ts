import { DateTime } from "luxon";

export const WEEKS_PER_ROW = 52;

export type LifeWeeks = {
  /** Total boxes in the grid: one row of 52 per year of life span. */
  total: number;
  /** Boxes fully lived before the current week. */
  lived: number;
  /** Index of the box for the week you are in now, or null if outside the span. */
  current: number | null;
};

/**
 * Lays a life out as rows of 52 weeks, one row per year of age, like the
 * Wait But Why chart. Each row starts on a birthday, so a box is
 * "week N of age Y" rather than an exact 7-day slice of the calendar.
 */
export const getLifeWeeks = (
  birth: DateTime,
  lifeSpanYears: number,
  today: DateTime = DateTime.local()
): LifeWeeks => {
  const years = Math.max(0, Math.floor(lifeSpanYears));
  const total = years * WEEKS_PER_ROW;
  const start = birth.startOf("day");
  const now = today.startOf("day");

  if (!start.isValid || now < start) {
    return { total, lived: 0, current: null };
  }

  const age = Math.floor(now.diff(start, "years").years);
  const lastBirthday = start.plus({ years: age });
  const weekOfYear = Math.min(
    WEEKS_PER_ROW - 1,
    Math.floor(now.diff(lastBirthday, "days").days / 7)
  );
  const index = age * WEEKS_PER_ROW + weekOfYear;

  if (index >= total) {
    return { total, lived: total, current: null };
  }
  return { total, lived: index, current: index };
};

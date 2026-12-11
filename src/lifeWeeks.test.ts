import { DateTime } from "luxon";
import { getLifeWeeks } from "./lifeWeeks";

const d = (iso: string) => DateTime.fromISO(iso);

test("grid has 52 boxes per year", () => {
  expect(getLifeWeeks(d("2000-01-01"), 90, d("2000-01-01")).total).toBe(4680);
});

test("on your birthday you are in the first week of a new row", () => {
  const w = getLifeWeeks(d("1990-06-15"), 90, d("2020-06-15"));
  expect(w.lived).toBe(30 * 52);
  expect(w.current).toBe(30 * 52);
});

test("counts full weeks since the last birthday", () => {
  const w = getLifeWeeks(d("1990-06-15"), 90, d("2020-06-29"));
  expect(w.current).toBe(30 * 52 + 2);
});

test("the extra day or two at the end of a year stays in week 52", () => {
  const w = getLifeWeeks(d("1990-06-15"), 90, d("2021-06-14"));
  expect(w.current).toBe(30 * 52 + 51);
});

test("leap-day birthdays roll over on Feb 28 in other years", () => {
  expect(getLifeWeeks(d("2000-02-29"), 90, d("2001-02-27")).current).toBe(51);
  expect(getLifeWeeks(d("2000-02-29"), 90, d("2001-02-28")).current).toBe(52);
});

test("a future birth date lives nothing", () => {
  const w = getLifeWeeks(d("2030-01-01"), 90, d("2020-01-01"));
  expect(w).toEqual({ total: 4680, lived: 0, current: null });
});

test("outliving the span fills the grid", () => {
  const w = getLifeWeeks(d("1900-01-01"), 90, d("2020-01-01"));
  expect(w).toEqual({ total: 4680, lived: 4680, current: null });
});

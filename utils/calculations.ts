export function calculateFluids(
  weight: string,
  day: number,
  extra: boolean,
  dripType: string,
  feedPercent: number
) {
  const w = parseFloat(weight);

  if (isNaN(w) || w < 0.5 || w > 5) {
    return null;
  }

  let perKg;

  if (w < 1.5) {
    if (day === 1) perKg = 80;
    else if (day === 2) perKg = 100;
    else if (day === 3) perKg = 110;
    else if (day === 4) perKg = 120;
    else perKg = Math.min(120 + (day - 4) * 10, 180);
  } else {
    if (day === 1) perKg = 60;
    else if (day === 2) perKg = 80;
    else if (day === 3) perKg = 100;
    else if (day === 4) perKg = 110;
    else if (day === 5) perKg = 120;
    else perKg = Math.min(120 + (day - 5) * 10, 180);
  }

  const baseTotal = w * perKg;

// Apply heat-loss correction to TOTAL daily requirement
const totalDaily = extra ? baseTotal * 1.1 : baseTotal;

// Maximum possible enteral feed
const maxFeedDaily = totalDaily;
const maxFeed2Hourly = maxFeedDaily / 12;

// Selected enteral feed
const selectedFeedDaily = 
    (maxFeedDaily * feedPercent) / 100;

const selectedFeed2Hourly =
    selectedFeedDaily / 12;

// Remaining IV requirement
const remainingIVDaily =
    totalDaily - selectedFeedDaily;

const ivHourly =
    remainingIVDaily / 24;

const dripFactor =
    dripType === "macro" ? 20 : 60;

const dropsPerMinute = Math.ceil(
    (ivHourly * dripFactor) / 60
);

  return {
    perKg,

    totalDaily,

    maxFeedDaily,
    maxFeed2Hourly,

    selectedFeedDaily,
    selectedFeed2Hourly,

    remainingIVDaily,

    ivHourly,

    dropsPerMinute,
  };
}
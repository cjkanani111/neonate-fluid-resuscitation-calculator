export function calculateFluids(
  weight: string,
  day: number,
  extra: boolean,
  dripType: string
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

  let ivHourly = baseTotal / 24;

  if (extra) {
    ivHourly *= 1.1;
  }

  const feed2Hourly = baseTotal / 12;

  const dripFactor = dripType === "macro" ? 20 : 60;

  const dropsPerMinute = Math.ceil(
    (ivHourly * dripFactor) / 60
  );

  return {
    perKg,
    total: baseTotal,
    ivHourly,
    feed2Hourly,
    dropsPerMinute,
  };
}
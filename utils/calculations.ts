import AsyncStorage from '@react-native-async-storage/async-storage';
import * as StoreReview from 'expo-store-review';

const CALC_COUNT_KEY = '@calculation_count';

export async function triggerAppReviewIfNeeded() {
  if (await StoreReview.hasActionAsync()) {
    try {
      await StoreReview.requestReview();
    } catch (error) {
      console.log("Review flow failed: ", error);
    }
  }
}

export async function incrementAndCheckReview() {
  try {
    const currentStr = await AsyncStorage.getItem(CALC_COUNT_KEY);
    const currentCount = currentStr ? parseInt(currentStr, 10) : 0;
    const newCount = currentCount + 1;

    await AsyncStorage.setItem(CALC_COUNT_KEY, newCount.toString());

    // Trigger review every 100 calculations
    if (newCount > 0 && newCount % 100 === 0) {
      await triggerAppReviewIfNeeded();
    }
  } catch (error) {
    console.log("Failed to update calculation count: ", error);
  }
}

export function calculateFluids(
  weight: string,
  day: string | number,
  extra: boolean,
  dripType: string,
  feedPercent: number
) {
  const w = parseFloat(weight);
  const d = typeof day === "string" ? parseInt(day, 10) : day;

  if (isNaN(w) || w < 0.5 || w > 5 || isNaN(d) || d < 1) {
    return null;
  }

  // Call the tracker every time a valid calculation finishes
  incrementAndCheckReview();

  let perKg;
  if (w < 1.5) {
    if (d === 1) perKg = 80;
    else if (d === 2) perKg = 100;
    else if (d === 3) perKg = 110;
    else if (d === 4) perKg = 120;
    else perKg = Math.min(120 + (d - 4) * 10, 180);
  } else {
    if (d === 1) perKg = 60;
    else if (d === 2) perKg = 80;
    else if (d === 3) perKg = 100;
    else if (d === 4) perKg = 110;
    else if (d === 5) perKg = 120;
    else perKg = Math.min(120 + (d - 5) * 10, 180);
  }

  const baseTotal = w * perKg;
  const totalDaily = extra ? baseTotal * 1.1 : baseTotal;
  
  const validPercent = feedPercent >= 0 ? feedPercent : 0;
  const selectedFeedDaily = (totalDaily * validPercent) / 100;
  const selectedFeed2Hourly = selectedFeedDaily / 12;

  const remainingIVDaily = totalDaily - selectedFeedDaily;
  const ivHourly = Math.max(0, remainingIVDaily / 24);

  const dripFactor = dripType === "macro" ? 20 : 60;
  const dropsPerMinute = Math.ceil((ivHourly * dripFactor) / 60);

  return {
    perKg,
    totalDaily,
    selectedFeedDaily,
    selectedFeed2Hourly,
    remainingIVDaily,
    ivHourly,
    dropsPerMinute,
  };
}
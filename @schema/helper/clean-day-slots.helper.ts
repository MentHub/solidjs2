import { TDayAvailabilityHelper } from './availability.helper';

export const cleanDaySlotsHelper = (
  rawSlots: TDayAvailabilityHelper
): TDayAvailabilityHelper => {
  const validatedDaySchedule: TDayAvailabilityHelper = [];
  if (rawSlots) {
    // filter invalid selection
    const slots: TDayAvailabilityHelper = rawSlots
      .filter((slot) => slot.end >= slot.start)
      .sort((a, b) => a.start - b.start || b.end - a.end);
    // merge overlapping slots
    if (slots.length) {
      validatedDaySchedule.push(slots[0]);
      for (let i = 1; i < slots.length; i++) {
        const lastMerged =
          validatedDaySchedule[validatedDaySchedule.length - 1];
        const current = slots[i];

        if (current.start <= lastMerged.end + 30) {
          // Overlapping, merge them
          lastMerged.end = Math.max(lastMerged.end, current.end);
        } else {
          // No overlap, add as new entry
          validatedDaySchedule.push(current);
        }
      }
    }
  }
  return validatedDaySchedule;
};

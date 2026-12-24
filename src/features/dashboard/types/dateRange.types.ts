
export type DateRangePreset =
  | "today"
  | "yesterday"
  | "last_7_days"
  | "last_30_days"
  | "last_90_days"
  | "this_month"
  | "last_month"
  | "custom";

export interface DateRange {
  startDate: Date;
  endDate: Date;
  preset: DateRangePreset;
}

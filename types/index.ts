export interface HistoryItem {
  id: string;
  date: string;
  duration: string;
  distance: string;
  calories: number;
}

export interface ActiveSession {
  isTracking: boolean;
  startTime: number | null;
}

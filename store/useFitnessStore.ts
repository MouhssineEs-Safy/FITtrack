import { create } from "zustand";

// 1. تعريف شكل الـ Card التاريخية (نفس الـ Interface اللي خدمنا بيه فـ HistoryCard)
interface HistoryItem {
  id: string;
  date: string;
  duration: string;
  distance: string;
  calories: number;
}

// 2. تعريف شكل الحصة النشطة الحالية (Active Session)
interface ActiveSession {
  isTracking: boolean;
  startTime: number | null;
}

// 3. الـ Interface العام للعقل المركزي (شنو غا يحفظ وشنو هما الدوال اللي غا تبدل البيانات)
interface FitnessState {
  steps: number; // الخطوات اليومية
  history: HistoryItem[]; // قائمة الحصص القديمة
  activeSession: ActiveSession; // الحصة الشغالة دابا

  // الدوال (Actions) للتحكم فـ البيانات
  setSteps: (steps: number) => void;
  startSession: () => void;
  stopSession: () => void;
  addHistoryItem: (item: HistoryItem) => void;
}

// 4. بناء الـ Store الحقيقي وتصديره ليتصل بكافة واجهات التطبيق
export const useFitnessStore = create<FitnessState>((set) => ({
  // البيانات الإبتدائية (Initial State) f البداية كولشي خاوي أو 0
  steps: 0,
  history: [
    // غانحطو هنا حبة واجدة (Mock Data) كبداية غير باش تشفوها فـ الـ Profile من بعد
    {
      id: "1",
      date: "Yesterday, 18:30",
      duration: "45:12",
      distance: "4.2",
      calories: 310,
    },
  ],
  activeSession: {
    isTracking: false,
    startTime: null,
  },

  // أفعال التحديث (Actions)
  setSteps: (newSteps) => set({ steps: newSteps }),

  // بدء حصة تتبع جديدة (GPS + Timer)
  startSession: () =>
    set({
      activeSession: { isTracking: true, startTime: Date.now() },
    }),

  // إيقاف الحصة الحالية
  stopSession: () =>
    set({
      activeSession: { isTracking: false, startTime: null },
    }),

  // إضافة حصة رياضية جديدة لقائمة التاريخ
  addHistoryItem: (newItem) =>
    set((state) => ({
      history: [newItem, ...state.history], // كتحط الحصة الجديدة هي الأولى فـ القائمة (أحدث الحصص أولاً)
    })),
}));

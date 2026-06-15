import { useFitnessStore } from "../../store/useFitnessStore";

// Reset the store to its initial state before each test
beforeEach(() => {
  useFitnessStore.setState({
    steps: 0,
    history: [
      {
        id: "1",
        date: "Yesterday, 18:30",
        duration: "45:12",
        distance: "4.2",
        calories: 310,
      },
    ],
    activeSession: { isTracking: false, startTime: null },
  });
});

describe("useFitnessStore", () => {
  describe("initial state", () => {
    it("starts with 0 steps", () => {
      expect(useFitnessStore.getState().steps).toBe(0);
    });

    it("starts with one mock history item", () => {
      const { history } = useFitnessStore.getState();
      expect(history).toHaveLength(1);
      expect(history[0].id).toBe("1");
      expect(history[0].calories).toBe(310);
    });

    it("starts with an inactive session", () => {
      const { activeSession } = useFitnessStore.getState();
      expect(activeSession.isTracking).toBe(false);
      expect(activeSession.startTime).toBeNull();
    });
  });

  describe("setSteps", () => {
    it("updates the step count", () => {
      useFitnessStore.getState().setSteps(5000);
      expect(useFitnessStore.getState().steps).toBe(5000);
    });

    it("can set steps to 0", () => {
      useFitnessStore.getState().setSteps(100);
      useFitnessStore.getState().setSteps(0);
      expect(useFitnessStore.getState().steps).toBe(0);
    });
  });

  describe("startSession", () => {
    it("sets isTracking to true and records a startTime", () => {
      const before = Date.now();
      useFitnessStore.getState().startSession();
      const after = Date.now();

      const { activeSession } = useFitnessStore.getState();
      expect(activeSession.isTracking).toBe(true);
      expect(activeSession.startTime).toBeGreaterThanOrEqual(before);
      expect(activeSession.startTime).toBeLessThanOrEqual(after);
    });
  });

  describe("stopSession", () => {
    it("sets isTracking to false and clears startTime", () => {
      useFitnessStore.getState().startSession();
      useFitnessStore.getState().stopSession();

      const { activeSession } = useFitnessStore.getState();
      expect(activeSession.isTracking).toBe(false);
      expect(activeSession.startTime).toBeNull();
    });
  });

  describe("addHistoryItem", () => {
    it("prepends a new item to the history", () => {
      const newItem = {
        id: "2",
        date: "Today, 10:00",
        duration: "30:00",
        distance: "3.5",
        calories: 250,
      };

      useFitnessStore.getState().addHistoryItem(newItem);
      const { history } = useFitnessStore.getState();

      expect(history).toHaveLength(2);
      expect(history[0].id).toBe("2");
      expect(history[1].id).toBe("1");
    });

    it("preserves all fields of the added item", () => {
      const newItem = {
        id: "99",
        date: "Jun 15, 12:00",
        duration: "1:05:30",
        distance: "10.5",
        calories: 720,
      };

      useFitnessStore.getState().addHistoryItem(newItem);
      const added = useFitnessStore.getState().history[0];

      expect(added).toEqual(newItem);
    });

    it("supports adding multiple items", () => {
      for (let i = 2; i <= 5; i++) {
        useFitnessStore.getState().addHistoryItem({
          id: String(i),
          date: `Day ${i}`,
          duration: "20:00",
          distance: "2.0",
          calories: 100 * i,
        });
      }
      expect(useFitnessStore.getState().history).toHaveLength(5);
      // Most recently added should be first
      expect(useFitnessStore.getState().history[0].id).toBe("5");
    });
  });
});

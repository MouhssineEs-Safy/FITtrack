import React from "react";
import { render, screen } from "@testing-library/react-native";
import HistoryCard from "../../components/HistoryCard";

// Mock lucide-react-native icons
jest.mock("lucide-react-native", () => ({
  Clock: () => "Clock",
  MapPin: () => "MapPin",
  Flame: () => "Flame",
}));

// Mock react-native-reanimated
jest.mock("react-native-reanimated", () => {
  const { View } = require("react-native");
  return {
    __esModule: true,
    default: {
      View: View,
      Text: require("react-native").Text,
      createAnimatedComponent: (component: unknown) => component,
    },
    FadeInUp: { delay: () => undefined },
  };
});

const sampleItem = {
  id: "42",
  date: "Jun 15, 09:00",
  duration: "32:15",
  distance: "5.8",
  calories: 420,
};

describe("HistoryCard", () => {
  it("renders the date text", () => {
    render(<HistoryCard item={sampleItem} />);
    expect(screen.getByText("Jun 15, 09:00")).toBeTruthy();
  });

  it("renders the duration", () => {
    render(<HistoryCard item={sampleItem} />);
    expect(screen.getByText("32:15")).toBeTruthy();
  });

  it("renders the distance with km suffix", () => {
    render(<HistoryCard item={sampleItem} />);
    expect(screen.getByText("5.8 km")).toBeTruthy();
  });

  it("renders the calories with kcal suffix", () => {
    render(<HistoryCard item={sampleItem} />);
    expect(screen.getByText("420 kcal")).toBeTruthy();
  });

  it("renders stat labels", () => {
    render(<HistoryCard item={sampleItem} />);
    expect(screen.getByText("Time")).toBeTruthy();
    expect(screen.getByText("Distance")).toBeTruthy();
    expect(screen.getByText("Calories")).toBeTruthy();
  });

  it("renders correctly with different data", () => {
    const item = {
      id: "7",
      date: "May 1, 2025",
      duration: "1:15:00",
      distance: "12.3",
      calories: 890,
    };
    render(<HistoryCard item={item} />);
    expect(screen.getByText("May 1, 2025")).toBeTruthy();
    expect(screen.getByText("1:15:00")).toBeTruthy();
    expect(screen.getByText("12.3 km")).toBeTruthy();
    expect(screen.getByText("890 kcal")).toBeTruthy();
  });
});

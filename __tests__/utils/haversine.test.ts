import { calculateDistance } from "../../utils/haversine";

describe("calculateDistance (Haversine formula)", () => {
  it("returns 0 for identical coordinates", () => {
    expect(calculateDistance(33.5, -7.6, 33.5, -7.6)).toBe(0);
  });

  it("computes a known short distance accurately", () => {
    // ~111.19 km per degree of latitude at the equator
    const dist = calculateDistance(0, 0, 1, 0);
    expect(dist).toBeCloseTo(111.19, 0);
  });

  it("computes distance between two real cities (Casablanca -> Rabat ~86 km)", () => {
    const dist = calculateDistance(33.5731, -7.5898, 34.0209, -6.8417);
    expect(dist).toBeGreaterThan(80);
    expect(dist).toBeLessThan(95);
  });

  it("is symmetric (A->B equals B->A)", () => {
    const ab = calculateDistance(40.7128, -74.006, 51.5074, -0.1278);
    const ba = calculateDistance(51.5074, -0.1278, 40.7128, -74.006);
    expect(ab).toBeCloseTo(ba, 6);
  });

  it("handles antipodal points (max distance ~20015 km)", () => {
    const dist = calculateDistance(0, 0, 0, 180);
    expect(dist).toBeCloseTo(20015, -2);
  });

  it("handles negative latitudes (southern hemisphere)", () => {
    // Sydney (-33.87, 151.21) -> Melbourne (-37.81, 144.96) ~714 km
    const dist = calculateDistance(-33.87, 151.21, -37.81, 144.96);
    expect(dist).toBeGreaterThan(700);
    expect(dist).toBeLessThan(730);
  });

  it("returns a very small value for nearby GPS points", () => {
    // Two points ~2 meters apart
    const dist = calculateDistance(33.5731, -7.5898, 33.57312, -7.5898);
    expect(dist).toBeLessThan(0.01); // less than 10 meters
    expect(dist).toBeGreaterThan(0);
  });
});

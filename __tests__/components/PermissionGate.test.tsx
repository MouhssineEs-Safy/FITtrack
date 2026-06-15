import React from "react";
import { Text } from "react-native";
import { render, screen, fireEvent } from "@testing-library/react-native";
import PermissionGate from "../../components/PermissionGate";

// Mock lucide-react-native to avoid SVG rendering issues in tests
jest.mock("lucide-react-native", () => ({
  ShieldAlert: () => "ShieldAlert",
}));

// Mock Linking.openSettings via the react-native module
import { Linking } from "react-native";
jest.spyOn(Linking, "openSettings").mockImplementation(jest.fn(() => Promise.resolve()));

describe("PermissionGate", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders children when permission is granted", () => {
    render(
      <PermissionGate isGranted={true} title="Motion">
        <Text>Protected Content</Text>
      </PermissionGate>,
    );
    expect(screen.getByText("Protected Content")).toBeTruthy();
  });

  it("does not render the permission warning when granted", () => {
    render(
      <PermissionGate isGranted={true} title="Motion">
        <Text>Protected Content</Text>
      </PermissionGate>,
    );
    expect(screen.queryByText("Permission Required")).toBeNull();
  });

  it("shows the permission warning when permission is denied (false)", () => {
    render(
      <PermissionGate isGranted={false} title="Location">
        <Text>Hidden Content</Text>
      </PermissionGate>,
    );
    expect(screen.getByText("Permission Required")).toBeTruthy();
    expect(screen.queryByText("Hidden Content")).toBeNull();
  });

  it("shows the permission warning when permission is null (pending)", () => {
    render(
      <PermissionGate isGranted={null} title="Motion">
        <Text>Hidden Content</Text>
      </PermissionGate>,
    );
    expect(screen.getByText("Permission Required")).toBeTruthy();
    expect(screen.queryByText("Hidden Content")).toBeNull();
  });

  it("displays the permission title in the subtitle text", () => {
    render(
      <PermissionGate isGranted={false} title="Location">
        <Text>Child</Text>
      </PermissionGate>,
    );
    expect(
      screen.getByText(/Location permission/i),
    ).toBeTruthy();
  });

  it("calls Linking.openSettings when the settings button is pressed", () => {
    render(
      <PermissionGate isGranted={false} title="Location">
        <Text>Child</Text>
      </PermissionGate>,
    );
    fireEvent.press(screen.getByText("Open Device Settings"));
    expect(Linking.openSettings).toHaveBeenCalledTimes(1);
  });
});

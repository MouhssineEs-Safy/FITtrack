import { StyleSheet, ViewStyle } from "react-native";
import { Colors } from "./theme";

export const containerLight: ViewStyle = {
  flex: 1,
  backgroundColor: Colors.bg.light,
};

export const containerDark: ViewStyle = {
  flex: 1,
  backgroundColor: Colors.bg.dark,
};

export const centeredContainer: ViewStyle = {
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
};

export const cardShadow: ViewStyle = {
  shadowColor: Colors.shadow,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.02,
  shadowRadius: 5,
  elevation: 1,
};

export const elevatedShadow: ViewStyle = {
  shadowColor: Colors.shadow,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 3,
};

export const SharedStyles = StyleSheet.create({
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  rowCenter: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconCircle: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 25,
  },
});

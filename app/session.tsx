import { StyleSheet, Text, View } from "react-native";

export default function SessionScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>LIVE TRACKING</Text>
      <Text style={styles.subtitle}>Active Workout Workout Session</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212", // توحيد الخلفية المظلمة ف التطبيق كلو
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#fff",
  },
  subtitle: {
    fontSize: 16,
    color: "#a0a0a0",
    marginTop: 8,
  },
});

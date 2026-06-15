import { StyleSheet, Text, View } from "react-native";
import { Colors } from "@/constants/theme";
import { centeredContainer, containerDark } from "@/constants/styles";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>WORKOUT HISTORY</Text>
      <Text style={styles.subtitle}>Your Lifetime Achievements</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...containerDark,
    ...centeredContainer,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: Colors.text.light,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.text.dim,
    marginTop: 8,
  },
});

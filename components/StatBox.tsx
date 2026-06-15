import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { Colors } from "@/constants/theme";

interface Props {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  value: string;
  unit: string;
}

export default function StatBox({ icon, label, value, unit }: Props) {
  return (
    <View style={styles.box}>
      <Ionicons
        name={icon}
        size={20}
        color={Colors.brand}
        style={styles.icon}
      />
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.unit}>{unit}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: "47%",
    backgroundColor: Colors.bg.surface,
    borderRadius: 24,
    padding: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border.subtle,
  },
  icon: { marginBottom: 5 },
  label: { fontSize: 12, color: Colors.text.muted, marginBottom: 4 },
  value: { fontSize: 24, fontWeight: "bold", color: Colors.text.primary },
  unit: { fontSize: 11, color: Colors.text.secondary, marginTop: 2 },
});

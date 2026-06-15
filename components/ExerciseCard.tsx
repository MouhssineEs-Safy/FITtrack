import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "@/constants/theme";

interface Props {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  iconColor: string;
  backgroundColor: string;
  label: string;
  value: string;
  onPress?: () => void;
}

export default function ExerciseCard({
  icon,
  iconColor,
  backgroundColor,
  label,
  value,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor }]}
      onPress={onPress}
    >
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={20} color={iconColor} />
      </View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      <View style={styles.arrow}>
        <Ionicons name="chevron-forward" size={14} color={Colors.text.primary} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 125,
    padding: 15,
    borderRadius: 24,
    marginRight: 15,
    position: "relative",
  },
  iconCircle: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: Colors.bg.light,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  label: { fontSize: 12, color: Colors.text.secondary },
  value: {
    fontSize: 14,
    fontWeight: "bold",
    color: Colors.text.primary,
    marginTop: 2,
    marginBottom: 15,
  },
  arrow: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.bg.light,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 12,
    right: 12,
  },
});

import { Ionicons } from "@expo/vector-icons";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "@/constants/theme";
import { cardShadow, containerLight } from "@/constants/styles";

const HISTORY_DATA = [
  {
    id: "1",
    type: "Running",
    date: "May 24, 2025",
    duration: "45:30",
    distance: "8.24",
    icon: "walk" as const,
    color: Colors.accent.green,
  },
  {
    id: "2",
    type: "Cycling",
    date: "May 22, 2025",
    duration: "1:15:20",
    distance: "32.65",
    icon: "bicycle" as const,
    color: Colors.accent.blue,
  },
  {
    id: "3",
    type: "Running",
    date: "May 20, 2025",
    duration: "38:10",
    distance: "6.12",
    icon: "walk" as const,
    color: Colors.accent.green,
  },
  {
    id: "4",
    type: "Cycling",
    date: "May 18, 2025",
    duration: "2:05:45",
    distance: "55.80",
    icon: "bicycle" as const,
    color: Colors.accent.blue,
  },
  {
    id: "5",
    type: "Running",
    date: "May 16, 2025",
    duration: "30:25",
    distance: "5.02",
    icon: "walk" as const,
    color: Colors.accent.green,
  },
];

export default function HistoryPage() {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.pageTitle}>Activity History</Text>

        {/* كرت المسافة الإجمالية */}
        <View style={styles.totalDistanceCard}>
          <View>
            <Text style={styles.totalLabel}>Total Distance</Text>
            <View style={styles.totalValueRow}>
              <Text style={styles.totalValueText}>124</Text>
              <Text style={styles.totalUnitText}>km</Text>
            </View>
          </View>
          {/* محاكاة الأيقونة الخلفية د الـ Map */}
          <Ionicons
            name="map-outline"
            size={80}
            color="rgba(255,255,255,0.25)"
            style={styles.bgCardIcon}
          />
        </View>

        {/* قائمة السجلات */}
        <View style={styles.listContainer}>
          {HISTORY_DATA.map((item) => (
            <TouchableOpacity key={item.id} style={styles.historyCard}>
              <View style={styles.cardLeft}>
                <View style={styles.iconContainer}>
                  <Ionicons name={item.icon} size={22} color={Colors.brand} />
                </View>
                <View style={styles.itemMeta}>
                  <Text style={styles.itemDate}>{item.date}</Text>
                  <Text style={styles.itemType}>{item.type}</Text>
                  <View style={styles.durationRow}>
                    <Ionicons name="time-outline" size={12} color={Colors.text.hint} />
                    <Text style={styles.durationText}>{item.duration}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.cardRight}>
                <Text style={styles.itemDistance}>
                  {item.distance} <Text style={styles.unitSmall}>km</Text>
                </Text>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color="#BBB"
                  style={{ marginLeft: 8 }}
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: containerLight,
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  pageTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.text.primary,
    marginTop: 15,
    marginBottom: 20,
  },

  totalDistanceCard: {
    backgroundColor: Colors.brand,
    borderRadius: 28,
    padding: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    marginBottom: 25,
  },

  totalLabel: { fontSize: 14, color: Colors.text.body, fontWeight: "500" },
  totalValueRow: { flexDirection: "row", alignItems: "baseline", marginTop: 5 },
  totalValueText: { fontSize: 48, fontWeight: "bold", color: Colors.text.primary },
  totalUnitText: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.text.primary,
    marginLeft: 6,
  },
  bgCardIcon: { position: "absolute", right: 20, bottom: -10 },

  listContainer: { gap: 15 },
  historyCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.bg.light,
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.border.light,
    ...cardShadow,
  },
  cardLeft: { flexDirection: "row", alignItems: "center" },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.bg.surface,
    borderWidth: 1,
    borderColor: Colors.border.greenTint,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  itemMeta: { justifyContent: "center" },
  itemDate: { fontSize: 11, color: Colors.text.hint, fontWeight: "500" },
  itemType: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.text.dark,
    marginVertical: 2,
  },
  durationRow: { flexDirection: "row", alignItems: "center", marginTop: 1 },
  durationText: { fontSize: 12, color: Colors.text.label, marginLeft: 4 },

  cardRight: { flexDirection: "row", alignItems: "center" },
  itemDistance: { fontSize: 20, fontWeight: "bold", color: Colors.text.primary },
  unitSmall: { fontSize: 12, fontWeight: "normal", color: Colors.text.caption },
});

import { Ionicons } from "@expo/vector-icons";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HistoryPage() {
  const historyData = [
    {
      id: "1",
      type: "Running",
      date: "May 24, 2025",
      duration: "45:30",
      distance: "8.24",
      icon: "walk",
      color: "#4A5",
    },
    {
      id: "2",
      type: "Cycling",
      date: "May 22, 2025",
      duration: "1:15:20",
      distance: "32.65",
      icon: "bicycle",
      color: "#29F",
    },
    {
      id: "3",
      type: "Running",
      date: "May 20, 2025",
      duration: "38:10",
      distance: "6.12",
      icon: "walk",
      color: "#4A5",
    },
    {
      id: "4",
      type: "Cycling",
      date: "May 18, 2025",
      duration: "2:05:45",
      distance: "55.80",
      icon: "bicycle",
      color: "#29F",
    },
    {
      id: "5",
      type: "Running",
      date: "May 16, 2025",
      duration: "30:25",
      distance: "5.02",
      icon: "walk",
      color: "#4A5",
    },
  ];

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
          {historyData.map((item) => (
            <TouchableOpacity key={item.id} style={styles.historyCard}>
              <View style={styles.cardLeft}>
                <View style={styles.iconContainer}>
                  <Ionicons name={item.icon} size={22} color="#A2E025" />
                </View>
                <View style={styles.itemMeta}>
                  <Text style={styles.itemDate}>{item.date}</Text>
                  <Text style={styles.itemType}>{item.type}</Text>
                  <View style={styles.durationRow}>
                    <Ionicons name="time-outline" size={12} color="#999" />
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
  container: { flex: 1, backgroundColor: "#fff" },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  pageTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
    marginTop: 15,
    marginBottom: 20,
  },

  //   totalDistanceCard: {
  //     backgroundColor: "#A2E025",
  //     borderRadius: 28,
  //     padding: 25,
  //     flexDirection: "row",
  //     justifyContent: "space-between",
  //     alignItems: "center",
  //     relative: "position",
  //     overflow: "hidden",
  //     marginBottom: 25,
  //   },

  totalDistanceCard: {
    backgroundColor: "#A2E025",
    borderRadius: 28,
    padding: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    marginBottom: 25,
  },

  totalLabel: { fontSize: 14, color: "#333", fontWeight: "500" },
  totalValueRow: { flexDirection: "row", alignItems: "baseline", marginTop: 5 },
  totalValueText: { fontSize: 48, fontWeight: "bold", color: "#000" },
  totalUnitText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
    marginLeft: 6,
  },
  bgCardIcon: { position: "absolute", right: 20, bottom: -10 },

  listContainer: { gap: 15 },
  historyCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#F2F2F2",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 5,
    elevation: 1,
  },
  cardLeft: { flexDirection: "row", alignItems: "center" },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#EEF5DC",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  itemMeta: { justifyContent: "center" },
  itemDate: { fontSize: 11, color: "#999", fontWeight: "500" },
  itemType: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111",
    marginVertical: 2,
  },
  durationRow: { flexDirection: "row", alignItems: "center", marginTop: 1 },
  durationText: { fontSize: 12, color: "#777", marginLeft: 4 },

  cardRight: { flexDirection: "row", alignItems: "center" },
  itemDistance: { fontSize: 20, fontWeight: "bold", color: "#000" },
  unitSmall: { fontSize: 12, fontWeight: "normal", color: "#555" },
});

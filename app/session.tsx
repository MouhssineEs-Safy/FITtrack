import { Ionicons } from "@expo/vector-icons";
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function SessionPage() {
  return (
    <SafeAreaView style={styles.container}>
      {/* الـ Map الخلفية فـ النص الفوقاني */}
      <View style={styles.mapContainer}>
        <Image
          source={{
            uri:
              "https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/-7.6,33.5,14,0/600x600?access_token=mock" ||
              "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=400",
          }}
          style={styles.mapMock}
        />

        {/* أزرار التحكم الفوقانية */}
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="chevron-back" size={20} color="#000" />
        </TouchableOpacity>

        <View style={styles.sessionStatusBadge}>
          <Text style={styles.statusTitle}>FitTrack</Text>
          <View style={styles.liveIndicatorRow}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>Active Session</Text>
          </View>
        </View>
      </View>

      {/* لوحة التحكم السفلية البيضاء */}
      <View style={styles.dashboardCard}>
        <View style={styles.durationBadge}>
          <Ionicons name="time" size={14} color="#A2E025" />
          <Text style={styles.durationBadgeText}>Duration</Text>
        </View>

        {/* العداد الكبيير */}
        <Text style={styles.timerText}>00:45:23</Text>
        <View style={styles.timerLabels}>
          <Text style={styles.label}>HR</Text>
          <Text style={styles.label}>MIN</Text>
          <Text style={styles.label}>SEC</Text>
        </View>

        {/* إحصائيات المسافة والسرعة */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Ionicons
              name="location"
              size={20}
              color="#A2E025"
              style={{ marginBottom: 5 }}
            />
            <Text style={styles.statLabel}>Distance</Text>
            <Text style={styles.statValue}>5.42</Text>
            <Text style={styles.statUnit}>km</Text>
          </View>

          <View style={styles.statBox}>
            <Ionicons
              name="speedometer"
              size={20}
              color="#A2E025"
              style={{ marginBottom: 5 }}
            />
            <Text style={styles.statLabel}>Speed</Text>
            <Text style={styles.statValue}>12.5</Text>
            <Text style={styles.statUnit}>km/h</Text>
          </View>
        </View>

        {/* أزرار التوقيف والإيقاف المؤقت */}
        <View style={styles.controlsRow}>
          <TouchableOpacity style={styles.pauseButton}>
            <Ionicons
              name="pause"
              size={18}
              color="#000"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.controlText}>Pause</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.stopButton}>
            <Ionicons
              name="square"
              size={16}
              color="#000"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.controlText}>Stop</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  mapContainer: { flex: 1, position: "relative" },
  mapMock: { width: "100%", height: "110%", position: "absolute", top: -50 },
  backButton: {
    position: "absolute",
    top: 20,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sessionStatusBadge: {
    position: "absolute",
    top: 20,
    alignSelf: "center",
    alignItems: "center",
  },
  statusTitle: { fontSize: 16, fontWeight: "bold", color: "#000" },
  liveIndicatorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#A2E025",
    marginRight: 6,
  },
  liveText: { fontSize: 11, color: "#666" },

  dashboardCard: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: 30,
    paddingVertical: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  durationBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: "center",
    marginBottom: 10,
  },
  durationBadgeText: { fontSize: 12, color: "#666", marginLeft: 4 },
  timerText: {
    fontSize: 54,
    fontWeight: "bold",
    fontFamily: "monospace",
    textAlign: "center",
    letterSpacing: 2,
    color: "#000",
  },
  timerLabels: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 40,
    marginBottom: 25,
  },
  label: { fontSize: 11, color: "#999", fontWeight: "bold" },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  statBox: {
    width: "47%",
    backgroundColor: "#FAFAFA",
    borderRadius: 24,
    padding: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  statLabel: { fontSize: 12, color: "#888", marginBottom: 4 },
  statValue: { fontSize: 24, fontWeight: "bold", color: "#000" },
  statUnit: { fontSize: 11, color: "#666", marginTop: 2 },

  controlsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  pauseButton: {
    width: "47%",
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#DDD",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  stopButton: {
    width: "47%",
    height: 56,
    borderRadius: 28,
    backgroundColor: "#A2E025",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  controlText: { fontSize: 15, fontWeight: "bold", color: "#000" },
});

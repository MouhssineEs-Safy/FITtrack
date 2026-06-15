import { Ionicons } from "@expo/vector-icons";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import StatBox from "@/components/StatBox";
import { Colors } from "@/constants/theme";
import { containerLight, elevatedShadow } from "@/constants/styles";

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
          <Ionicons name="chevron-back" size={20} color={Colors.text.primary} />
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
          <Ionicons name="time" size={14} color={Colors.brand} />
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
          <StatBox icon="location" label="Distance" value="5.42" unit="km" />
          <StatBox icon="speedometer" label="Speed" value="12.5" unit="km/h" />
        </View>

        {/* أزرار التوقيف والإيقاف المؤقت */}
        <View style={styles.controlsRow}>
          <TouchableOpacity style={styles.pauseButton}>
            <Ionicons
              name="pause"
              size={18}
              color={Colors.text.primary}
              style={{ marginRight: 8 }}
            />
            <Text style={styles.controlText}>Pause</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.stopButton}>
            <Ionicons
              name="square"
              size={16}
              color={Colors.text.primary}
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
  container: containerLight,
  mapContainer: { flex: 1, position: "relative" },
  mapMock: { width: "100%", height: "110%", position: "absolute", top: -50 },
  backButton: {
    position: "absolute",
    top: 20,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.bg.light,
    justifyContent: "center",
    alignItems: "center",
    ...elevatedShadow,
  },
  sessionStatusBadge: {
    position: "absolute",
    top: 20,
    alignSelf: "center",
    alignItems: "center",
  },
  statusTitle: { fontSize: 16, fontWeight: "bold", color: Colors.text.primary },
  liveIndicatorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.brand,
    marginRight: 6,
  },
  liveText: { fontSize: 11, color: Colors.text.secondary },

  dashboardCard: {
    backgroundColor: Colors.bg.light,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: 30,
    paddingVertical: 25,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  durationBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.bg.muted,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: "center",
    marginBottom: 10,
  },
  durationBadgeText: { fontSize: 12, color: Colors.text.secondary, marginLeft: 4 },
  timerText: {
    fontSize: 54,
    fontWeight: "bold",
    fontFamily: "monospace",
    textAlign: "center",
    letterSpacing: 2,
    color: Colors.text.primary,
  },
  timerLabels: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 40,
    marginBottom: 25,
  },
  label: { fontSize: 11, color: Colors.text.hint, fontWeight: "bold" },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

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
    backgroundColor: Colors.brand,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  controlText: { fontSize: 15, fontWeight: "bold", color: Colors.text.primary },
});

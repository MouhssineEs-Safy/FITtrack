import { Ionicons } from "@expo/vector-icons";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function HomePage() {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1️⃣ HEADER */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100",
              }}
              style={styles.avatar}
            />
            <View style={styles.welcomeText}>
              <Text style={styles.subGreeting}>Good Morning,</Text>
              <Text style={styles.mainGreeting}>Jacob!</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={24} color="#000" />
            <View style={styles.badge} />
          </TouchableOpacity>
        </View>

        {/* 2️⃣ WORKOUT PROGRESS CARD */}
        <View style={styles.progressCard}>
          <View style={styles.progressInfo}>
            <Text style={styles.progressTitle}>Workout Progress</Text>
            <Text style={styles.progressSub}>5 Exercise Left</Text>
          </View>
          {/* دائرة التقدم محاكية للتصميم */}
          <View style={styles.circularContainer}>
            <View style={styles.circularTrack}>
              <Text style={styles.circularText}>70%</Text>
            </View>
          </View>
        </View>

        {/* 3️⃣ HERO BANNER (الراجل خارج من الكرت) */}
        <View style={styles.bannerWrapper}>
          <View style={styles.greenBanner}>
            <Text style={styles.bannerTitle}>
              Keep Pushing{"\n"}Your Limits
            </Text>
            <Text style={styles.bannerSub}>
              Every workout brings{"\n"}you closer to your best.
            </Text>

            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>Start Workout</Text>
              <Ionicons name="chevron-forward" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
          {/* الصورة بـ position absolute خارجة على المربع */}
          <Image
            source={{
              uri:
                "https://i.ibb.co/vYm6DqS/runner-transparent.png" ||
                "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=300",
            }}
            style={styles.athleteImage}
            resizeMode="contain"
          />
        </View>

        {/* 4️⃣ POPULAR EXERCISE SECTION */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Exercise</Text>
          <TouchableOpacity style={styles.seeAllRow}>
            <Text style={styles.seeAllText}>See all</Text>
            <Ionicons name="chevron-forward" size={14} color="#666" />
          </TouchableOpacity>
        </View>

        {/* HORIZONTAL GRID */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.gridContainer}
        >
          {/* Steps Card */}
          <View style={[styles.gridCard, { backgroundColor: "#F3FAF5" }]}>
            <View style={styles.iconCircle}>
              <Ionicons name="footsteps-outline" size={20} color="#4A5" />
            </View>
            <Text style={styles.cardTypeName}>Steps</Text>
            <Text style={styles.cardValue}>12,345 Steps</Text>
            <TouchableOpacity style={styles.cardArrow}>
              <Ionicons name="chevron-forward" size={14} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Running Card */}
          <View style={[styles.gridCard, { backgroundColor: "#F0F6FB" }]}>
            <View style={styles.iconCircle}>
              <Ionicons name="walk-outline" size={20} color="#29F" />
            </View>
            <Text style={styles.cardTypeName}>Running</Text>
            <Text style={styles.cardValue}>5.2 km</Text>
            <TouchableOpacity style={styles.cardArrow}>
              <Ionicons name="chevron-forward" size={14} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Cycling Card */}
          <View style={[styles.gridCard, { backgroundColor: "#FAF4FC" }]}>
            <View style={styles.iconCircle}>
              <Ionicons name="bicycle-outline" size={20} color="#A4F" />
            </View>
            <Text style={styles.cardTypeName}>Cycling</Text>
            <Text style={styles.cardValue}>15.8 km</Text>
            <TouchableOpacity style={styles.cardArrow}>
              <Ionicons name="chevron-forward" size={14} color="#000" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 100 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
    marginBottom: 25,
  },
  userInfo: { flexDirection: "row", alignItems: "center" },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 15 },
  welcomeText: { justifyContent: "center" },
  subGreeting: { fontSize: 14, color: "#888" },
  mainGreeting: { fontSize: 22, fontWeight: "bold", color: "#000" },
  iconButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
  },

  badge: {
    position: "absolute",
    top: 12,
    right: 14,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#A2E025",
  },
  // badge: { position: 'absolute', top: 12, right: 14, width: 8 height: 8, borderRadius: 4, backgroundColor: '#A2E025' },

  progressCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F7F7F7",
    padding: 20,
    borderRadius: 24,
    marginBottom: 25,
  },
  progressInfo: { justifyContent: "center" },
  progressTitle: { fontSize: 18, fontWeight: "bold", color: "#111" },
  progressSub: { fontSize: 13, color: "#666", marginTop: 4 },
  circularContainer: {
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
  },
  circularTrack: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 5,
    borderColor: "#A2E025",
    justifyContent: "center",
    alignItems: "center",
  },
  circularText: { fontSize: 12, fontWeight: "bold" },

  bannerWrapper: { height: 210, marginBottom: 30, marginTop: 10 },
  greenBanner: {
    backgroundColor: "#A2E025",
    width: "100%",
    height: 180,
    borderRadius: 28,
    position: "absolute",
    bottom: 0,
    padding: 20,
    justifyContent: "center",
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
    lineHeight: 28,
  },
  bannerSub: { fontSize: 12, color: "#333", marginTop: 8, marginBottom: 15 },
  startButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#000",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  startButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "bold",
    marginRight: 5,
  },
  athleteImage: {
    width: 220,
    height: 240,
    position: "absolute",
    right: -10,
    bottom: 0,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#000" },
  seeAllRow: { flexDirection: "row", alignItems: "center" },
  seeAllText: { fontSize: 13, color: "#666", marginRight: 2 },

  gridContainer: { paddingRight: 20 },
  gridCard: {
    width: 115,
    padding: 15,
    borderRadius: 20,
    marginRight: 15,
    position: "relative",
  },
  iconCircle: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  cardTypeName: { fontSize: 12, color: "#666" },
  cardValue: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#000",
    marginTop: 2,
    marginBottom: 15,
  },
  cardArrow: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 12,
    right: 12,
  },
});

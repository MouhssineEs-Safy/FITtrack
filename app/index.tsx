import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function HomePage() {
  const router = useRouter();

  // State للتحكم فـ فتح وقفل نافذة الإشعارات
  const [isNotificationVisible, setIsNotificationVisible] = useState(false);

  // بيانات الإشعارات المزيفة
  const fakeNotifications = [
    {
      id: "1",
      title: "Goal Achieved! 🎉",
      message: "You completed your 10,000 steps today.",
      time: "2m ago",
    },
    {
      id: "2",
      title: "Workout Reminder 🏋️‍♂️",
      message: "Time for your afternoon cycling session.",
      time: "1h ago",
    },
    {
      id: "3",
      title: "Progress Update 📈",
      message: "You are 70% close to completing this week's goal.",
      time: "Yesterday",
    },
  ];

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
          {/* زر الجرس شغال كايفتح الـ Modal */}
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setIsNotificationVisible(true)}
          >
            <Ionicons name="notifications" size={24} color="#000" />
            <View style={styles.badge} />
          </TouchableOpacity>
        </View>
        {/* 2️⃣ WORKOUT PROGRESS CARD */}
        <View style={styles.progressCard}>
          <View style={styles.progressInfo}>
            <Text style={styles.progressTitle}>Workout Progress</Text>
            <Text style={styles.progressSub}>5 Exercise Left</Text>
          </View>
          <View style={styles.circularContainer}>
            <View style={styles.circularTrack}>
              <Text style={styles.circularText}>70%</Text>
            </View>
          </View>
        </View>
        {/* 3️⃣ HERO BANNER */}
        <View style={styles.bannerWrapper}>
          <View style={styles.greenBanner}>
            <Text style={styles.bannerTitle}>
              Keep Pushing{"\n"}Your Limits
            </Text>
            <Text style={styles.bannerSub}>
              Every workout brings{"\n"}you closer to your best.
            </Text>

            <TouchableOpacity
              style={styles.startButton}
              onPress={() => router.push("/session")}
            >
              <Text style={styles.startButtonText}>Start Workout</Text>
              <Ionicons name="chevron-forward" size={16} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* تم تغيير الرابط لصورة عداء حقيقي بخلفية شفافة ومستقرة (تم مسح الفراغ الزائد) */}
          <Image
            source={require("../assets/images/shirtless_runner_side.png")}
            style={styles.athleteImage}
            resizeMode="contain"
          />
        </View>{" "}
        {/* 👈 هنا كان المشكل! زدنا هاد الـ closing tag ديال bannerWrapper */}
        {/* 4️⃣ POPULAR EXERCISE SECTION */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Exercise</Text>
          <TouchableOpacity
            style={styles.seeAllRow}
            onPress={() => router.push("/history")}
          >
            <Text style={styles.seeAllText}>See all</Text>
            <Ionicons name="chevron-forward" size={14} color="#666" />
          </TouchableOpacity>
        </View>
        {/* HORIZONTAL SLIDER */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.gridContainer}
        >
          {/* Steps Card */}
          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: "#F3FAF5" }]}
          >
            <View style={styles.iconCircle}>
              <Ionicons name="footsteps" size={20} color="#A2E025" />
            </View>
            <Text style={styles.cardTypeName}>Steps</Text>
            <Text style={styles.cardValue}>12,345 Steps</Text>
            <View style={styles.cardArrow}>
              <Ionicons name="chevron-forward" size={14} color="#000" />
            </View>
          </TouchableOpacity>

          {/* Running Card -> كيربط لـ شاشة التتبع */}
          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: "#F0F6FB" }]}
            onPress={() => router.push("/session")}
          >
            <View style={styles.iconCircle}>
              <Ionicons name="walk" size={20} color="#29F" />
            </View>
            <Text style={styles.cardTypeName}>Running</Text>
            <Text style={styles.cardValue}>5.2 km</Text>
            <View style={styles.cardArrow}>
              <Ionicons name="chevron-forward" size={14} color="#000" />
            </View>
          </TouchableOpacity>

          {/* Cycling Card -> كيربط لـ شاشة التتبع */}
          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: "#FAF4FC" }]}
            onPress={() => router.push("/session")}
          >
            <View style={styles.iconCircle}>
              <Ionicons name="bicycle" size={20} color="#A4F" />
            </View>
            <Text style={styles.cardTypeName}>Cycling</Text>
            <Text style={styles.cardValue}>15.8 km</Text>
            <View style={styles.cardArrow}>
              <Ionicons name="chevron-forward" size={14} color="#000" />
            </View>
          </TouchableOpacity>
        </ScrollView>
      </ScrollView>

      {/* 5️⃣ CUSTOM BOTTOM TAB BAR */}
      <View style={styles.bottomTabBar}>
        <TouchableOpacity style={[styles.tabItem, styles.activeTab]}>
          <Ionicons name="home" size={24} color="#A2E025" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push("/session")}
        >
          <Ionicons name="barbell-outline" size={24} color="#FFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push("/history")}
        >
          <Ionicons name="calendar-outline" size={24} color="#FFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push("/profile")}
        >
          <Ionicons name="person-outline" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* 🔔 MODAL الإشعارات المزيفة */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isNotificationVisible}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Notifications</Text>
              <TouchableOpacity onPress={() => setIsNotificationVisible(false)}>
                <Ionicons name="close-circle" size={28} color="#000" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={fakeNotifications}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.notificationItem}>
                  <View style={styles.notifIconBg}>
                    <Ionicons name="flash" size={18} color="#A2E025" />
                  </View>
                  <View style={styles.notifBody}>
                    <Text style={styles.notifTitle}>{item.title}</Text>
                    <Text style={styles.notifMessage}>{item.message}</Text>
                    <Text style={styles.notifTime}>{item.time}</Text>
                  </View>
                </View>
              )}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 120 },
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

  bannerWrapper: {
    height: 210,
    marginBottom: 30,
    marginTop: 10,
    position: "relative",
  },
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
    width: 190,
    height: 230,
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
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  cardTypeName: { fontSize: 12, color: "#666" },
  cardValue: {
    fontSize: 14,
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

  /* 🛠️ STYLES FOR BOTTOM TAB BAR */
  bottomTabBar: {
    position: "absolute",
    bottom: 25,
    left: 20,
    right: 20,
    height: 66,
    backgroundColor: "#111",
    borderRadius: 33,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  tabItem: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 22,
  },
  activeTab: { backgroundColor: "rgba(162, 224, 37, 0.1)" },

  /* 🔔 STYLES FOR NOTIFICATIONS MODAL */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    maxHeight: "70%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: { fontSize: 22, fontWeight: "bold" },
  notificationItem: {
    flexDirection: "row",
    backgroundColor: "#F9F9F9",
    padding: 15,
    borderRadius: 18,
    marginBottom: 12,
    alignItems: "center",
  },
  notifIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  notifBody: { flex: 1 },
  notifTitle: { fontSize: 14, fontWeight: "bold", color: "#000" },
  notifMessage: { fontSize: 13, color: "#666", marginTop: 2 },
  notifTime: { fontSize: 11, color: "#999", marginTop: 4 },
});

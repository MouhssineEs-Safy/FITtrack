import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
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
import ExerciseCard from "@/components/ExerciseCard";
import { Colors } from "@/constants/theme";
import { containerLight } from "@/constants/styles";

const EXERCISES = [
  {
    icon: "footsteps" as const,
    iconColor: Colors.brand,
    backgroundColor: "#F3FAF5",
    label: "Steps",
    value: "12,345 Steps",
  },
  {
    icon: "walk" as const,
    iconColor: Colors.accent.blue,
    backgroundColor: "#F0F6FB",
    label: "Running",
    value: "5.2 km",
    route: "/session" as const,
  },
  {
    icon: "bicycle" as const,
    iconColor: Colors.accent.purple,
    backgroundColor: "#FAF4FC",
    label: "Cycling",
    value: "15.8 km",
    route: "/session" as const,
  },
];

const NOTIFICATIONS = [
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

export default function HomePage() {
  const router = useRouter();

  // State للتحكم فـ فتح وقفل نافذة الإشعارات
  const [isNotificationVisible, setIsNotificationVisible] = useState(false);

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
            <Ionicons name="notifications" size={24} color={Colors.text.primary} />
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
              <Ionicons name="chevron-forward" size={16} color={Colors.text.light} />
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
            <Ionicons name="chevron-forward" size={14} color={Colors.text.secondary} />
          </TouchableOpacity>
        </View>
        {/* HORIZONTAL SLIDER */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.gridContainer}
        >
          {EXERCISES.map((exercise) => (
            <ExerciseCard
              key={exercise.label}
              icon={exercise.icon}
              iconColor={exercise.iconColor}
              backgroundColor={exercise.backgroundColor}
              label={exercise.label}
              value={exercise.value}
              onPress={
                exercise.route
                  ? () => router.push(exercise.route)
                  : undefined
              }
            />
          ))}
        </ScrollView>
      </ScrollView>

      {/* 5️⃣ CUSTOM BOTTOM TAB BAR */}
      <View style={styles.bottomTabBar}>
        <TouchableOpacity style={[styles.tabItem, styles.activeTab]}>
          <Ionicons name="home" size={24} color={Colors.brand} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push("/session")}
        >
          <Ionicons name="barbell-outline" size={24} color={Colors.text.light} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push("/history")}
        >
          <Ionicons name="calendar-outline" size={24} color={Colors.text.light} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push("/profile")}
        >
          <Ionicons name="person-outline" size={24} color={Colors.text.light} />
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
                <Ionicons name="close-circle" size={28} color={Colors.text.primary} />
              </TouchableOpacity>
            </View>

            <FlatList
              data={NOTIFICATIONS}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.notificationItem}>
                  <View style={styles.notifIconBg}>
                    <Ionicons name="flash" size={18} color={Colors.brand} />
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
  container: containerLight,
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
  subGreeting: { fontSize: 14, color: Colors.text.muted },
  mainGreeting: { fontSize: 22, fontWeight: "bold", color: Colors.text.primary },
  iconButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: Colors.bg.muted,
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
    backgroundColor: Colors.brand,
  },

  progressCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.bg.input,
    padding: 20,
    borderRadius: 24,
    marginBottom: 25,
  },
  progressInfo: { justifyContent: "center" },
  progressTitle: { fontSize: 18, fontWeight: "bold", color: Colors.text.dark },
  progressSub: { fontSize: 13, color: Colors.text.secondary, marginTop: 4 },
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
    borderColor: Colors.brand,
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
    backgroundColor: Colors.brand,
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
    color: Colors.text.primary,
    lineHeight: 28,
  },
  bannerSub: { fontSize: 12, color: Colors.text.body, marginTop: 8, marginBottom: 15 },
  startButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.text.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  startButtonText: {
    color: Colors.text.light,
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
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: Colors.text.primary },
  seeAllRow: { flexDirection: "row", alignItems: "center" },
  seeAllText: { fontSize: 13, color: Colors.text.secondary, marginRight: 2 },

  gridContainer: { paddingRight: 20 },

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
    shadowColor: Colors.shadow,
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
  activeTab: { backgroundColor: Colors.brandFaded },

  /* 🔔 STYLES FOR NOTIFICATIONS MODAL */
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: Colors.bg.light,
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
  notifTitle: { fontSize: 14, fontWeight: "bold", color: Colors.text.primary },
  notifMessage: { fontSize: 13, color: Colors.text.secondary, marginTop: 2 },
  notifTime: { fontSize: 11, color: Colors.text.hint, marginTop: 4 },
});

import { SafeAreaView, StyleSheet, Text, View } from "react-native";
// 1. كنجيبو الحساس الذكي ديال الخطوات اللي صاوبنا فـ hooks
import { usePedometer } from "../hooks/usePedometer";
// 2. كنجيبو الدائرة الأنيميتد والبوابة الأمنية من components
import CircularProgress from "../components/CircularProgress";
import PermissionGate from "../components/PermissionGate";

export default function DashboardScreen() {
  // 3. كنستخرجو الخطوات الحالية و واش الحساس مقبول (isAvailable) من الـ Hook
  const { steps, isAvailable } = usePedometer();

  const targetSteps = 6000; // الهدف اليومي د الخطوات (مثلاً 6000 خطوة)

  // 4. حساب تقريبي للسعرات الحرارية المحروقة بناءً على الخطوات (كل خطوة بحال 0.04 سعرة)
  const caloriesBurned = Math.floor(steps * 0.04);

  return (
    // البوابة الأمنية: إلا كان المستخدم ما عاطيش الإذن د الحساس، غاتحبسو وتخرج ليه شاشة الإعدادات
    <PermissionGate isGranted={isAvailable} title="Physical Activity">
      <SafeAreaView style={styles.container}>
        {/* الـ Header الفخم د الشاشة */}
        <View style={styles.header}>
          <Text style={styles.title}>FITTRACK</Text>
          <Text style={styles.subtitle}>Keep moving, stay healthy</Text>
        </View>

        {/* 5. عرض حلقة التقدم الدائرية ونصيفطو ليها الخطوات الحقيقية والهدف */}
        <View style={styles.progressContainer}>
          <CircularProgress steps={steps} targetSteps={targetSteps} />
        </View>

        {/* 6. بطاقة السعرات الحرارية التحتانية المرافقة */}
        <View style={styles.statsCard}>
          <Text style={styles.statLabel}>ESTIMATED ENERGY</Text>
          <Text style={styles.statValue}>
            {caloriesBurned} <Text style={styles.statUnit}>kcal</Text>
          </Text>
        </View>
      </SafeAreaView>
    </PermissionGate>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212", // الخلفية المظلمة الفخمة د التطبيق
  },
  header: {
    paddingHorizontal: 24,
    marginTop: 40,
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#fff",
    letterSpacing: 1.5,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  progressContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 40,
  },
  statsCard: {
    backgroundColor: "#1a1a1a",
    marginHorizontal: 24,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2d2d2d",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    fontWeight: "bold",
    letterSpacing: 1,
  },
  statValue: {
    fontSize: 32,
    fontWeight: "900",
    color: "#00ffcc", // لون النيون الأخضر
    marginTop: 6,
  },
  statUnit: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "normal",
  },
});

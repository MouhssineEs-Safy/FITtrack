import { StyleSheet, Text, View } from "react-native";
// 1. كنجيبو المكونات الأنيميتد والـ Animations الواجدة من Reanimated
import Animated, { FadeInUp } from "react-native-reanimated";
// 2. كنجيبو الأيقونات من مكتبة Lucide عشان نعطيو منظر احترافي للـ Card
import { Clock, Flame, MapPin } from "lucide-react-native";

interface HistoryItem {
  id: string;
  date: string;
  duration: string;
  distance: string;
  calories: number;
}

interface Props {
  item: HistoryItem;
}

export default function HistoryCard({ item }: Props) {
  return (
    // 3. هنا حولنا الـ View لـ Animated.View وعطيناه خاصية entering={FadeInUp.delay(200)}
    // هاد السطر كيعني: ملّي تظهر هاد الـ Card، دير أنيماسيون د الـ Fade والتزليق للفوق بعد تأخير بسيط د 200ms باش تجي ناعمة
    <Animated.View entering={FadeInUp.delay(200)} style={styles.card}>
      {/* الـ Header د الكارت: فيه التاريخ */}
      <View style={styles.header}>
        <Text style={styles.dateText}>{item.date}</Text>
      </View>

      {/* الإحصائيات لداخل مقسمين على 3 أفقياً */}
      <View style={styles.statsContainer}>
        {/* 1. الوقت */}
        <View style={styles.statBox}>
          <Clock size={16} color="#666" />
          <Text style={styles.statValue}>{item.duration}</Text>
          <Text style={styles.statLabel}>Time</Text>
        </View>

        {/* 2. المسافة */}
        <View style={styles.statBox}>
          <MapPin size={16} color="#00ffcc" />
          <Text style={styles.statValue}>{item.distance} km</Text>
          <Text style={styles.statLabel}>Distance</Text>
        </View>

        {/* 3. السعرات الحرارية */}
        <View style={styles.statBox}>
          <Flame size={16} color="#ff5e62" />
          <Text style={styles.statValue}>{item.calories} kcal</Text>
          <Text style={styles.statLabel}>Calories</Text>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1a1a1a", // لون رمادي غامق فخم متناسق مع الـ Dark Mode د التطبيق
    borderRadius: 16, // جنبات دائرية مفينية مزيان
    padding: 16,
    marginVertical: 8, // مسافة بين كل كارت وكارت
    borderWidth: 1,
    borderColor: "#2d2d2d", // إطار خفيف بزاف باش تبان الـ Card معزولة على الخلفية
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: "#2d2d2d",
    paddingBottom: 8,
    marginBottom: 12,
  },
  dateText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  statsContainer: {
    flexDirection: "row", // ترتيب العناصر أفقياً (جنب لجنب)
    justifyContent: "space-between",
  },
  statBox: {
    alignItems: "center", // مركزة الأيقونات والكتابة ف الوسط
    flex: 1,
  },
  statValue: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 4,
  },
  statLabel: {
    color: "#666",
    fontSize: 11,
    marginTop: 2,
    textTransform: "uppercase", // حروف كبيرة تعطي ستايل رياضي احترافي
  },
});

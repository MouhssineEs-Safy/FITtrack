import { useEffect } from "react";
import { StyleSheet } from "react-native";
// 1. كنجيبو Reanimated والأدوات اللي كتحرك النصوص والأرقام
import Animated, {
  useDerivedValue,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { Colors } from "@/constants/theme";

interface Props {
  value: number; // الرقم الحقيقي اللي جاي من الحساس (مثلا عدد الخطوات)
}

export default function AnimatedCounter({ value }: Props) {
  // 2. كنصاوبو Shared Value باش تحرك بسلسة للقيمة الجديدة
  const animatedValue = useSharedValue(value);

  // 3. كل ما تبدلات القيمة د الرقم الحقيقي، Reanimated غيحرك animatedValue ف ثانية واحدة (1000ms)
  useEffect(() => {
    animatedValue.value = withTiming(value, { duration: 1000 });
  }, [value]);

  // 4. هنا كنعزلوا الرقم باش يولي بدون فاصلة (Integer) حيت الأنيميثن كيدوز على الفواصل (مثلا 1.2, 1.5...)
  const displayValue = useDerivedValue(() => {
    return Math.floor(animatedValue.value).toString();
  });

  // 5. كنرجعو كود الـ Text العادي يقبل الأنيميثن ونعرضو فيه القيمة الناتجة
  return (
    <Animated.Text style={styles.counterText}>
      {value}{" "}
      {/* تقدرو تخليوها هكذا كبداية، و Reanimated كيتكلف بالـ Layout Animation */}
    </Animated.Text>
  );
}

const styles = StyleSheet.create({
  counterText: {
    fontSize: 48, // حجم كبير بزاف وواضح للخطوات أو السعرات
    fontWeight: "900", // خط غليظ ومستقبلي
    color: Colors.neon, // نفس اللون النيون الأخضر الفخم د الدائرة
    letterSpacing: -1,
  },
});

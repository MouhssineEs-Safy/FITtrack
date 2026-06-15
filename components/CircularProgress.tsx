import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
// 1. كنجيبو مكونات الـ SVG من مكتبة react-native-svg باش نرسمو الدائرة بدقة عالية
import Svg, { Circle } from "react-native-svg";
// 2. كنجيبو Reanimated باش نديرو أنيميثن ناعم وخفيف كيدوز ف الـ UI Thread نيشان
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { Colors } from "@/constants/theme";

// 3. هنا كنرجعو الـ Circle ديال الـ SVG تقبل الأنيماسيون
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Props {
  steps: number;
  targetSteps: number;
}

export default function CircularProgress({ steps, targetSteps }: Props) {
  // 4. الحسابات الرياضية ديال الدائرة
  const radius = 70; // شعاع الدائرة
  const strokeWidth = 12; // غُلطْ الخط د الدائرة
  const circumference = 2 * Math.PI * radius; // محيط الدائرة (حوالي 440)

  // 5. قيمة مشتركة (Shared Value) من Reanimated كتحفظ النسبة المئوية للتقدم (من 0 لـ 1)
  const progress = useSharedValue(0);

  // 6. هاد الـ useEffect كيراقب عدد الخطوات وكل ما تبدلوا، كيحسب النسبة الجديدة ويحركها بـ withTiming
  useEffect(() => {
    const percentage = Math.min(steps / targetSteps, 1); // باش ما تفوتش 100%
    progress.value = withTiming(percentage, { duration: 1000 }); // الأنيميثن غيدوز ف ثانية واحدة بسلاسة
  }, [steps, targetSteps]);

  // 7. هنا كنربطو الأنيميثن بالخواص ديال الـ SVG (كنحسبو شحال غتخوى الدائرة)
  const animatedProps = useAnimatedProps(() => {
    const strokeOffset = circumference * (1 - progress.value);
    return {
      strokeDashoffset: strokeOffset,
    };
  });

  return (
    <View style={styles.container}>
      <Svg
        width={radius * 2 + strokeWidth * 2}
        height={radius * 2 + strokeWidth * 2}
      >
        {/* 8. الدائرة الخلفية الرمادية الطافية */}
        <Circle
          cx={radius + strokeWidth}
          cy={radius + strokeWidth}
          r={radius}
          stroke={Colors.border.dark}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* 9. الدائرة الأمامية الملونة الشاعلة اللي كتحرك */}
        <AnimatedCircle
          cx={radius + strokeWidth}
          cy={radius + strokeWidth}
          r={radius}
          stroke={Colors.neon} // لون نيون مستقبلي فخم متناسق مع الداكن
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          animatedProps={animatedProps}
          strokeLinecap="round" // كيخلي جنبات الخط دائرية ومفينية زوينة
          rotation="-90" // كيدور الدائرة باش تبدا تعمر من الفوق نيشان (12 o'clock)
          origin={`${radius + strokeWidth}, ${radius + strokeWidth}`}
        />
      </Svg>

      {/* 10. النص اللي غيكون فـ وسط الدائرة كيعرض الخطوات الحقيقية */}
      <View style={styles.textContainer}>
        <Text style={styles.stepsText}>{steps}</Text>
        <Text style={styles.targetText}>/ {targetSteps} steps</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  textContainer: {
    position: "absolute", // باش يجي النص فوق الـ SVG نيشان ف الوسط
    justifyContent: "center",
    alignItems: "center",
  },
  stepsText: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.text.light,
  },
  targetText: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginTop: 2,
  },
});

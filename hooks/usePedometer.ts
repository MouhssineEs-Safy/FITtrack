import { useEffect, useState } from "react";
// 1. كنجيبو الـ Pedometer (حساس الخطوات) من مكتبة expo-sensors
import { Pedometer } from "expo-sensors";
// 2. كنجيبو العقل المركزي (Store) باش نخزنو فيه الخطوات اللي جايين من الحساس
import { useFitnessStore } from "../store/useFitnessStore";

export function usePedometer() {
  // 3. حالة محليّة (Local State) باش نعرفو واش الإذن (Permission) مقبول، مرفوض، أو باقي كايتسنّى
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // 4. كنجيبو الدالة setSteps من الـ Zustand Store باش نحدثو الخطوات فالتطبيق كلو
  const setSteps = useFitnessStore((state) => state.setSteps);
  const steps = useFitnessStore((state) => state.steps);

  useEffect(() => {
    let subscription: Pedometer.Subscription | null = null;

    // 5. دالة لفحص واش الحساس موجود ف التلفون وشغال وطَلبْ الإذن من المستخدم
    async function subscribeToPedometer() {
      // فحص واش التلفون فيه حساس خطوات أصلاً (حيت بعض التلفونات القديمة مافيهومش)
      const isDeviceAvailable = await Pedometer.isAvailableAsync();
      setIsAvailable(isDeviceAvailable);

      if (isDeviceAvailable) {
        // طلب الإذن والاشتراك ف الحساس: كل ما المستخدم زاد خطوة، هاد الدالة كتخدم تلقائياً
        subscription = Pedometer.watchStepCount((result) => {
          // result.steps كتعطينا شحال من خطوة تزيدات دابا، وكنصيفطوها نيشان للـ Store
          setSteps(result.steps);
        });
      }
    }

    subscribeToPedometer().catch((error) => {
      setErrorMsg(
        error instanceof Error
          ? error.message
          : "Failed to subscribe to pedometer",
      );
    });

    // 6. الـ Cleanup Function: هادي مهمة بزاف ف الـ Hooks!
    // ملّي المستخدم يخرج من التطبيق أو الشاشة تطفى، هاد السطر كيوقف الحساس باش ما يستهلكش البطارية د التلفون (Battery Drain)
    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, [setSteps]);

  // 7. كنخرجوا هاد البيانات باش نخدمو بيهم ف البوابة الأمنية (PermissionGate) والـ Dashboard
  return { isAvailable, steps, errorMsg };
}

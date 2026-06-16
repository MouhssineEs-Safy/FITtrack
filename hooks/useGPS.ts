import { useEffect, useRef, useState } from "react";
// 1. كنجيبو مكتبة الـ Location من Expo باش نتواصلو مع الـ GPS
import * as Location from "expo-location";
// 2. كنجيبو دالة ها فيرسين (haversine) اللي غتصاوبوها فـ utils من بعد، وهي اللي كتحسب المسافة بين نقطتين ع الخريطة
import { calculateDistance } from "../utils/haversine";

export function useGPS(isTracking: boolean) {
  // 3. حالات محليّة لحفظ حالة الإذن، والموقع السابق، والمسافة المقطوعة ف الحصة الحالية
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [distance, setDistance] = useState<number>(0); // المسافة بالـ الكيلومتر
  const previousCoordsRef = useRef<{
    latitude: number;
    longitude: number;
  } | null>(null);

  useEffect(() => {
    let locationSubscription: Location.LocationSubscription | null = null;

    async function startTracking() {
      // 4. طلب إذن الوصول للموقع (GPS Permission) من المستخدم
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg("Permission to access location was denied");
        return;
      }

      // 5. إذا كان المستخدم ضاغط على "بدء الحصة" (isTracking === true)، كنربطو سلك مباشر مع الـ GPS
      if (isTracking) {
        locationSubscription = await Location.watchPositionAsync(
          {
            // دقة عالية جداً مناسبة للجري والرياضة
            accuracy: Location.Accuracy.BestForNavigation,
            // تحديث الموقع كل ما تحرك المستخدم بـ 2 أمتار (علشان ما يستهلكش البطارية على الفاضي ف السكون)
            distanceInterval: 2,
          },
          (location) => {
            const { latitude, longitude } = location.coords;

            // 6. الحساب الذكي للمسافة: إذا كان كاين موقع سابق، كنحسبو المسافة بين القديم والجديد ونزيدوها على المجموع
            const prev = previousCoordsRef.current;
            if (prev) {
              const newDis = calculateDistance(
                prev.latitude,
                prev.longitude,
                latitude,
                longitude,
              );
              setDistance((d) => d + newDis);
            }

            // حفظ الموقع الحالي ليصبح هو الموقع السابق ف التحديث الجاي
            previousCoordsRef.current = { latitude, longitude };
          },
        );
      }
    }

    startTracking().catch((error) => {
      setErrorMsg(
        error instanceof Error ? error.message : "Failed to start GPS tracking",
      );
    });

    // 7. الـ Cleanup Function: غير كيسالي المستخدم حصة الجري أو يخرج، كينقطع الاتصال بالـ GPS فوراً للحفاظ على البطارية
    return () => {
      if (locationSubscription) {
        locationSubscription.remove();
      }
    };
  }, [isTracking]);

  const resetTracking = () => {
    setDistance(0);
    previousCoordsRef.current = null;
  };

  // 8. كنخرجو هاد البيانات (المسافة والخطأ إن وجد) باش نعرضوهم ف شاشة الـ Tracking
  return { distance, errorMsg, resetTracking };
}

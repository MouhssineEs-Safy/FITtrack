/**
 * دالة ذكية لحساب المسافة الجغرافية بين نقطتين على كوكب الأرض
 * @param lat1 خط العرض للنقطة الأولى
 * @param lon1 خط الطول للنقطة الأولى
 * @param lat2 خط العرض للنقطة الثانية
 * @param lon2 خط الطول للنقطة الثانية
 * @returns المسافة المقطوعة بالكيلومتر (number)
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371; // 1. شعاع كوكب الأرض بالكيلومتر (قيمة ثابتة عالمياً)

  // 2. تحويل الدرجات الجغرافية (Degrees) إلى راديان (Radians) حيت الحسابات المثلثية فـ JavaScript كتحتاجها بالراديان
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  // 3. تطبيق معادلة Haversine الرياضية المتقدمة
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  // 4. ضرب النتيجة ف شعاع الأرض باش تخرج لينا المسافة الحقيقية بالكيلومتر
  const distance = R * c;

  return distance; // غاترجع مثلاً 0.005 كيلومتر (يعني 5 أمتار)
}

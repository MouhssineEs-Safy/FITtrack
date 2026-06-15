import React, { useCallback, useState } from "react";
import {
  Alert,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
// 1. كنجيبو أيقونة القفل من Lucide لتعطي مظهر أمني
import { ShieldAlert } from "lucide-react-native";
import { Colors } from "@/constants/theme";
import { centeredContainer, containerDark } from "@/constants/styles";

interface Props {
  isGranted: boolean | null; // هل الإذن مقبول (true)، مرفوض (false) أو عاد كايتسنّى (null)
  title: string; // عنوان الرسالة (مثلا: إذن تتبع الخطوات)
  children: React.ReactNode; // الواجهة الأصلية اللي غانخبيوها أو نبينوها
}

export default function PermissionGate({ isGranted, title, children }: Props) {
  const [settingsError, setSettingsError] = useState<string | null>(null);

  // 3. دالة كتفتح إعدادات التلفون الحقيقية نيشان (Settings) باش المستخدم يلا بغا يفتح الإذن بيدو
  const openSettings = useCallback(() => {
    Linking.openSettings().catch((error: unknown) => {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to open device settings";
      setSettingsError(message);
      Alert.alert("Error", message);
    });
  }, []);

  // 2. إذا كان الإذن مقبول تماماً، البوابة كتدوز المستخدم وتخليه يشوف الشاشة ديالو عادي (children)
  if (isGranted === true) {
    return <>{children}</>;
  }

  // 4. واجهة التحذير فاش كيكون الإذن مرفوض
  return (
    <View style={styles.container}>
      <ShieldAlert size={64} color={Colors.danger} style={styles.icon} />
      <Text style={styles.title}>Permission Required</Text>
      <Text style={styles.subtitle}>
        We need your {title} permission to track your fitness activity
        accurately. Please enable it in your phone settings.
      </Text>

      {/* زر فخم ملون كيدير هزة خفيفة ويفتح الإعدادات */}
      <TouchableOpacity style={styles.button} onPress={openSettings}>
        <Text style={styles.buttonText}>Open Device Settings</Text>
      </TouchableOpacity>

      {settingsError && (
        <Text style={styles.errorText}>{settingsError}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...containerDark,
    ...centeredContainer,
    padding: 24,
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colors.text.light,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.text.dim,
    textAlign: "center", // تمركز النص ف الوسط
    lineHeight: 22, // تباعد الأسطر لراحة القراءة
    marginBottom: 30,
  },
  button: {
    backgroundColor: Colors.bg.card,
    borderColor: Colors.danger, // إطار بلون أحمر تحذيري خفيف
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 30, // زر دائري بالكامل (Capsule Button)
  },
  buttonText: {
    color: Colors.danger,
    fontSize: 16,
    fontWeight: "bold",
  },
  errorText: {
    color: "#ff5e62",
    fontSize: 13,
    marginTop: 16,
    textAlign: "center",
  },
});

// 1. كنجيبو نظام الـ Tabs من Expo Router
import { Tabs } from "expo-router";
// 2. كنجيبو نظام الألوان والنوافذ الآمنة (SafeArea) باش الكود ما يتغطاش بالـ Notch د الآيفون أو الكاميرا د الأندرويد
import { StatusBar } from "expo-status-bar";
import { Colors } from "@/constants/theme";

export default function RootLayout() {
  return (
    <>
      {/* 3. هادي كتخلي الأيقونات د التلفون الفوقانية (الحجر، الـ Wifi، الوقت) تبان باللون الأبيض حيت الخلفية غتكون كحلة */}
      <StatusBar style="light" />

      {/* 4. هنا كنبداو نتحكمو ف الـ Tabs كاملين دقة واحدة */}
      <Tabs
        screenOptions={{
          headerShown: false, // حيد الشريط الفوقاني (Header) باش نتحكمو فالتصميم براحتنا
          tabBarStyle: {
            backgroundColor: Colors.tabBar, // لون الشريط السفلي (Dark Charcoal) متناسق مع التصميم الداكن
            borderTopColor: Colors.tabBarBorder, // خط رمادي خفيف جداً كيفصل الشاشة على الـ Tabs
            paddingBottom: 5, // مساحة خفيفة لتحت باش يجي مريح للعين
            height: 60, // طول الـ Navigation Bar باش يبان فخم
          },
          tabBarActiveTintColor: Colors.text.light, // لون الكتابة والأيقونة فاش كيكون المستخدم ضاغط على الـ Tab (أبيض ناصع)
          tabBarInactiveTintColor: Colors.text.secondary, // لون الكتابة والأيقونة فاش كيكون الـ Tab ما منشطش (رمادي خافت)
        }}
      >
        {/* 5. ربط الشاشات الثلاثة بالـ Layout مع تسمية العناوين اللي غتبان لتحت */}
        <Tabs.Screen name="index" options={{ title: "Dashboard" }} />

        <Tabs.Screen name="session" options={{ title: "Tracking" }} />

        <Tabs.Screen name="profile" options={{ title: "History" }} />
      </Tabs>
    </>
  );
}

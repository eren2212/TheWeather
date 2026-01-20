import { Slot } from "expo-router";
import "../../global.css";
import { useFonts } from "expo-font";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import * as Location from "expo-location";

// 👇 Bu dosyaların yolunu kendi projene göre kontrol et
import { registerForPushNotificationsAsync } from "@/utils/notifications";
import { supabase } from "@/lib/supabase";

// 🔴 ÇOK ÖNEMLİ
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, fontError] = useFonts({
    "NovaSquare-Regular": require("../../assets/fonts/NovaSquare-Regular.ttf"),
  });

  // 1. Font Yükleme ve Splash Yönetimi
  useEffect(() => {
    const prepareApp = async () => {
      try {
        if (!loaded && !fontError) return;

        // Fontlar yüklendi, Splash'i gizle
        await SplashScreen.hideAsync();
      } catch (err: any) {
        console.error("Error hiding splash:", err);
      }
    };

    prepareApp();
  }, [loaded, fontError]);

  // 2. Bildirim ve Konum Kurulumu (Uygulama açılınca bir kez çalışır)
  useEffect(() => {
    // Sadece fontlar yüklendiyse ve hata yoksa çalışsın
    if (!loaded || fontError) return;

    const configureUserSystem = async () => {
      try {
        console.log("🔄 Sistem başlatılıyor...");

        // A) Token Al
        const token = await registerForPushNotificationsAsync();
        if (!token) {
          console.log("⚠️ Token alınamadı (İzin verilmedi veya Emülatör).");
          return;
        }

        // B) Konum İzni ve Verisi Al
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          console.log("⚠️ Konum izni verilmedi.");
          return;
        }

        const location = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = location.coords;

        // C) Supabase'e Kaydet (Upsert)
        const { error } = await supabase
          .from("user_profiles") // Tablo adını kontrol et
          .upsert(
            {
              expo_push_token: token,
              latitude: latitude,
              longitude: longitude,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "expo_push_token" },
          );

        if (error) {
          console.error("❌ Supabase Hatası:", error.message);
        } else {
          console.log("✅ Başarılı: Kullanıcı sisteme işlendi!");
        }
      } catch (err) {
        console.error("Sistem hatası:", err);
      }
    };

    configureUserSystem();
  }, [loaded, fontError]); // Loaded true olduğunda tetiklenir

  // Splash açıkken render etme
  if (!loaded && !fontError) {
    return null;
  }

  return <Slot />;
}

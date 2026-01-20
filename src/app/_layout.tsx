import { Slot } from "expo-router";
import "../../global.css";
import { useFonts } from "expo-font";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";

// 🔴 ÇOK ÖNEMLİ
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, fontError] = useFonts({
    "NovaSquare-Regular": require("../../assets/fonts/NovaSquare-Regular.ttf"),
  });

  useEffect(() => {
    const prepareApp = async () => {
      try {
        // ⛔ font daha yüklenmediyse bekle
        if (!loaded && !fontError) return;

        // ✅ Font yüklendi, splash'i gizle
        await SplashScreen.hideAsync();
      } catch (err: any) {
        console.error("Error hiding splash:", err);
      }
    };

    prepareApp();
  }, [loaded, fontError]);

  // Splash açıkken render etme
  if (!loaded && !fontError) {
    return null;
  }

  return <Slot />;
}

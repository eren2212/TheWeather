import { Slot } from "expo-router";
import "../../global.css";
import { useFonts } from "expo-font";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import { useLocationStore } from "@/store/locationStore";
import { getUserLocation } from "@/services/locationService";

// 🔴 ÇOK ÖNEMLİ
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, fontError] = useFonts({
    "NovaSquare-Regular": require("../../assets/fonts/NovaSquare-Regular.ttf"),
  });

  const { setLocation, setLoading, setError } = useLocationStore();

  useEffect(() => {
    const prepareApp = async () => {
      try {
        // ⛔ font daha yüklenmediyse bekle
        if (!loaded && !fontError) return;

        // 📍 konum al
        setLoading(true);
        const { latitude, longitude } = await getUserLocation();
        setLocation(latitude, longitude);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
        // ✅ HER ŞEY BİTTİKTEN SONRA
        await SplashScreen.hideAsync();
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

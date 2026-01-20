import { Platform } from "react-native";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import Constants from "expo-constants";

// Bildirim geldiğinde nasıl davranacağını belirle
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true, // ✅ Eksik olan bu
    shouldShowList: true, // ✅ Ve bu
  }),
});

// Fonksiyonun dönüş tipi Promise<string | undefined>
export async function registerForPushNotificationsAsync(): Promise<
  string | undefined
> {
  let token: string | undefined;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      alert("Hava durumu bildirimleri için izin vermen gerekiyor!");
      return undefined;
    }

    // Token oluşturma
    // Not: EAS Build kullanıyorsan projectId gerekebilir, Expo Go'da bazen otomatik alır.
    try {
      const projectId =
        Constants.expoConfig?.extra?.eas?.projectId ||
        Constants.easConfig?.projectId;

      const tokenData = await Notifications.getExpoPushTokenAsync({
        projectId: projectId,
      });
      token = tokenData.data;
      console.log("🔥 Push Token:", token);
    } catch (e) {
      console.error("Token alma hatası:", e);
    }
  } else {
    alert(
      "Fiziksel bir cihaz kullanmalısın. Simülatörde Push Bildirimi çalışmaz.",
    );
  }

  return token;
}

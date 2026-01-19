import { AppText } from "@/components/AppText";
import { Button, Text, View } from "react-native";
import LottieView from "lottie-react-native";
import { useRef } from "react";

export default function Index() {
  const animationRef = useRef<LottieView>(null);
  return (
    <View className="flex-1 items-center justify-center">
      {/* Lottie Animasyonu */}
      <LottieView
        autoPlay // Sayfa açılınca otomatik başlar
        loop // Sürekli tekrar eder (loading ikonları için ideal)
        ref={animationRef}
        style={{
          width: 150,
          height: 150,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: "#ccc",
        }}
        // Dosya yolunu require ile veriyoruz
        source={require("../../../../assets/animations/windy-icon.json")}
      />

      {/* İstersen butona basınca da tetikleyebilirsin */}
      <Button
        title="Baştan Oynat"
        onPress={() => animationRef.current?.play()}
      />
    </View>
  );
}

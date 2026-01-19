import { View } from "react-native";
import React from "react";
import { AppText } from "./AppText";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { weatherInterpreters } from "@/types/WeatherTypes";
import { LinearGradient } from "expo-linear-gradient";
import LottieView from "lottie-react-native";

export default function WeeklyWeather({
  weeklyWeatherData,
}: {
  weeklyWeatherData: any;
}) {
  const isToday = weeklyWeatherData.dayLabel === "Şimdi";

  if (!weeklyWeatherData) {
    return (
      <View className="flex flex-col items-center gap-3 absolute top-20 left-0 right-0">
        <LottieView
          source={require("../../assets/animations/loading.json")}
          autoPlay
          loop
          style={{ width: 200, height: 200 }}
        />
      </View>
    );
  }

  return (
    <View
      style={{
        width: isToday ? 70 : 65,
        height: 120,
        borderRadius: 60,
        overflow: "hidden",
      }}
    >
      <LinearGradient
        colors={
          isToday
            ? ["rgba(100, 80, 200, 0.8)", "rgba(60, 50, 150, 0.9)"]
            : ["rgba(50, 50, 100, 0.4)", "rgba(40, 40, 80, 0.5)"]
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{
          flex: 1,
          borderRadius: 60,
          borderWidth: 1,
          borderColor: "rgba(255, 255, 255, 0.15)",
          padding: 12,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Day Label */}
        <AppText className={`text-xs ${isToday ? "font-bold" : ""}`}>
          {weeklyWeatherData.dayLabel}
        </AppText>

        {/* Weather Icon */}
        <MaterialCommunityIcons
          name={weatherInterpreters[weeklyWeatherData.weatherCode].icon}
          size={28}
          color="white"
        />

        {/* Temperature */}
        <AppText className="text-lg font-medium">
          {weeklyWeatherData.temperature.toFixed(0)}°
        </AppText>
      </LinearGradient>
    </View>
  );
}

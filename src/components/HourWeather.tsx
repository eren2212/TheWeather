import { View } from "react-native";
import React from "react";
import { AppText } from "./AppText";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { weatherInterpreters } from "@/types/WeatherTypes";
import { LinearGradient } from "expo-linear-gradient";
import LottieView from "lottie-react-native";

export default function HourWeather({
  hourWeatherData,
}: {
  hourWeatherData: any;
}) {
  const isNow =
    hourWeatherData.hourLabel === "Şimdi" ||
    hourWeatherData.hourLabel === "Now";
  const hasPrecipitation = hourWeatherData.precipitation > 0;

  if (!hourWeatherData) {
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
        width: isNow ? 70 : 65,
        height: 120,
        borderRadius: 60,
        overflow: "hidden",
      }}
    >
      <LinearGradient
        colors={
          isNow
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
        {/* Time Label */}
        <AppText className={`text-xs ${isNow ? "font-bold" : ""}`}>
          {isNow
            ? hourWeatherData.hourLabel
            : hourWeatherData.hourLabel.slice(0, 2)}
        </AppText>

        {/* Precipitation */}
        {hasPrecipitation && (
          <AppText className="text-[10px] text-cyan-300 -mt-1">
            {hourWeatherData.precipitation.toFixed(0)}%
          </AppText>
        )}

        {/* Weather Icon */}
        <MaterialCommunityIcons
          name={weatherInterpreters[hourWeatherData.weatherCode].icon}
          size={28}
          color="white"
        />

        {/* Temperature */}
        <AppText className="text-lg font-medium">
          {hourWeatherData.temperature.toFixed(0)}°
        </AppText>
      </LinearGradient>
    </View>
  );
}

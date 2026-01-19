import { AppText } from "./AppText";
import { View } from "react-native";
import React, { useEffect, useState } from "react";
import { getPlaceNameFromCoords } from "../services/reverseGeocode";
import { weatherInterpreters } from "@/types/WeatherTypes";
import LottieView from "lottie-react-native";

export const HomeWeather = ({ weatherData }: any) => {
  const [placeName, setPlaceName] = useState<string | null>(null);

  useEffect(() => {
    if (!weatherData?.latitude || !weatherData?.longitude) return;

    const fetchPlace = async () => {
      try {
        const place = await getPlaceNameFromCoords(
          weatherData.latitude,
          weatherData.longitude,
        );

        setPlaceName(place?.city ?? "Bilinmeyen Konum");
      } catch (err) {
        console.log("Reverse geocode error:", err);
      }
    };

    fetchPlace();
  }, [weatherData?.latitude, weatherData?.longitude]);

  if (!weatherData || !weatherData.current) {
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

  const code = weatherData.current.weatherCode;

  if (typeof code !== "number") {
    return <AppText>Hava durumu alınamadı</AppText>;
  }

  const weatherInfo = weatherInterpreters[code];

  if (!weatherInfo) {
    return <AppText>Bilinmeyen hava durumu</AppText>;
  }

  return (
    <View className="flex flex-col items-center gap-3 absolute top-20 left-0 right-0">
      <AppText className="text-4xl">{placeName}</AppText>
      <AppText className="text-6xl">
        {weatherData.current.temperature.toFixed(0)}°
      </AppText>
      <AppText className="text-xl text-secondary">{weatherInfo.label}</AppText>
      <View className="flex flex-row items-center justify-between gap-2">
        <AppText className="text-xl ">
          Y:{weatherData.daily.maxTemp[0].toFixed(0)}°
        </AppText>
        <AppText className="text-xl ">
          D:{weatherData.daily.minTemp[0].toFixed(0)}°
        </AppText>
      </View>
    </View>
  );
};

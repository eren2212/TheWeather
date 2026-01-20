import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { AppText } from "./AppText";
import { SavedLocation } from "@/types/location.types";
import { fetchWeatherApi } from "openmeteo";
import COLORS from "@/theme/color";
import Fontisto from "@expo/vector-icons/Fontisto";
import LottieView from "lottie-react-native";
import {
  GestureHandlerRootView,
  Swipeable,
} from "react-native-gesture-handler";

interface LocationCardProps {
  location: SavedLocation;
  onDelete: (id: string) => void;
}

interface WeatherData {
  temperature: number;
  weatherCode: number;
}

export const LocationCard: React.FC<LocationCardProps> = ({
  location,
  onDelete,
}) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWeather();
  }, [location.coordinates]);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      const params = {
        latitude: location.coordinates.latitude,
        longitude: location.coordinates.longitude,
        current: ["temperature_2m", "weather_code"],
      };

      const responses = await fetchWeatherApi(
        "https://api.open-meteo.com/v1/forecast",
        params,
      );

      const response = responses[0];
      const current = response.current()!;

      setWeather({
        temperature: Math.round(current.variables(0)!.value()),
        weatherCode: current.variables(1)!.value(),
      });
    } catch (error) {
      console.error("Error fetching weather:", error);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherDescription = (code: number): string => {
    if (code === 0) return "Açık";
    if (code <= 3) return "Parçalı Bulutlu";
    if (code <= 48) return "Sisli";
    if (code <= 67) return "Yağmurlu";
    if (code <= 77) return "Karlı";
    if (code <= 82) return "Sağanak";
    return "Fırtınalı";
  };

  const weatherAnimations: { [key: string]: any } = {
    "Weather-sunny": require("../../assets/animations/Weather-sunny.json"),
    "Weather-partly-cloudy": require("../../assets/animations/Weather-partly-cloudy.json"),
    "Weather-thunder": require("../../assets/animations/Weather-thunder.json"),
    "rainy-icon": require("../../assets/animations/rainy-icon.json"),
    "Weather-snow": require("../../assets/animations/Weather-snow.json"),
    "Weather-windy": require("../../assets/animations/Weather-windy.json"),
    default: require("../../assets/animations/Weather-partly-cloudy.json"),
  };

  const getWeatherEmoji = (code: number): string => {
    if (code === 0) return "Weather-sunny";
    if (code <= 3) return "Weather-partly-cloudy";
    if (code <= 48) return "Weather-thunder";
    if (code <= 67) return "rainy-icon";
    if (code <= 77) return "Weather-snow";
    if (code <= 82) return "Weather-windy";
    return "default";
  };

  // Render delete action (shown when swiping left)
  const renderRightActions = (
    progress: Animated.AnimatedInterpolation<number>,
    dragX: Animated.AnimatedInterpolation<number>,
  ) => {
    const trans = dragX.interpolate({
      inputRange: [-100, 0],
      outputRange: [0, 100],
      extrapolate: "clamp",
    });

    return (
      <Animated.View
        style={{
          transform: [{ translateX: trans }],
          flex: 1,
          justifyContent: "center",
          alignItems: "flex-end",
          paddingRight: 30,
          backgroundColor: "#ef4444",
          borderRadius: 20,
        }}
      >
        <AppText className="text-white text-4xl">
          <Fontisto name="trash" size={24} color="black" />
        </AppText>
      </Animated.View>
    );
  };

  return (
    <Swipeable
      renderRightActions={renderRightActions}
      overshootRight={false}
      friction={2}
      rightThreshold={50} // Sola kaydırma için gereken minimum mesafe (px)
      leftThreshold={1000} // Sağa kaydırmayı devre dışı bırak
      onSwipeableOpen={(direction) => {
        if (direction === "right") {
          // Sola kaydırıldığında (right direction) direkt sil
          onDelete(location.id);
        }
      }}
    >
      <LinearGradient
        colors={[COLORS.linear1, COLORS.linear2]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8,
          borderRadius: 20,
          padding: 20,
        }}
      >
        {/* Location Name */}
        <View className="mb-3">
          <AppText className="text-white text-2xl font-bold">
            {location.provinceName}
          </AppText>
          {location.districtName && (
            <AppText className="text-white/80 text-lg mt-1">
              {location.districtName}
            </AppText>
          )}
        </View>

        {/* Weather Info */}
        {loading ? (
          <View className="flex-row items-center gap-2 mb-3">
            <ActivityIndicator size="small" color="#fff" />
            <AppText className="text-white/70">
              Hava durumu yükleniyor...
            </AppText>
          </View>
        ) : weather ? (
          <View className="flex-row items-center justify-between mb-3">
            <View className="flex-row items-center gap-3">
              <LottieView
                source={weatherAnimations[getWeatherEmoji(weather.weatherCode)]}
                autoPlay
                loop
                style={{ width: 50, height: 50 }}
              />
              <View>
                <AppText className="text-white text-4xl font-bold">
                  {weather.temperature}°
                </AppText>
                <AppText className="text-white/80 text-base">
                  {getWeatherDescription(weather.weatherCode)}
                </AppText>
              </View>
            </View>
          </View>
        ) : (
          <AppText className="text-white/60 mb-3">
            Hava durumu yüklenemedi
          </AppText>
        )}
      </LinearGradient>
    </Swipeable>
  );
};

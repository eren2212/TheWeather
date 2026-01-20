import { AppText } from "@/components/AppText";
import {
  View,
  ImageBackground,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { getWeatherData } from "@/services/api";
import { HomeWeather } from "@/components/HomeWeather";
import HourWeather from "@/components/HourWeather";
import WeeklyWeather from "@/components/WeeklyWeather";
import { getRemainingHoursOfToday } from "@/utils/utils";
import { BlurView } from "expo-blur";
import { getUserLocation } from "@/services/locationService";

export default function Index() {
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [weatherData, setWeatherData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"hourly" | "weekly">("hourly");

  // Get user's current GPS location on mount
  useEffect(() => {
    getUserLocation()
      .then((coords) => {
        setLatitude(coords.latitude);
        setLongitude(coords.longitude);
      })
      .catch((error) => {
        console.error("Error getting location:", error);
      });
  }, []);

  useEffect(() => {
    if (latitude && longitude) {
      getWeatherData(latitude, longitude).then((data) => {
        setWeatherData(data);
      });
    }
  }, [latitude, longitude]);

  const remainingHours = getRemainingHoursOfToday(weatherData?.hourly);

  // Prepare weekly data (next 7 days)
  const weeklyData = weatherData?.daily
    ? Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() + i);
        const dayNames = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
        const dayLabel = i === 0 ? "Şimdi" : dayNames[date.getDay()];

        return {
          dayLabel,
          weatherCode: weatherData.daily.weatherCode[i],
          temperature: weatherData.daily.maxTemp[i],
        };
      })
    : [];

  return (
    <View className="flex-1">
      <ImageBackground
        source={require("../../../../assets/images/arkaplan.png")}
        className="flex-1"
        resizeMode="cover"
      >
        <StatusBar style="light" />

        {/* Main Content */}
        <View className="flex-1 items-center justify-start mt-16 ">
          <HomeWeather weatherData={weatherData} />

          {/* House Image */}
          <View className="flex-1 items-center justify-center absolute bottom-36 ">
            <ImageBackground
              source={require("../../../../assets/images/ev.png")}
              className="items-center justify-center"
              style={{ width: 300, height: 300 }}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Forecast Section - Positioned at Bottom */}
        <View className="absolute bottom-0 w-full h-[350px] justify-center">
          {/* Glassmorphism Container */}
          <View
            style={{
              borderTopEndRadius: 70,
              borderTopStartRadius: 70,
              overflow: "hidden",
              backgroundColor: "rgba(30, 30, 60, 0.25)",
              borderWidth: 1,
              borderColor: "rgba(255, 255, 255, 0.1)",
              height: "100%",
            }}
          >
            <BlurView
              intensity={15}
              tint="dark"
              style={{ flex: 1, justifyContent: "space-evenly" }}
            >
              {/* Tab Headers */}
              <View className="flex flex-row justify-around items-center pt-4 pb-3 px-4 ">
                <TouchableOpacity
                  onPress={() => setActiveTab("hourly")}
                  className="flex-1 items-center py-1"
                >
                  <AppText
                    className={`text-xl ${
                      activeTab === "hourly"
                        ? "text-white font-semibold"
                        : "text-white/40"
                    }`}
                  >
                    Günlük
                  </AppText>
                </TouchableOpacity>
                <View className="w-px h-3 bg-white/15" />
                <TouchableOpacity
                  onPress={() => setActiveTab("weekly")}
                  className="flex-1 items-center py-1"
                >
                  <AppText
                    className={`text-xl ${
                      activeTab === "weekly"
                        ? "text-white font-semibold"
                        : "text-white/40"
                    }`}
                  >
                    Haftalık
                  </AppText>
                </TouchableOpacity>
              </View>

              {/* Tab Content */}
              <View className="pb-3 mb-20">
                {activeTab === "hourly" ? (
                  <FlatList
                    horizontal
                    data={remainingHours}
                    renderItem={({ item }) => (
                      <View className="px-1">
                        <HourWeather hourWeatherData={item} />
                      </View>
                    )}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 10 }}
                  />
                ) : (
                  <FlatList
                    horizontal
                    data={weeklyData}
                    renderItem={({ item }) => (
                      <View className="px-1">
                        <WeeklyWeather weeklyWeatherData={item} />
                      </View>
                    )}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 10 }}
                  />
                )}
              </View>
            </BlurView>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

import { AppText } from "@/components/AppText";
import { View, ImageBackground } from "react-native";
import { useLocationStore } from "@/store/locationStore";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { getWeatherData } from "@/services/api";
import { HomeWeather } from "@/components/HomeWeather";

export default function Index() {
  const { latitude, longitude } = useLocationStore();
  const [weatherData, setWeatherData] = useState<any>(null);
  console.log(weatherData);

  useEffect(() => {
    if (latitude && longitude) {
      getWeatherData(latitude, longitude).then((data) => {
        setWeatherData(data);
      });
    }
  }, [latitude, longitude]);

  return (
    <ImageBackground
      source={require("../../../../assets/images/arkaplan.png")}
      className="flex-1 items-center justify-center"
    >
      <HomeWeather weatherData={weatherData} />
      <ImageBackground
        source={require("../../../../assets/images/ev.png")}
        className=" items-center justify-center  "
        style={{ width: 400, height: 400 }}
      >
        <StatusBar style="light" />
      </ImageBackground>
    </ImageBackground>
  );
}

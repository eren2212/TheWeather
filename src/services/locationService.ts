import * as Location from "expo-location";

export const getUserLocation = async () => {
  // 1. İzin iste
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted") {
    throw new Error("Konum izni reddedildi");
  }

  // 2. Konumu al
  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
  };
};

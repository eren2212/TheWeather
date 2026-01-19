import * as Location from "expo-location";

export const getPlaceNameFromCoords = async (
  latitude: number,
  longitude: number,
) => {
  const places = await Location.reverseGeocodeAsync({
    latitude,
    longitude,
  });

  if (places.length === 0) return null;

  const place = places[0];

  return {
    city: place.city,
    district: place.district,
    region: place.region,
    country: place.country,
  };
};

// Bu kodları WMO standartlarına göre senin için Türkçeleştirdim kanka.
// İkon isimleri "MaterialCommunityIcons" kütüphanesine göredir.

export const weatherInterpreters: Record<
  number,
  { label: string; icon: string }
> = {
  0: { label: "Açık / Güneşli", icon: "weather-sunny" },
  1: { label: "Çoğunlukla Açık", icon: "weather-partly-cloudy" },
  2: { label: "Parçalı Bulutlu", icon: "weather-partly-cloudy" },
  3: { label: "Kapalı / Bulutlu", icon: "weather-cloudy" },
  45: { label: "Sisli", icon: "weather-fog" },
  48: { label: "Kırağı / Buzlu Sis", icon: "weather-fog" },
  51: { label: "Hafif Çiseleme", icon: "weather-rainy" },
  53: { label: "Çiseleme", icon: "weather-rainy" },
  55: { label: "Yoğun Çiseleme", icon: "weather-pouring" },
  56: { label: "Dondurucu Çiseleme", icon: "weather-snowy-rainy" },
  57: { label: "Yoğun Dondurucu Çiseleme", icon: "weather-snowy-rainy" },
  61: { label: "Hafif Yağmur", icon: "weather-rainy" },
  63: { label: "Orta Şiddetli Yağmur", icon: "weather-pouring" },
  65: { label: "Şiddetli Yağmur", icon: "weather-pouring" },
  66: { label: "Dondurucu Yağmur", icon: "weather-snowy-rainy" },
  67: { label: "Yoğun Dondurucu Yağmur", icon: "weather-snowy-rainy" },
  71: { label: "Hafif Kar Yağışı", icon: "weather-snowy" }, // Senin datada bu var!
  73: { label: "Orta Şiddetli Kar", icon: "weather-snowy" },
  75: { label: "Yoğun Kar Yağışı", icon: "weather-snowy-heavy" },
  77: { label: "Kar Taneleri", icon: "weather-snowy" }, // Senin datada bu da var!
  80: { label: "Hafif Sağanak", icon: "weather-rainy" },
  81: { label: "Orta Sağanak", icon: "weather-pouring" },
  82: { label: "Şiddetli Sağanak", icon: "weather-pouring" },
  85: { label: "Hafif Kar Sağanağı", icon: "weather-snowy" },
  86: { label: "Yoğun Kar Sağanağı", icon: "weather-snowy-heavy" },
  95: { label: "Fırtına", icon: "weather-lightning" },
  96: { label: "Dolu ile Karışık Fırtına", icon: "weather-lightning-rainy" },
  99: { label: "Şiddetli Dolu ve Fırtına", icon: "weather-lightning-rainy" },
};

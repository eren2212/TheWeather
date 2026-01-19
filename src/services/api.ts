import { fetchWeatherApi } from "openmeteo";

// Bu fonksiyonu dışarı açıyoruz (export) ki başka sayfalardan çağırabilelim.
// Ayrıca latitude ve longitude'u parametre olarak alıyoruz, böylece dinamik olur.
export const getWeatherData = async (latitude: number, longitude: number) => {
  const params = {
    latitude: latitude,
    longitude: longitude,
    // GÜNLÜK: İkon, En yüksek, En düşük sıcaklık, Gün doğumu/batımı
    daily: [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "sunrise",
      "sunset",
    ],
    // SAATLİK: Sıcaklık, İkon, Yağmur ihtimali (%), Nem
    hourly: [
      "temperature_2m",
      "weather_code",
      "precipitation_probability",
      "relative_humidity_2m",
    ],
    // ANLIK: Sıcaklık, Nem, Hissedilen, Gece/Gündüz, İkon, Rüzgar
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "weather_code",
      "wind_speed_10m",
    ],
  };

  const url = "https://api.open-meteo.com/v1/forecast";

  try {
    const responses = await fetchWeatherApi(url, params);

    // İlk lokasyonu alıyoruz
    const response = responses[0];

    if (!response) {
      console.error("API cevap vermedi.");
      return null;
    }

    const utcOffsetSeconds = response.utcOffsetSeconds();
    const current = response.current();
    const hourly = response.hourly();
    const daily = response.daily();

    // İşte şimdi burası çalışır! Çünkü artık bir fonksiyonun içindeyiz.
    if (!current || !hourly || !daily) {
      console.error("Hava durumu verisi eksik geldi!");
      return null;
    }

    // Veriyi işliyoruz
    const weatherData = {
      latitude: latitude,
      longitude: longitude,
      current: {
        time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
        temperature: current.variables(0)?.value(), // temperature_2m
        humidity: current.variables(1)?.value(), // relative_humidity_2m
        apparentTemp: current.variables(2)?.value(), // apparent_temperature
        isDay: current.variables(3)?.value(), // is_day
        weatherCode: current.variables(4)?.value(), // weather_code
        windSpeed: current.variables(5)?.value(), // wind_speed_10m
      },
      hourly: {
        time: Array.from(
          {
            length:
              (Number(hourly.timeEnd()) - Number(hourly.time())) /
              hourly.interval(),
          },
          (_, i) =>
            new Date(
              (Number(hourly.time()) +
                i * hourly.interval() +
                utcOffsetSeconds) *
                1000,
            ),
        ),
        temperature: hourly.variables(0)?.valuesArray(),
        weatherCode: hourly.variables(1)?.valuesArray(),
        precipProb: hourly.variables(2)?.valuesArray(),
        humidity: hourly.variables(3)?.valuesArray(),
      },
      daily: {
        time: Array.from(
          {
            length:
              (Number(daily.timeEnd()) - Number(daily.time())) /
              daily.interval(),
          },
          (_, i) =>
            new Date(
              (Number(daily.time()) + i * daily.interval() + utcOffsetSeconds) *
                1000,
            ),
        ),
        weatherCode: daily.variables(0)?.valuesArray(),
        maxTemp: daily.variables(1)?.valuesArray(),
        minTemp: daily.variables(2)?.valuesArray(),
        sunrise: daily.variables(3)?.valuesArray(),
        sunset: daily.variables(4)?.valuesArray(),
      },
    };

    // Konsol loglarını debugging için bırakabilirsin ama asıl olay veriyi return etmek
    console.log(
      `Anlık Sıcaklık Çekildi: ${weatherData.current.temperature?.toFixed(1)}°C`,
    );

    // Veriyi çağıran yere geri gönderiyoruz
    return weatherData;
  } catch (error) {
    console.error("Hava durumu çekilirken hata oluştu:", error);
    return null;
  }
};

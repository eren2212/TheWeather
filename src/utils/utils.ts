export const getRemainingHoursOfToday = (hourlyData: any) => {
  if (!hourlyData || !hourlyData.time) {
    return [];
  }
  // 1. Şu anki zamanı alıyoruz
  const now = new Date();

  // Bugünü "YYYY-MM-DD" formatında bir stringe çevirelim (Karşılaştırma için)
  // Örn: "Mon Jan 19 2026"
  const todayString = now.toDateString();

  const filteredHours = [];

  // 2. Saatler listesinde dönmeye başlıyoruz
  for (let i = 0; i < hourlyData.time.length; i++) {
    const timeStr = hourlyData.time[i];
    const itemDate = new Date(timeStr);

    // KONTROL 1: Saat şu andan önce mi? (Geçmiş saatleri atla)
    if (itemDate < now) {
      continue;
    }

    // KONTROL 2: Gün değişti mi? (Yarına geçtiysek DUR)
    // Eğer baktığımız saatin tarihi bugünün tarihine eşit değilse döngüyü kır.
    if (itemDate.toDateString() !== todayString) {
      break;
    }

    // 3. Şartlar sağlandıysa veriyi alıp listeye ekle
    // İlk saat için "Now" label'ı kullan
    const isFirstHour: boolean = filteredHours.length === 0;

    filteredHours.push({
      time: timeStr,
      // İlk saat için "Şimdi", diğerleri için saat gösterimi
      hourLabel: isFirstHour ? "Şimdi" : itemDate.getHours() + ":00",
      temperature: hourlyData.temperature[i],
      weatherCode: hourlyData.weatherCode[i],
      precipitation: hourlyData.precipitation?.[i] || 0,
    });
  }

  return filteredHours;
};

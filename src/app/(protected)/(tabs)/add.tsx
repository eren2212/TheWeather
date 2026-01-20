import { AppText } from "@/components/AppText";
import { Dropdown } from "@/components/Dropdown";
import { useLocationStore } from "@/store/locationStore";
import { fetchProvinces } from "@/services/turkiyeApiService";
import { Province } from "@/types/location.types";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  View,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome from "@expo/vector-icons/FontAwesome";

export default function Add() {
  const router = useRouter();
  const { addLocation, savedLocations } = useLocationStore();

  const [provinces, setProvinces] = useState<Province[]>([]);

  const [selectedProvinceId, setSelectedProvinceId] = useState<number | null>(
    null,
  );

  const [loadingProvinces, setLoadingProvinces] = useState(false);
  const [saving, setSaving] = useState(false);

  // Fetch provinces on mount
  useEffect(() => {
    loadProvinces();
  }, []);

  const loadProvinces = async () => {
    try {
      setLoadingProvinces(true);
      const data = await fetchProvinces();
      setProvinces(data);
    } catch (error) {
      Alert.alert(
        "Hata",
        error instanceof Error ? error.message : "İller yüklenemedi",
      );
    } finally {
      setLoadingProvinces(false);
    }
  };

  const handleSave = async () => {
    if (!selectedProvinceId) {
      Alert.alert("Uyarı", "Lütfen bir il seçin");
      return;
    }

    const selectedProvince = provinces.find((p) => p.id === selectedProvinceId);

    if (!selectedProvince) {
      Alert.alert("Hata", "Seçili il bulunamadı");
      return;
    }

    // Check for duplicates
    const isDuplicate = savedLocations.some(
      (loc) => loc.provinceId === selectedProvinceId,
    );

    if (isDuplicate) {
      Alert.alert("Uyarı", "Bu konum zaten eklenmiş");
      return;
    }

    try {
      setSaving(true);

      addLocation({
        provinceName: selectedProvince.name,
        provinceId: selectedProvince.id,
        coordinates: selectedProvince.coordinates,
      });

      Alert.alert("Başarılı", "Konum kaydedildi", [
        {
          text: "Tamam",
          onPress: () => router.push("/(protected)/(tabs)/list"),
        },
      ]);

      // Reset form
      setSelectedProvinceId(null);
    } catch (error) {
      Alert.alert(
        "Hata",
        error instanceof Error ? error.message : "Konum kaydedilemedi",
      );
    } finally {
      setSaving(false);
    }
  };

  const provinceItems = provinces.map((p) => ({
    label: p.name,
    value: p.id,
  }));

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]} className="bg-linear2/80">
      <ScrollView className="flex-1 px-6 pt-6">
        {/* Header */}
        <View className="mb-8">
          <AppText className="text-white text-3xl font-bold mb-2">
            Konum Ekle
          </AppText>
          <AppText className="text-white/70 text-base">
            Hava durumunu takip etmek için bir konum seçin
          </AppText>
        </View>

        {/* Province Dropdown */}
        <View className="mb-6">
          <AppText className="text-white text-lg font-semibold mb-3">
            İl Seçin
          </AppText>
          <Dropdown
            items={provinceItems}
            selectedValue={selectedProvinceId}
            onValueChange={(value) => setSelectedProvinceId(value as number)}
            placeholder="Bir il seçin"
            loading={loadingProvinces}
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity
          onPress={handleSave}
          disabled={!selectedProvinceId || saving}
          className={`py-4 rounded-2xl mb-8 ${
            !selectedProvinceId || saving ? "bg-gray-600/50" : "bg-purple-600"
          }`}
        >
          {saving ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <AppText className="text-white text-center text-lg font-bold">
              Konumu Kaydet
            </AppText>
          )}
        </TouchableOpacity>

        {/* Info Box */}
        <View className="bg-white/10 rounded-2xl p-4 mb-6 flex-row gap-1 items-center ">
          <FontAwesome name="lightbulb-o" size={24} color="white" />

          <AppText className="text-white/80 text-sm leading-6 p-2">
            İl seçtikten sonra ilçe seçebilir veya sadece il olarak
            kaydedebilirsiniz. Kaydettiğiniz konumlar için hava durumu bilgisi
            otomatik olarak gösterilecektir.
          </AppText>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

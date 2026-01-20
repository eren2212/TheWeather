import { AppText } from "@/components/AppText";
import { LocationCard } from "@/components/LocationCard";
import { useLocationStore } from "@/store/locationStore";
import { useRouter } from "expo-router";
import { View, FlatList, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

export default function List() {
  const router = useRouter();
  const { savedLocations, removeLocation } = useLocationStore();

  const handleDelete = (id: string) => {
    removeLocation(id);
  };

  const renderEmptyState = () => (
    <View className="flex-1 items-center justify-center px-8 ">
      <FontAwesome5 name="search-location" size={64} color="white" />
      <AppText className="text-white text-2xl font-bold mb-3 text-center mt-4">
        Henüz Konum Eklenmedi
      </AppText>
      <AppText className="text-white/70 text-base mb-8 text-center">
        Hava durumunu takip etmek için konum ekleyin
      </AppText>
      <TouchableOpacity
        onPress={() => router.push("/(protected)/(tabs)/add")}
        className="bg-purple-600 px-8 py-4 rounded-2xl"
      >
        <AppText className="text-white text-lg font-bold">Konum Ekle</AppText>
      </TouchableOpacity>
    </View>
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }} className="bg-linear2/80">
        <View className="flex-1 px-6 pt-6">
          {/* Header */}
          <View className="mb-6">
            <AppText className="text-white text-3xl font-bold mb-2">
              Kayıtlı Konumlar
            </AppText>
            <AppText className="text-white/70 text-base">
              {savedLocations.length} konum kayıtlı
            </AppText>
          </View>

          {/* Location List */}
          <FlatList
            data={savedLocations}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View className="mb-4 rounded-3xl ">
                <LocationCard location={item} onDelete={handleDelete} />
              </View>
            )}
            ListEmptyComponent={renderEmptyState}
            contentContainerStyle={
              savedLocations.length === 0 ? { flex: 1 } : { paddingBottom: 20 }
            }
            showsVerticalScrollIndicator={false}
          />
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

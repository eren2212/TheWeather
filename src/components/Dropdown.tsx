import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { AppText } from "./AppText";

interface DropdownItem {
  label: string;
  value: string | number;
}

interface DropdownProps {
  items: DropdownItem[];
  selectedValue: string | number | null;
  onValueChange: (value: string | number) => void;
  placeholder: string;
  loading?: boolean;
  disabled?: boolean;
}

export const Dropdown: React.FC<DropdownProps> = ({
  items,
  selectedValue,
  onValueChange,
  placeholder,
  loading = false,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedItem = items.find((item) => item.value === selectedValue);

  const handleSelect = (value: string | number) => {
    onValueChange(value);
    setIsOpen(false);
  };

  return (
    <View className="w-full">
      {/* Dropdown Button */}
      <TouchableOpacity
        onPress={() => !disabled && !loading && setIsOpen(true)}
        disabled={disabled || loading}
        className={`w-full px-4 py-4 rounded-2xl border-2 ${
          disabled
            ? "bg-gray-700/30 border-gray-600"
            : "bg-white/10 border-white/20"
        }`}
      >
        <View className="flex-row items-center justify-between">
          {loading ? (
            <View className="flex-row items-center gap-2">
              <ActivityIndicator size="small" color="#fff" />
              <AppText className="text-white/60">Yükleniyor...</AppText>
            </View>
          ) : (
            <AppText
              className={`${
                selectedItem ? "text-white" : "text-white/60"
              } text-base`}
            >
              {selectedItem ? selectedItem.label : placeholder}
            </AppText>
          )}
          <AppText className="text-white/60 text-xl">▼</AppText>
        </View>
      </TouchableOpacity>

      {/* Modal with List */}
      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setIsOpen(false)}
          className="flex-1 bg-black/70 justify-center items-center"
        >
          <View className="w-4/5 max-h-96 bg-gray-900 rounded-3xl overflow-hidden border-2 border-white/20">
            {/* Header */}
            <View className="px-6 py-4 bg-white/10 border-b border-white/10">
              <AppText className="text-white text-lg font-semibold">
                {placeholder}
              </AppText>
            </View>

            {/* List */}
            <FlatList
              data={items}
              keyExtractor={(item) => item.value.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleSelect(item.value)}
                  className={`px-6 py-4 border-b border-white/5 ${
                    item.value === selectedValue
                      ? "bg-linear2/30"
                      : "bg-transparent"
                  }`}
                >
                  <AppText
                    className={`${
                      item.value === selectedValue
                        ? "text-white font-semibold"
                        : "text-white"
                    } text-base`}
                  >
                    {item.label}
                  </AppText>
                </TouchableOpacity>
              )}
              ListEmptyComponent={
                <View className="px-6 py-8">
                  <AppText className="text-white/60 text-center">
                    Seçenek bulunamadı
                  </AppText>
                </View>
              }
            />

            {/* Close Button */}
            <TouchableOpacity
              onPress={() => setIsOpen(false)}
              className="px-6 py-4 bg-white/5 border-t border-white/10"
            >
              <AppText className="text-white text-center font-semibold">
                Kapat
              </AppText>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

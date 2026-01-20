import { useColorScheme } from "react-native";
import {
  NativeTabs,
  Icon,
  Label,
  VectorIcon,
} from "expo-router/unstable-native-tabs";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

export default function TabLayout() {
  const scheme = useColorScheme(); // "dark" | "light" | null

  const tabColor = scheme === "dark" ? "white" : "black";

  return (
    <NativeTabs
      labelStyle={{
        color: tabColor,
      }}
      tintColor={tabColor}
    >
      <NativeTabs.Trigger name="index">
        <Label hidden />
        <Icon
          src={
            <VectorIcon
              family={MaterialCommunityIcons}
              name="map-marker-radius-outline"
            />
          }
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="add">
        <Label hidden />
        <Icon
          sf={{ default: "plus.circle", selected: "plus.circle.fill" }}
          drawable="custom_add_drawable"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="list">
        <Label hidden />
        <Icon
          sf={{ default: "list.bullet", selected: "list.bullet" }}
          drawable="custom_list_drawable"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

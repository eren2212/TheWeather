import { DynamicColorIOS } from "react-native";
import {
  NativeTabs,
  Icon,
  Label,
  VectorIcon,
} from "expo-router/unstable-native-tabs";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

export default function TabLayout() {
  return (
    <NativeTabs
      labelStyle={{
        // For the text color
        color: DynamicColorIOS({
          dark: "white",
          light: "black",
        }),
      }}
      tintColor={DynamicColorIOS({
        dark: "white",
        light: "black",
      })}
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

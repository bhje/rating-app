import { NativeTabs } from "expo-router/native-tabs";

export default function TabLayout() {
  return (
    <NativeTabs
      tintColor="#a1c1d1"
      backgroundColor="#e2eeee"
      indicatorColor="rgba(161, 193, 209, 0.2)"
      rippleColor="rgba(161, 193, 209, 0.3)"
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: "house", selected: "house.fill" }}
          md="home"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="about">
        <NativeTabs.Trigger.Label>About</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: "info.circle", selected: "info.circle.fill" }}
          md="info"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

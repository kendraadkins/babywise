import { NativeTabs } from 'expo-router/native-tabs';

import { Palette } from '@/constants/theme';

export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={Palette.white}
      tintColor={Palette.rose}
      iconColor={{ default: Palette.mauve, selected: Palette.rose }}
      indicatorColor={Palette.pink}
      labelStyle={{ default: { color: Palette.mauve }, selected: { color: Palette.roseDark } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Checklist</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/checklist.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="budget">
        <NativeTabs.Trigger.Label>Budget</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/budget.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

import { ScrollView, Switch } from "react-native";

import Screen from "../components/Screen";
import ScreenHeader from "../components/ScreenHeader";
import OptionPicker from "../components/settings/OptionPicker";
import SettingSection from "../components/settings/SettingSection";
import ThemePicker from "../components/settings/ThemePicker";
import { NUMERALS, TEXT_SIZES } from "../constants/settings";
import { SETTINGS_STRINGS } from "../constants/strings";
import { useSettings } from "../context/SettingsContext";
import createResponsiveStyles from "../utils/createResponsiveStyles";

const getOptions = (values, labels) =>
  Object.keys(values).map((value) => ({ value, label: labels[value] }));

const SettingsScreen = () => {
  const styles = useStyles();
  const { settings, updateSetting, colors } = useSettings();

  return (
    <Screen>
      <ScreenHeader title={SETTINGS_STRINGS.title} />
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        <SettingSection title={SETTINGS_STRINGS.theme}>
          <ThemePicker
            selectedTheme={settings.theme}
            onSelect={(theme) => updateSetting("theme", theme)}
          />
        </SettingSection>

        <SettingSection title={SETTINGS_STRINGS.numerals}>
          <OptionPicker
            options={getOptions(NUMERALS, SETTINGS_STRINGS.numeralOptions)}
            selectedValue={settings.numerals}
            onSelect={(numerals) => updateSetting("numerals", numerals)}
          />
        </SettingSection>

        <SettingSection
          title={SETTINGS_STRINGS.textSize}
          description={SETTINGS_STRINGS.textSizeDescription}
        >
          <OptionPicker
            options={getOptions(TEXT_SIZES, SETTINGS_STRINGS.textSizeOptions)}
            selectedValue={settings.textSize}
            onSelect={(textSize) => updateSetting("textSize", textSize)}
          />
        </SettingSection>

        <SettingSection
          title={SETTINGS_STRINGS.savePhotos}
          description={SETTINGS_STRINGS.savePhotosDescription}
        >
          <Switch
            style={styles.switch}
            value={settings.savePhotos}
            onValueChange={(isOn) => updateSetting("savePhotos", isOn)}
            trackColor={{ true: colors.primary }}
            accessibilityLabel={SETTINGS_STRINGS.savePhotos}
          />
        </SettingSection>
      </ScrollView>
    </Screen>
  );
};

const useStyles = createResponsiveStyles(() => ({
  list: {
    width: "94%",
  },
  switch: {
    alignSelf: "flex-end",
  },
}));

export default SettingsScreen;

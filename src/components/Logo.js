import { Image } from "react-native";

import { useSettings } from "../context/SettingsContext";

/** The app's logo, in the version that suits the current theme. */
const Logo = ({ style }) => {
  const { colors } = useSettings();

  return <Image source={colors.logo} style={style} />;
};

export default Logo;

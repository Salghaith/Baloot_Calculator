import { View } from "react-native";

import MenuButton from "../components/home/MenuButton";
import Logo from "../components/Logo";
import Screen from "../components/Screen";
import { HOME_STRINGS } from "../constants/strings";
import { ROUTES } from "../navigation/routes";
import createResponsiveStyles from "../utils/createResponsiveStyles";

const HomeScreen = ({ navigation }) => {
  const styles = useStyles();

  return (
    <Screen>
      <Logo style={styles.logo} />

      <View style={styles.menu}>
        <MenuButton
          title={HOME_STRINGS.startGame}
          onPress={() => navigation.navigate(ROUTES.CALCULATOR)}
        />
        <MenuButton
          title={HOME_STRINGS.draw}
          onPress={() => navigation.navigate(ROUTES.DRAW)}
        />
        <MenuButton
          title={HOME_STRINGS.history}
          onPress={() => navigation.navigate(ROUTES.HISTORY)}
        />
        <MenuButton
          title={HOME_STRINGS.settings}
          onPress={() => navigation.navigate(ROUTES.SETTINGS)}
        />
      </View>
    </Screen>
  );
};

const useStyles = createResponsiveStyles(({ s }) => ({
  logo: {
    width: s(246),
    height: s(185),
    marginTop: s(80),
  },
  menu: {
    marginTop: s(150),
  },
}));

export default HomeScreen;

import { Image, StatusBar, Text, View } from "react-native";

import MenuButton from "../components/home/MenuButton";
import Screen from "../components/Screen";
import { HOME_STRINGS } from "../constants/strings";
import { COLORS, FONTS } from "../constants/theme";
import { ROUTES } from "../navigation/routes";
import createResponsiveStyles from "../utils/createResponsiveStyles";
import { showComingSoon } from "../utils/dialogs";

const HomeScreen = ({ navigation }) => {
  const styles = useStyles();

  return (
    <Screen>
      <StatusBar />
      <Image
        source={require("../../assets/aoun-logo.png")}
        style={styles.logo}
      />

      {/* Blank title: it only reserves space between the logo and the menu. */}
      <Text style={styles.title}> </Text>

      <View style={styles.menu}>
        <MenuButton
          title={HOME_STRINGS.startGame}
          onPress={() => navigation.navigate(ROUTES.CALCULATOR)}
        />
        <MenuButton title={HOME_STRINGS.dealer} onPress={showComingSoon} />
        <MenuButton title={HOME_STRINGS.history} onPress={showComingSoon} />
      </View>
    </Screen>
  );
};

const useStyles = createResponsiveStyles((s) => ({
  logo: {
    width: s(246),
    height: s(185),
    marginTop: s(80),
  },
  title: {
    fontFamily: FONTS.tajawalBold,
    fontSize: s(36),
    lineHeight: s(45),
    color: COLORS.primary,
    marginTop: s(34),
  },
  menu: {
    marginTop: s(110),
  },
}));

export default HomeScreen;

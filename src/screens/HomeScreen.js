import {
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import MenuButton from "../components/home/MenuButton";
import { HOME_STRINGS } from "../constants/strings";
import { COLORS, FONTS } from "../constants/theme";
import { ROUTES } from "../navigation/routes";
import { showComingSoon } from "../utils/dialogs";

const HomeScreen = ({ navigation }) => (
  <SafeAreaView style={styles.container}>
    <StatusBar />
    <Image source={require("../../assets/aoun-logo.png")} style={styles.logo} />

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
  </SafeAreaView>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    flex: 1,
    alignItems: "center",
  },
  logo: {
    width: 246,
    height: 185,
    marginTop: 80,
  },
  title: {
    fontFamily: FONTS.tajawalBold,
    fontSize: 36,
    lineHeight: 45,
    color: COLORS.primary,
    marginTop: 34,
  },
  menu: {
    marginTop: 110,
  },
});

export default HomeScreen;

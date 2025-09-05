import React from "react";
import {
  Text,
  StyleSheet,
  View,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Image,
  Alert,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const HomeScreen = ({ navigation }) => {
  let iconsSize = 40;
  let iconsColor = "#4A9292";
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar />
      {/* <View>
        <View style={{ flexDirection: "row" }}>
          <MaterialCommunityIcons
            name="cards-spade"
            size={iconsSize}
            color={iconsColor}
          />
          <MaterialCommunityIcons
            name="cards-diamond-outline"
            size={iconsSize}
            color={iconsColor}
          />
        </View>
        <View style={{ flexDirection: "row" }}>
          <MaterialCommunityIcons
            name="cards-club-outline"
            size={iconsSize}
            color={iconsColor}
          />
          <MaterialCommunityIcons
            name="cards-heart"
            size={iconsSize}
            color={iconsColor}
          />
        </View>
      </View> */}
      <Image
        source={require("../../assets/aoun-logo.png")}
        style={styles.logo}
      />

      <Text style={[styles.textStyle, styles.title]}> </Text>

      <View style={[styles.buttonsContainer, { marginTop: 110 }]}>
        <TouchableOpacity
          style={[styles.button]}
          onPress={() => navigation.navigate("Calculator")}
        >
          <Text style={[styles.buttonText, styles.textStyle]}>بداية صكة</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button]}
          onPress={() => Alert.alert("قريبا", "هذه الميزة ستتوفر قريبا")}
        >
          <Text style={[styles.buttonText, styles.textStyle]}>دق الولد</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button]}
          onPress={() => Alert.alert("قريبا", "هذه الميزة ستتوفر قريبا")}
        >
          <Text style={[styles.buttonText, styles.textStyle]}>السجل</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
    alignItems: "center",
  },
  logo: {
    width: 246,
    height: 185,
    marginTop: 80,
  },
  textStyle: { fontFamily: "Tajawal_700Bold", lineHeight: 45 },
  title: { fontSize: 36, color: "#4A9292", marginTop: 34 },
  buttonsContainer: {
    // padding: 30,
    // backgroundColor: "#F2F7F7",
    // borderRadius: 10,
    // shadowColor: "#000",
    // shadowOffset: { width: 0, height: 5 },
    // shadowOpacity: 0.3,
    // shadowRadius: 10,
    // elevation: 5,
  },
  button: {
    width: 330,
    height: 41,
    backgroundColor: "#4A9292",
    borderRadius: 8,
    alignItems: "center",
    marginTop: 25,
  },
  buttonText: {
    fontSize: 24,
    color: "white",
  },
});

export default HomeScreen;

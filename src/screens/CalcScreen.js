import React, { useState, useRef, useEffect } from "react";
import {
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  Image,
  StyleSheet,
  TextInput,
  FlatList,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Pressable,
  Platform,
} from "react-native";
import { EvilIcons } from "@expo/vector-icons";
import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CalcScreen = () => {
  const flatListRef = useRef(null);
  const [team1Input, setTeam1Input] = useState(0);
  const [team2Input, setTeam2Input] = useState(0);
  const saveDataToStorage = async (newData) => {
    try {
      await AsyncStorage.setItem("storedData", JSON.stringify(newData)); // Save as JSON
    } catch (error) {
      console.log("Error saving data:", error);
    }
  };
  const loadStoredData = async () => {
    try {
      const storedData = await AsyncStorage.getItem("storedData");
      if (storedData) {
        const parsedData = JSON.parse(storedData);
        setData(parsedData);

        // Get totals from the last item
        if (parsedData.length > 0) {
          setTotalTeam1(parsedData[parsedData.length - 1].total1 || 0);
          setTotalTeam2(parsedData[parsedData.length - 1].total2 || 0);
        }
      }
    } catch (error) {
      console.log("Error loading data:", error);
    }
  };

  // Run `loadStoredData` only once when the app starts
  useEffect(() => {
    loadStoredData();
  }, []);
  const newGame = () => {
    Alert.alert("صكة جديدة؟", "", [
      { text: "إلغاء", style: "cancel" },
      { text: "تأكيد", onPress: newGameConfirmed, style: "destructive" },
    ]);
  };
  const newGameConfirmed = async () => {
    try {
      // Clear state
      setTeam1Input(0);
      setTeam2Input(0);
      setTotalTeam1(0);
      setTotalTeam2(0);
      setData([]);

      // Clear AsyncStorage
      await AsyncStorage.removeItem("storedData");

      console.log("New game started, storage cleared!");
    } catch (error) {
      console.log("Error clearing storage:", error);
    }
  };
  const convertToEnglishNumbers = (str) => {
    return str.replace(/[\u0660-\u0669]/g, (c) => {
      return String(c.charCodeAt(0) - 0x0660);
    });
  };

  const undoEntry = () => {
    if (data.length === 0) return;
    Alert.alert("تراجع؟", "", [
      { text: "إلغاء", style: "cancel" },
      { text: "تأكيد", onPress: undoConfirmed, style: "destructive" },
    ]);
  };
  const undoConfirmed = () => {
    const lastItem = data[data.length - 1];
    const updatedData = data.slice(0, -1); // Remove last item
    setData(updatedData);
    saveDataToStorage(updatedData);
    setTotalTeam1(totalTeam1 - lastItem.team1);
    setTotalTeam2(totalTeam2 - lastItem.team2);
    Keyboard.dismiss();
  };

  const addNewEntry = (team1 = 0, team2 = 0) => {
    if (team1 == 0 && team2 == 0) return;
    setTeam1Input(0);
    setTeam2Input(0);

    const newItem = {
      id: data.length + 1,
      team1,
      team2,
      total1: totalTeam1 + team1,
      total2: totalTeam2 + team2,
    };

    const updatedData = [...data, newItem];
    setData(updatedData);
    saveDataToStorage(updatedData);
    setTotalTeam1(totalTeam1 + team1);
    setTotalTeam2(totalTeam2 + team2);
    Keyboard.dismiss();
    if (
      (newItem.total1 >= 152 || newItem.total2 >= 152) &&
      newItem.total1 !== newItem.total2
    ) {
      let winner = "";
      newItem.total1 > newItem.total2
        ? (winner = "لــــــــنا")
        : (winner = "لـهـــم");
      return Alert.alert(
        ` الف مبروك الفوز ${winner}`,
        "هل تريد بدأ صكة جديدة؟",
        [
          { text: "لا", style: "cancel" },
          { text: "نعم", onPress: newGameConfirmed, style: "destructive" },
        ]
      );
    }

    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 0);
  };
  const [totalTeam1, setTotalTeam1] = useState(0);
  const [totalTeam2, setTotalTeam2] = useState(0);
  const [data, setData] = useState([]);
  const renderItem = (item) => (
    <View
      style={{
        marginBottom: 5,
        flexDirection: "row",
        justifyContent: "space-around",
      }}
    >
      <View style={styles.teamResults}>
        <Text style={styles.resultNumber}>{item.team1}</Text>
        {item.id != 1 && (
          <>
            <View style={styles.horizontalLine} />
            <Text style={styles.resultNumber}>{item.total1}</Text>
          </>
        )}
      </View>
      <View style={styles.teamResults}>
        <Text style={styles.resultNumber}>{item.team2}</Text>
        {item.id != 1 && (
          <>
            <View style={styles.horizontalLine} />
            <Text style={styles.resultNumber}>{item.total2}</Text>
          </>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.undoButton}
          onPress={() => undoEntry()}
        >
          <EvilIcons
            name="undo"
            size={30}
            style={{}}
          />
          <Text style={[styles.headerText, {}]}>تراجع</Text>
        </TouchableOpacity>
        <Image
          source={require("../../assets/aoun-logo.png")}
          style={styles.logo}
        />
        <TouchableOpacity
          style={styles.NewGameButton}
          onPress={() => newGame()}
        >
          <Text style={[styles.headerText, { marginTop: 4 }]}>صكة جديدة</Text>
          <Feather
            name="plus-square"
            size={27}
            style={{ marginLeft: 5 }}
          />
        </TouchableOpacity>
      </View>

      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.scoringContainer}>
          <View style={styles.teamNames}>
            <View style={{ flexDirection: "row" }}>
              <View style={styles.nameContainer}>
                <Text style={[styles.headerText]}>لــــــــنا</Text>
              </View>
              <View style={[styles.nameContainer, { marginLeft: 8 }]}>
                <Text style={[styles.scoreText]}>{totalTeam1}</Text>
              </View>
            </View>
            <View style={{ flexDirection: "row" }}>
              <View style={styles.nameContainer}>
                <Text style={[styles.scoreText]}>{totalTeam2}</Text>
              </View>
              <View style={[styles.nameContainer, { marginLeft: 8 }]}>
                <Text style={[styles.headerText]}>لـهـــم</Text>
              </View>
            </View>
          </View>

          <View style={styles.quickScoringTabsContainer}>
            <View style={styles.team}>
              <TouchableOpacity
                style={styles.quickScoringTabs}
                onPress={() => addNewEntry(16)}
              >
                <Text style={styles.numbersText}>+16</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.quickScoringTabs, { marginTop: 8 }]}
                onPress={() => addNewEntry(26)}
              >
                <Text style={styles.numbersText}>+26</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.team}>
              <TouchableOpacity
                style={styles.quickScoringTabs}
                onPress={() => addNewEntry(0, 16)}
              >
                <Text style={styles.numbersText}>+16</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.quickScoringTabs, { marginTop: 8 }]}
                onPress={() => addNewEntry(0, 26)}
              >
                <Text style={styles.numbersText}>+26</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputFieldsContainer}>
            <TextInput
              style={[styles.inputField, styles.leftInput]}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="numeric"
              maxLength={3}
              value={team1Input !== 0 ? String(team1Input) : ""}
              onChangeText={(text) => {
                const englishText = convertToEnglishNumbers(text);
                const numericValue = Number(englishText);
                setTeam1Input(!isNaN(numericValue) ? numericValue : 0);
              }}
            />
            <TextInput
              style={[styles.inputField, styles.rightInput]}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="numeric"
              maxLength={3}
              value={team2Input !== 0 ? String(team2Input) : ""}
              onChangeText={(text) => {
                const englishText = convertToEnglishNumbers(text);
                const numericValue = Number(englishText);
                setTeam2Input(!isNaN(numericValue) ? numericValue : 0);
              }}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
      <TouchableOpacity
        style={styles.submitButton}
        onPress={() => addNewEntry(team1Input, team2Input)}
      >
        <Text style={styles.submitText}>قيد</Text>
      </TouchableOpacity>

      <View style={styles.resultsBoard}>
        <View style={styles.resultsContainer}>
          <FlatList
            ref={flatListRef}
            style={{ width: "100%", flex: 1 }}
            data={data}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => renderItem(item)}
            onContentSizeChange={() =>
              flatListRef.current?.scrollToEnd({ animated: true })
            }
          />
        </View>
        <View style={styles.resultLine} />
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: "white",
    flex: 1,
  },
  header: { flexDirection: "row", marginTop: 8, alignItems: "center" },
  undoButton: {
    height: 30,
    flexDirection: "row",
    alignItems: "center",
  },
  NewGameButton: {
    marginLeft: "10%",
    flexDirection: "row",
    borderColor: "red",
    height: 35,
    alignItems: "center",
  },
  logo: {
    height: 70,
    width: 77,
    marginLeft: "22%",
  },
  headerText: {
    fontFamily: "Tajawal_500Medium",
    fontSize: 18,
  },
  scoreText: {
    fontFamily: "Tajawal_500Medium",
    fontSize: 23,
  },
  scoringContainer: {
    width: "94%",
    marginTop: 30,
    borderRadius: 17,
    backgroundColor: "#F2F7F7",
  },
  teamNames: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 8,
  },
  nameContainer: {
    height: 75,
    width: 75,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
    borderRadius: 8,
  },
  quickScoringTabsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
  },
  quickScoringTabs: {
    alignItems: "center",
    justifyContent: "center",
    width: 88,
    height: 41,
    backgroundColor: "#4A9292",
    marginHorizontal: 8,
    borderRadius: 8,
  },
  numbersText: {
    fontFamily: "Changa_400Regular",
    fontSize: 18,
    color: "white",
  },
  inputFieldsContainer: {
    marginHorizontal: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 23,
    marginBottom: 8,
  },
  inputField: {
    width: 129,
    height: 56,
    backgroundColor: "white",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    textAlign: "center",
    fontFamily: "Tajawal_500Medium",
    fontSize: 23,
  },
  leftInput: {
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 8,
  },
  rightInput: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 16,
  },
  submitButton: {
    width: 304,
    height: 41,
    backgroundColor: "#4A9292",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    marginTop: 20,
  },
  submitText: {
    color: "white",
    fontFamily: "Tajawal_700Bold",
    fontSize: 24,
    lineHeight: 45,
  },
  resultsBoard: {
    width: "90%",
    height: "44%",
    backgroundColor: "#F2F7F7",
    borderRadius: 17,
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "center",
  },
  resultLine: {
    height: "94%",
    width: 3,
    backgroundColor: "#4A9292",
    marginVertical: 10,
    borderRadius: 20,
    position: "absolute",
  },
  resultsContainer: {
    width: "100%",
    alignItems: "center",
  },
  teamResults: { alignItems: "center", minWidth: 50 },
  resultNumber: {
    fontSize: 24,
    fontFamily: "Changa_400Regular",
    color: "#4A9292",
  },
  horizontalLine: {
    width: 50,
    height: 1,
    backgroundColor: "#4A9292",
  },
});

export default CalcScreen;

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Image, TouchableOpacity, View } from "react-native";

import { CALCULATOR_STRINGS } from "../../constants/strings";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

/** The photo taken during the game, cropped to a square, with an x to remove it. */
const GamePhoto = ({ uri, onRemove }) => {
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <Image source={{ uri }} style={styles.photo} />
      <TouchableOpacity
        style={styles.removeButton}
        onPress={onRemove}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={CALCULATOR_STRINGS.removePhoto}
      >
        <MaterialCommunityIcons name="close-thick" style={styles.removeIcon} />
      </TouchableOpacity>
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s }) => ({
  container: {
    width: s(188),
    height: s(188),
  },
  photo: {
    width: "100%",
    height: "100%",
    borderRadius: s(8),
  },
  removeButton: {
    position: "absolute",
    top: s(4),
    right: s(4),
    width: s(26),
    height: s(26),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: s(13),
    backgroundColor: "rgba(0, 0, 0, 0.65)",
  },
  removeIcon: {
    fontSize: s(17),
    color: "white",
  },
}));

export default GamePhoto;

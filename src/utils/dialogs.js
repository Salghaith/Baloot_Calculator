import { Alert } from "react-native";

import { DIALOG_STRINGS, HOME_STRINGS, TEAM_NAMES } from "../constants/strings";

const showConfirmation = ({
  title,
  message = "",
  cancelText = DIALOG_STRINGS.cancel,
  confirmText = DIALOG_STRINGS.confirm,
  onConfirm,
}) =>
  Alert.alert(title, message, [
    { text: cancelText, style: "cancel" },
    { text: confirmText, onPress: onConfirm, style: "destructive" },
  ]);

export const confirmNewGame = (onConfirm) =>
  showConfirmation({ title: DIALOG_STRINGS.newGameTitle, onConfirm });

export const confirmUndo = (onConfirm) =>
  showConfirmation({ title: DIALOG_STRINGS.undoTitle, onConfirm });

/** Announces the winner ("team1" or "team2") and offers to start a new game. */
export const announceWinner = (winner, onNewGame) =>
  showConfirmation({
    title: DIALOG_STRINGS.winTitle(TEAM_NAMES[winner]),
    message: DIALOG_STRINGS.winMessage,
    cancelText: DIALOG_STRINGS.no,
    confirmText: DIALOG_STRINGS.yes,
    onConfirm: onNewGame,
  });

export const showComingSoon = () =>
  Alert.alert(HOME_STRINGS.comingSoonTitle, HOME_STRINGS.comingSoonMessage);

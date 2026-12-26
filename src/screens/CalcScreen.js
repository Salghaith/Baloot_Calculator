import { useRef, useState } from "react";
import { Keyboard } from "react-native";

import Screen from "../components/Screen";
import CalculatorHeader from "../components/calculator/CalculatorHeader";
import ResultsBoard from "../components/calculator/ResultsBoard";
import ScoringPanel from "../components/calculator/ScoringPanel";
import SubmitButton from "../components/calculator/SubmitButton";
import useGame from "../hooks/useGame";
import useGamePhoto from "../hooks/useGamePhoto";
import { announceWinner, confirmNewGame, confirmUndo } from "../utils/dialogs";
import { getWinner } from "../utils/scoring";

const CalcScreen = () => {
  const listRef = useRef(null);
  const [team1Input, setTeam1Input] = useState(0);
  const [team2Input, setTeam2Input] = useState(0);
  const { rounds, totals, addRound, undoLastRound, resetGame } = useGame();
  const { photoUri, takePhoto, removePhoto } = useGamePhoto();

  const clearInputs = () => {
    setTeam1Input(0);
    setTeam2Input(0);
  };

  const startNewGame = () => {
    clearInputs();
    removePhoto();
    resetGame();
  };

  const handleAddScore = (team1, team2) => {
    if (team1 === 0 && team2 === 0) return;

    clearInputs();
    const round = addRound(team1, team2);
    Keyboard.dismiss();

    const winner = getWinner(round);
    if (winner) {
      announceWinner(winner, startNewGame);
      return;
    }

    // Wait for the new round to render before scrolling to it.
    setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 0);
  };

  const handleUndo = () => {
    if (rounds.length === 0) return;

    confirmUndo(() => {
      undoLastRound();
      Keyboard.dismiss();
    });
  };

  return (
    <Screen>
      <CalculatorHeader
        onUndo={handleUndo}
        onNewGame={() => confirmNewGame(startNewGame)}
      />
      <ScoringPanel
        totals={totals}
        team1Input={team1Input}
        team2Input={team2Input}
        onChangeTeam1Input={setTeam1Input}
        onChangeTeam2Input={setTeam2Input}
        onAddScore={handleAddScore}
        photoUri={photoUri}
        onTakePhoto={takePhoto}
        onRemovePhoto={removePhoto}
      />
      <SubmitButton onPress={() => handleAddScore(team1Input, team2Input)} />
      <ResultsBoard rounds={rounds} listRef={listRef} />
    </Screen>
  );
};

export default CalcScreen;

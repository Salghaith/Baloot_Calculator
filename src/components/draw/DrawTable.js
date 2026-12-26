import { View } from "react-native";

import useLayout from "../../hooks/useLayout";
import { getCardSize, getSeats } from "../../utils/draw";
import PlayerCard from "./PlayerCard";

const TABLE_SIZE = 384;
const NUMBER_HEIGHT = 24;

/** Everyone's card, placed around the table. */
const DrawTable = ({ playerCount, cards, revealedCount }) => {
  const { scale } = useLayout();
  const card = getCardSize(playerCount);

  const width = card.width * scale;
  const height = card.height * scale;
  const seatHeight = height + NUMBER_HEIGHT * scale;
  const center = (TABLE_SIZE * scale) / 2;
  const radius = center - seatHeight / 2;

  return (
    <View style={{ width: center * 2, height: center * 2 }}>
      {getSeats(playerCount).map((seat, index) => (
        <View
          key={`${playerCount}-${index}`}
          style={{
            position: "absolute",
            left: center + seat.x * radius - width / 2,
            top: center + seat.y * radius - seatHeight / 2,
          }}
        >
          <PlayerCard
            number={index + 1}
            card={cards?.[index]}
            isRevealed={index < revealedCount}
            width={width}
            height={height}
          />
        </View>
      ))}
    </View>
  );
};

export default DrawTable;

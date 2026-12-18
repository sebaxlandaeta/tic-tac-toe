import Square from "./Square";
import type { BoardProps } from "../interfaces/props";

export default function Board(props: BoardProps) {
  const { game, onUpdate } = props;

  return (
    <div className="grid grid-cols-3 gap-2.5">
      {game.board.map((cell, index) => (
        <Square
          key={index}
          value={cell}
          onUpdate={() => onUpdate(index)}
        />
      ))}
    </div>
  );
}

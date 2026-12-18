import Square from "./Square";
import type { BoardProps } from "../types/interfaces";

export default function Board(props: BoardProps) {
  const { board, onUpdate } = props;

  return (
    <div className="grid grid-cols-3 gap-2.5">
      {board.map((cell, index) => (
        <Square
          key={index}
          value={cell}
          onUpdate={() => onUpdate(index)}
        />
      ))}
    </div>
  );
}

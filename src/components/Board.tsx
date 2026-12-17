import Square from "./Square";
import type { BoardProps } from "../types/interfaces";

export default function Board(props: BoardProps) {
  const { winner, turn, board, isDraw, onReset, onUpdate } = props;

  return (
    <section className="flex flex-col items-center gap-4">
      <h1 className="text-xl font-bold">
        {winner
          ? `Ganador: ${winner.toUpperCase()}`
          : isDraw
            ? "¡Empate!"
            : `Turno de: ${turn?.toUpperCase()}`}
      </h1>

      <div className="grid grid-cols-3 gap-2 w-fit">
        {board.map((cell, index) => (
          <Square
            key={index}
            value={cell}
            onUpdate={() => onUpdate(index)}
          />
        ))}
      </div>

      {(winner || isDraw) && (
        <button
          type="button"
          onClick={onReset}
          className="px-4 py-2 rounded-lg bg-slate-800 text-white font-medium hover:bg-slate-700 cursor-pointer"
        >
          Reiniciar partida
        </button>
      )}
    </section>
  );
}

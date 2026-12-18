import Square from "./Square";
import PlayerTurn from "./PlayerTurn";
import type { BoardProps } from "../types/interfaces";

export default function Board(props: BoardProps) {
  const { winner, turn, board, isDraw, scores, onReset, onUpdate } = props;

  return (
    <section className="h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">
        {winner
          ? `Ganador: ${winner.toUpperCase()}`
          : isDraw
            ? "¡Empate!"
            : `Tic Tac Toe`}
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
      <div>
        Victorias X: {scores.x} | Victorias O: {scores.o} | Empates:{" "}
        {scores.draws}
      </div>
      <PlayerTurn turn={turn} />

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

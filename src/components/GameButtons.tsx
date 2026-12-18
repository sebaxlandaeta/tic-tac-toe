interface GameButtonsProps {
  onResetGame: () => void;
  onResetScores: () => void;
}

export default function GameButtons({
  onResetGame,
  onResetScores,
}: GameButtonsProps) {
  return (
    <>
      <button
        onClick={onResetGame}
        className="cursor-pointer py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold text-xs transition shadow-lg shadow-blue-500/20"
      >
        Nueva partida
      </button>

      <button
        onClick={onResetScores}
        className="cursor-pointer py-3 rounded-xl bg-[#172238] border border-white/5 hover:bg-[#202f48] text-slate-300 font-semibold text-xs transition"
      >
        Reiniciar puntos
      </button>
    </>
  );
}

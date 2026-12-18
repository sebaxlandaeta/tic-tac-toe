export default function Header() {
  return (
    <header className="flex items-center justify-between mb-5 shrink-0">
      <h1 className="text-lg font-bold tracking-tight">
        Tic Tac <span className="text-blue-400">Toe</span>
      </h1>

      <button className="w-9 h-9 rounded-xl bg-[#172238] border border-white/5 flex items-center justify-center text-slate-400 hover:text-white transition">
        ☀️
      </button>
    </header>
  );
}

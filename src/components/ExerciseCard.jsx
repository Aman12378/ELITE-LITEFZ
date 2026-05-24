function ExerciseCard({ name, sets, reps, weight }) {
  return (
    <div className="bg-slate-800 border border-slate-700 p-6 rounded-xl shadow-lg hover:border-blue-500 transition-all w-full max-w-sm">
      <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-tight">{name}</h3>
      <div className="flex justify-between text-gray-400">
        <div className="flex flex-col">
          <span className="text-xs uppercase font-semibold text-blue-400">Sets</span>
          <span className="text-lg font-mono text-white">{sets}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xs uppercase font-semibold text-blue-400">Reps</span>
          <span className="text-lg font-mono text-white">{reps}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xs uppercase font-semibold text-blue-400">Weight</span>
          <span className="text-lg font-mono text-white">{weight} kg</span>
        </div>
      </div>
    </div>
  );
}

export default ExerciseCard;
type StatsBarProps = {
  activeCount: number;
  completedCount: number;
};

export default function StatsBar({ activeCount, completedCount }: StatsBarProps) {
  const total = activeCount + completedCount;
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-5 flex items-center gap-6">
      <div className="flex-1">
        <div className="flex justify-between text-sm text-gray-500 mb-1">
          <span>Progress</span>
          <span className="font-semibold text-indigo-500">{percent}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
      <div className="flex gap-4 text-center">
        <div>
          <p className="text-2xl font-bold text-gray-800">{activeCount}</p>
          <p className="text-xs text-gray-400">Active</p>
        </div>
        <div className="w-px bg-gray-100" />
        <div>
          <p className="text-2xl font-bold text-indigo-400">{completedCount}</p>
          <p className="text-xs text-gray-400">Done</p>
        </div>
        <div className="w-px bg-gray-100" />
        <div>
          <p className="text-2xl font-bold text-gray-600">{total}</p>
          <p className="text-xs text-gray-400">Total</p>
        </div>
      </div>
    </div>
  );
}

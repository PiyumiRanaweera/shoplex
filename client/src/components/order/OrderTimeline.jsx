const STATUSES = ["placed", "processing", "shipped", "delivered"];

export default function OrderTimeline({ status, statusHistory }) {
  const currentIndex = STATUSES.indexOf(status);

  return (
    <div className="flex flex-col">
      {STATUSES.map((s, i) => {
        const done = i <= currentIndex;
        const historyEntry = statusHistory?.find(h => h.status === s);
        return (
          <div key={s} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className={`w-3 h-3 rounded-full ${done ? "bg-emerald-500" : "bg-gray-200"}`} />
              {i < STATUSES.length - 1 && (
                <div className={`w-0.5 flex-1 min-h-[24px] ${i < currentIndex ? "bg-emerald-500" : "bg-gray-200"}`} />
              )}
            </div>
            <div className="pb-5">
              <div className={`text-sm font-medium capitalize ${done ? "text-gray-900" : "text-gray-400"}`}>{s}</div>
              {historyEntry && (
                <div className="text-xs text-gray-400">
                  {new Date(historyEntry.at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
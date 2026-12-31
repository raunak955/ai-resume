export default function CircularScore({ score = 0 }) {
  const value = Math.min(
    100,
    Math.max(0, Number(score) || 0)
  );

  const radius = 65;
  const circumference = 2 * Math.PI * radius;
  const offset =
    circumference - (value / 100) * circumference;

  const color =
    value >= 80
      ? "#16a34a"
      : value >= 50
      ? "#eab308"
      : "#ef4444";

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-40 h-40">
        <svg
          className="w-full h-full -rotate-90"
          viewBox="0 0 150 150"
        >
          <circle
            cx="75"
            cy="75"
            r={radius}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="12"
          />

          <circle
            cx="75"
            cy="75"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700"
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold text-slate-800">
            {value}%
          </span>
        </div>
      </div>

      <p className="font-medium text-slate-600">
        Resume Match Score
      </p>
    </div>
  );
}
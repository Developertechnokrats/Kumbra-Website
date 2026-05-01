interface BarChartProps {
  data: { label: string; value: number; color: string }[];
  title: string;
  yAxisLabel?: string;
}

export default function BarChart({ data, title, yAxisLabel }: BarChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value));
  const roundedMax = Math.ceil(maxValue / 10) * 10;

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">{title}</h3>
      {yAxisLabel && (
        <p className="text-sm text-slate-600 mb-4">{yAxisLabel}</p>
      )}
      <div className="space-y-4">
        {data.map((item, index) => {
          const percentage = (item.value / roundedMax) * 100;
          return (
            <div key={index} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-slate-700 font-medium">{item.label}</span>
                <span className="text-slate-900 font-semibold">
                  {item.value}%
                </span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-4 border-t border-slate-200">
        <div className="flex justify-between text-xs text-slate-500">
          <span>0%</span>
          <span>{roundedMax}%</span>
        </div>
      </div>
    </div>
  );
}

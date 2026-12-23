import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { describeTotals } from "../categories";

function ExpenseBarChart({ data }) {
  return (
    <div
      className="panel"
      role="img"
      aria-label={`Top expenses: ${describeTotals(data)}`}
    >
      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ right: 16 }}
          accessibilityLayer={false}
          aria-hidden="true"
        >
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="name"
            width={110}
            axisLine={false}
            tick={{ fontSize: 14 }}
          />
          <Tooltip formatter={(value) => [`₹${value}`, "Spent"]} />
          <Bar
            dataKey="total"
            fill="#8784D2"
            barSize={24}
            radius={[0, 8, 8, 0]}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ExpenseBarChart;

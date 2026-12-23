import { Cell, Legend, Pie, PieChart, ResponsiveContainer } from "recharts";
import { describeTotals } from "../categories";

const RADIAN = Math.PI / 180;

const renderLabel = ({ cx, cy, midAngle, outerRadius, percent }) => {
  if (!percent) return null;
  const radius = outerRadius * 0.6;
  return (
    <text
      x={cx + radius * Math.cos(-midAngle * RADIAN)}
      y={cy + radius * Math.sin(-midAngle * RADIAN)}
      fill="white"
      fontSize={14}
      textAnchor="middle"
      dominantBaseline="central"
    >
      {`${Math.round(percent * 100)}%`}
    </text>
  );
};

function ExpensePieChart({ data }) {
  return (
    <div
      className="pie-chart"
      role="img"
      aria-label={`Expenses by category: ${describeTotals(data)}`}
    >
      <ResponsiveContainer width="100%" height={220}>
        <PieChart accessibilityLayer={false} aria-hidden="true">
          <Pie
            data={data}
            dataKey="total"
            nameKey="name"
            outerRadius={80}
            label={renderLabel}
            labelLine={false}
            rootTabIndex={-1}
            isAnimationActive={false}
          >
            {data.map(({ name, color }) => (
              <Cell key={name} fill={color} />
            ))}
          </Pie>
          <Legend
            iconType="rect"
            formatter={(name) => <span className="legend-label">{name}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ExpensePieChart;

import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", carbon: 10 },
  { day: "Tue", carbon: 18 },
  { day: "Wed", carbon: 15 },
  { day: "Thu", carbon: 22 },
  { day: "Fri", carbon: 28 },
  { day: "Sat", carbon: 24 },
  { day: "Sun", carbon: 32 },
];

function WeeklyChart() {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 mt-8">

      <h2 className="text-2xl font-bold mb-8">
        Weekly Carbon Reduction
      </h2>

      <div className="h-80">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={data}>

            <XAxis dataKey="day"/>

            <Tooltip/>

            <Line
              type="monotone"
              dataKey="carbon"
              stroke="#16a34a"
              strokeWidth={4}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default WeeklyChart;
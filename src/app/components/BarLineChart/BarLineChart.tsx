"use client";
import React from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  DotProps,
} from "recharts";

const sampleData = [
  { name: "Figma", barValue: 85, lineValue: 90 },
  { name: "Sketch", barValue: 60, lineValue: 60 },
  { name: "XD", barValue: 75, lineValue: 65 },
  { name: "Photoshop", barValue: 65, lineValue: 68 },
  { name: "Illustrator", barValue: 70, lineValue: 80 },
  { name: "AfterEffect", barValue: 95, lineValue: 55 },
  { name: "InDesign", barValue: 150, lineValue: 95 },
  { name: "Maya", barValue: 65, lineValue: 70 },
  { name: "Premiere", barValue: 65, lineValue: 72 },
  { name: "Final Cut", barValue: 67, lineValue: 74 },
];

const CustomDot = (props: DotProps) => {
  const { cx, cy } = props;
  if (cx === undefined || cy === undefined) return null;
  return (
    <circle
      cx={cx}
      cy={cy}
      r={3} // slightly smaller for mobile
      stroke="#60E5FF"
      strokeWidth={2}
      fill="#ffffff"
      style={{ filter: "drop-shadow(0 0 4px rgba(96,229,255,0.7))" }}
    />
  );
};

const BarLineChart: React.FC = () => {
  return (
    <div className="w-full ">
      {/* Make chart scrollable horizontally on very small screens */}
      <div className="min-w-[80px] sm:min-w-full h-80  rounded-2xl p-2 ">
        <ResponsiveContainer width="100%" height="110%">
          <ComposedChart
            data={sampleData}
            margin={{ top: 10, right: 10, bottom: 5, left: 0 }}
          >
            <CartesianGrid stroke="rgba(0,0,0,0.05)" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: "#000", fontSize: 10 }} // smaller ticks for mobile
              axisLine={{ stroke: "rgba(0,0,0,0.2)" }}
              tickLine={false}
            />
            <YAxis
              yAxisId="left"
              orientation="left"
              tick={{ fill: "#000", fontSize: 10 }}
              axisLine={{ stroke: "rgba(0,0,0,0.2)" }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "#f9f9f9",
                border: "1px solid rgba(0,0,0,0.1)",
                borderRadius: 6,
                color: "#000",
                fontSize: 12,
              }}
              itemStyle={{ color: "#000" }}
              labelStyle={{ color: "#555" }}
            />
            <Legend
              formatter={(value) => (
                <span style={{ color: "#000", fontSize: 10 }}>{value}</span>
              )}
              wrapperStyle={{ paddingTop: 0 }}
            />
            <Bar
              yAxisId="left"
              dataKey="barValue"
              name="Bar Metric"
              barSize={20} // smaller for mobile
              radius={[4, 4, 0, 0]}
              fill="rgba(3, 100, 180, 0.85)"
              background={{ fill: "rgba(0,0,0,0.02)" }}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="lineValue"
              name="Line Metric"
              stroke="#60E5FF"
              strokeWidth={2}
              dot={<CustomDot />}
              activeDot={{
                r: 5,
                stroke: "#60E5FF",
                strokeWidth: 2,
                fill: "#fff",
              }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BarLineChart;

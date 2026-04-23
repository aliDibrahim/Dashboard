import { useState, useEffect } from "react";
import Card from "../ui/Card";
import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const AudienceHeatmap = () => {
  // Realistic mock data - replace with your actual analytics
  const [heatmapData, setHeatmapData] = useState([]);

  // Option 1: Time-based heatmap (hourly activity)
  const hourlyData = [
    { hour: "00:00", activity: 12, label: "Midnight" },
    { hour: "02:00", activity: 5, label: "2 AM" },
    { hour: "04:00", activity: 3, label: "4 AM" },
    { hour: "06:00", activity: 8, label: "6 AM" },
    { hour: "08:00", activity: 45, label: "8 AM" },
    { hour: "10:00", activity: 78, label: "10 AM" },
    { hour: "12:00", activity: 92, label: "Noon" },
    { hour: "14:00", activity: 88, label: "2 PM" },
    { hour: "16:00", activity: 95, label: "4 PM" },
    { hour: "18:00", activity: 82, label: "6 PM" },
    { hour: "20:00", activity: 67, label: "8 PM" },
    { hour: "22:00", activity: 34, label: "10 PM" },
  ];

  // Color scales based on intensity (more expressive)
  const getIntensityColor = (value, maxValue) => {
    const intensity = value / maxValue;
    // More expressive color gradient: Cool (low) → Warm (high)
    if (intensity < 0.2) return "#2c7da0"; // Cool blue (low activity)
    if (intensity < 0.4) return "#61a5c2"; // Light blue
    if (intensity < 0.6) return "#89c2d9"; // Ice blue
    if (intensity < 0.8) return "#f4a261"; // Orange (high activity)
    return "#e76f51"; // Red-orange (peak activity)
  };

  // Better: Use a gradient with multiple stops
  const getBrandGradientColor = (value, maxValue) => {
    const intensity = value / maxValue;

    // Starting color: Neutral (#64748b) - Low activity
    // Middle color: Secondary (#3b82f6) - Medium activity
    // End color: Lighter/brighter blue for peak activity

    if (intensity < 0.33) {
      // Low activity: Neutral to muted blue
      const t = intensity / 0.33; // 0 to 1
      const r = 100 + t * 59; // #64748b (100,116,139) to #3b82f6 (59,130,246)
      const g = 116 + t * 14;
      const b = 139 + t * 107;
      return `rgb(${Math.floor(r)}, ${Math.floor(g)}, ${Math.floor(b)})`;
    } else if (intensity < 0.66) {
      // Medium activity: Secondary blue to bright blue
      const t = (intensity - 0.33) / 0.33;
      const r = 59 - t * 20; // #3b82f6 to brighter
      const g = 130 + t * 80;
      const b = 246 + t * 9;
      return `rgb(${Math.floor(r)}, ${Math.floor(g)}, ${Math.floor(b)})`;
    } else {
      // High activity: Bright blue to cyan/white (peak)
      const t = (intensity - 0.66) / 0.34;
      const r = 39 - t * 20;
      const g = 210 + t * 45;
      const b = 255;
      return `rgb(${Math.floor(r)}, ${Math.floor(g)}, ${Math.floor(b)})`;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Time-based Heatmap */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-semibold text-primary dark:text-white">
              Audience Heatmap
            </h2>
            <p className="text-xs text-neutral dark:text-slate-400 mt-1">
              User activity intensity by hour
            </p>
          </div>
          <span className="text-xs px-2 py-1 rounded-md bg-secondary/10 text-secondary">
            Last 24 hours
          </span>
        </div>

        {/* Matrix-style Heatmap Grid (7x5 for weekly view) */}
        <div className="mb-6">
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <div
                key={day}
                className="text-xs text-center text-neutral dark:text-slate-400"
              >
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 35 }).map((_, i) => {
              // Generate realistic activity pattern
              const hour = i % 24;
              const day = Math.floor(i / 7);
              // Higher activity during business hours and weekdays
              const isBusinessHour = hour >= 9 && hour <= 17;
              const isWeekend = day >= 5;
              let activity =
                isBusinessHour && !isWeekend
                  ? 70 + Math.random() * 30
                  : 20 + Math.random() * 40;
              if (isWeekend) activity *= 0.5;

              return (
                <div
                  key={i}
                  className="h-12 rounded-sm transition-all duration-200 hover:scale-105 cursor-pointer group relative"
                  style={{
                    background: getIntensityColor(activity, 100),
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 text-white text-xs rounded">
                    {Math.round(activity)}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
      <Card>
        {/* Hourly Activity Chart with Recharts */}
        <div className="mt-6">
          <h3 className="text-sm font-medium mb-3">Hourly Activity Pattern</h3>
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="hour" fontSize={10} />
              <YAxis fontSize={10} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white dark:bg-gray-800 p-2 border rounded shadow">
                        <p className="text-xs">{`Activity: ${payload[0].value}%`}</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="activity" radius={[4, 4, 0, 0]}>
                {hourlyData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={getBrandGradientColor(entry.activity, 100)}
                  />
                ))}
              </Bar>
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Insights Section - THIS IS KEY */}
        {/* <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h4 className="text-sm font-semibold mb-2">📊 Key Insights</h4>
          <ul className="text-xs space-y-1 text-neutral dark:text-slate-300">
            <li>
              • 🔥 Peak activity: <strong>4:00 PM</strong> (95% engagement)
            </li>
            <li>
              • 📉 Lowest activity: <strong>4:00 AM</strong> (3% engagement)
            </li>
            <li>
              • 💡 Best time to post updates: <strong>10 AM - 2 PM</strong>
            </li>
            <li>• ⚠️ Weekend activity drops by 50%</li>
          </ul>
        </div> */}
      </Card>
    </div>
  );
};

export default AudienceHeatmap;

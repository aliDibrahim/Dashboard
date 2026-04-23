import React from "react";
import Card from "../ui/Card";
// Click density by page section
const pageSectionData = [
  { section: "Header", clicks: 45, percentage: 8 },
  { section: "Hero", clicks: 234, percentage: 42 },
  { section: "Features", clicks: 123, percentage: 22 },
  { section: "Pricing", clicks: 89, percentage: 16 },
  { section: "Footer", clicks: 34, percentage: 6 },
  { section: "Sidebar", clicks: 23, percentage: 4 },
];
const PageAttentionMap = () => {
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
    <Card className="p-6">
      <h2 className="text-lg font-semibold text-primary dark:text-white mb-4">
        Page Attention Map
      </h2>
      <div className="space-y-3">
        {pageSectionData.map((section, idx) => (
          <div key={idx}>
            <div className="flex justify-between text-xs mb-1">
              <span>{section.section}</span>
              <span className="font-semibold">{section.percentage}%</span>
            </div>
            <div className="h-6 rounded-sm overflow-hidden bg-gray-100 dark:bg-gray-700">
              <div
                className="h-full rounded-sm transition-all duration-500"
                style={{
                  width: `${section.percentage}%`,
                  background: getBrandGradientColor(section.clicks, 234),
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default PageAttentionMap;

import React from "react";
import Card from "../ui/Card";
import { Activity, Funnel, Gauge, Rocket, Sparkles } from "lucide-react";
const InsightSignals = () => {
  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold text-primary dark:text-white">
        Insight Signals
      </h2>
      <div className="space-y-4 mt-5">
        <div className="p-3 rounded-md bg-gray-50 dark:bg-slate-800/80">
          <p className="text-sm font-medium text-primary dark:text-white flex items-center gap-2">
            <Gauge size={14} />
            Latency Stability Improved
          </p>
          <p className="text-xs text-neutral dark:text-slate-400 mt-1">
            Median response time dropped by 18% this week.
          </p>
        </div>
        <div className="p-3 rounded-md bg-gray-50 dark:bg-slate-800/80">
          <p className="text-sm font-medium text-primary dark:text-white flex items-center gap-2">
            <Sparkles size={14} />
            Paid Funnel Quality Up
          </p>
          <p className="text-xs text-neutral dark:text-slate-400 mt-1">
            Lead-to-trial conversion increased in enterprise segment.
          </p>
        </div>
        <div className="p-3 rounded-md bg-gray-50 dark:bg-slate-800/80">
          <p className="text-sm font-medium text-primary dark:text-white flex items-center gap-2">
            <Activity size={14} />
            User Engagement Peak
          </p>
          <p className="text-xs text-neutral dark:text-slate-400 mt-1">
            Simultaneous active users up 32% during peak hours (2-4 PM).
          </p>
        </div>
        <div className="p-3 rounded-md bg-gray-50 dark:bg-slate-800/80">
          <p className="text-sm font-medium text-primary dark:text-white flex items-center gap-2">
            <Rocket size={14} />
            Feature Adoption Surge
          </p>
          <p className="text-xs text-neutral dark:text-slate-400 mt-1">
            New dashboard heatmap feature retention rate at 78% in first week.
          </p>
        </div>
      </div>
    </Card>
  );
};

export default InsightSignals;

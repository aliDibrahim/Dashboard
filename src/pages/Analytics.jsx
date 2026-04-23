import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Funnel,
  Gauge,
  Rocket,
  Sparkles,
} from "lucide-react";
import Card from "../components/ui/Card";
import AudienceHeatmap from "../components/dashboard/AudienceHeatmap";
import PageAttentionMap from "../components/dashboard/PageAttentionMap";
import Button from "../components/ui/Button";

const topMetrics = [
  { label: "Conversion Rate", value: "7.8%", trend: "+1.2%" },
  { label: "Avg Session", value: "5m 42s", trend: "+9.1%" },
  { label: "Bounce Rate", value: "24.3%", trend: "-2.7%" },
];

const channels = [
  { name: "Organic Search", sessions: "18,420", growth: "+14%" },
  { name: "Paid Campaigns", sessions: "12,108", growth: "+7%" },
  { name: "Referrals", sessions: "6,322", growth: "+5%" },
  { name: "Social Media", sessions: "4,019", growth: "+11%" },
];

const Analytics = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-primary dark:text-white">
            Analytics
          </h1>
          <p className="text-neutral dark:text-slate-400 mt-1">
            Campaign performance, traffic quality, and conversion signals.
          </p>
        </div>
        <Button className="inline-flex items-center gap-2">
          <Funnel size={16} />
          Filter Report
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {topMetrics.map((metric, index) => (
          <Card key={metric.label} className="p-5">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
            >
              <p className="text-sm text-neutral dark:text-slate-400">
                {metric.label}
              </p>
              <div className="flex items-end justify-between mt-3">
                <p className="text-2xl font-bold text-primary dark:text-white">
                  {metric.value}
                </p>
                <span className="text-emerald-500 text-sm font-semibold">
                  {metric.trend}
                </span>
              </div>
            </motion.div>
          </Card>
        ))}
      </div>

      <AudienceHeatmap />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <PageAttentionMap />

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
                New dashboard heatmap feature retention rate at 78% in first
                week.
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-primary dark:text-white">
            Acquisition Channels
          </h2>
          <motion.button
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.95 }}
            className="text-sm  text-secondary hover:text-primary dark:hover:text-neutral duration-300 cursor-pointer font-semibold inline-flex items-center gap-1"
          >
            Export
            <ArrowUpRight size={14} />
          </motion.button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-neutral dark:text-slate-400 border-b border-gray-200 dark:border-slate-800">
                <th className="pb-3">Channel</th>
                <th className="pb-3">Sessions</th>
                <th className="pb-3">Growth</th>
              </tr>
            </thead>
            <tbody>
              {channels.map((channel) => (
                <tr
                  key={channel.name}
                  className="border-b border-gray-100 dark:border-slate-800/80 last:border-none"
                >
                  <td className="py-3 text-primary dark:text-white font-medium">
                    {channel.name}
                  </td>
                  <td className="py-3 text-neutral dark:text-slate-300">
                    {channel.sessions}
                  </td>
                  <td className="py-3 text-emerald-500 font-semibold">
                    {channel.growth}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Analytics;

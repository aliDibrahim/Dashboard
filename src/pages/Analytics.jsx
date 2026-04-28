import { motion } from "framer-motion";
import { ArrowUpRight, Funnel } from "lucide-react";
import Card from "../components/ui/Card";
import AudienceHeatmap from "../components/dashboard/AudienceHeatmap";
import PageAttentionMap from "../components/dashboard/PageAttentionMap";
import Button from "../components/ui/Button";
import InsightSignals from "../components/Analytics/InsightSignals";
import AcquisitionChannels from "../components/Analytics/AcquisitionChannels";

const topMetrics = [
  { label: "Conversion Rate", value: "7.8%", trend: "+1.2%" },
  { label: "Avg Session", value: "5m 42s", trend: "+9.1%" },
  { label: "Bounce Rate", value: "24.3%", trend: "-2.7%" },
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
            <motion.div>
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
        <InsightSignals />
      </div>

      <AcquisitionChannels />
    </div>
  );
};

export default Analytics;

import React from "react";
import Card from "../ui/Card";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const channels = [
  { name: "Organic Search", sessions: "18,420", growth: "+14%" },
  { name: "Paid Campaigns", sessions: "12,108", growth: "+7%" },
  { name: "Referrals", sessions: "6,322", growth: "+5%" },
  { name: "Social Media", sessions: "4,019", growth: "+11%" },
];
const AcquisitionChannels = () => {
  return (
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
  );
};

export default AcquisitionChannels;

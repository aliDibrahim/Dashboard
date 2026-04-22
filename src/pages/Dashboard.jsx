import Layout from "../components/layout/Layout";
import StatsCard from "../components/dashboard/StatsCard";
import RevenueChart from "../components/dashboard/RevenueChart";
import SalesChart from "../components/dashboard/SalesChart";
import TransactionsTable from "../components/dashboard/TransactionsTable";
import ActivityFeed from "../components/dashboard/ActivityFeed";
import { motion } from "framer-motion";
import { DollarSign, Users, Activity, ClipboardList } from "lucide-react";
import { STATS } from "../constants/data";

const ICON_COMPONENTS = {
  DollarSign: DollarSign,
  Users: Users,
  Activity: Activity,
  ClipboardList: ClipboardList,
};

const Dashboard = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <Layout>
      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-8"
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-primary dark:text-white">
          Dashboard
        </h1>
        <p className="text-neutral dark:text-gray-400 mt-2">
          Welcome back! Here's your business overview.
        </p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8"
      >
        {STATS.map((stat) => {
          const Icon = ICON_COMPONENTS[stat.icon];
          return (
            <StatsCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              isPositive={stat.isPositive}
              icon={Icon ? <Icon size={20} /> : null}
            />
          );
        })}
      </motion.div>

      {/* Charts Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-8"
      >
        {/* Revenue Chart - Left (big) */}
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>

        {/* Sales Chart - Right */}
        <div>
          <SalesChart />
        </div>
      </motion.div>

      {/* Bottom Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6"
      >
        {/* Table - Left (big) */}
        <div className="lg:col-span-2">
          <TransactionsTable />
        </div>

        {/* Activity Feed - Right */}
        <div>
          <ActivityFeed />
        </div>
      </motion.div>
    </Layout>
  );
};

export default Dashboard;

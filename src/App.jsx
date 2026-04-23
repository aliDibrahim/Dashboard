import "./App.css";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Team from "./pages/Team";
import Documents from "./pages/Documents";
import Settings from "./pages/Settings";

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const pages = {
    dashboard: <Dashboard />,
    analytics: <Analytics />,
    team: <Team />,
    documents: <Documents />,
    settings: <Settings />,
  };

  const renderedPage = () => {
    return pages[currentPage] ?? <Dashboard />;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
        {renderedPage()}
      </Layout>
    </motion.div>
  );
}

export default App;

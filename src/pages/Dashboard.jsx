import { motion } from "framer-motion";

import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import DashboardCards from "../components/DashboardCards";
import WeeklyChart from "../components/WeeklyChart";
import TodayChallenge from "../components/TodayChallenge";
import RecentActivity from "../components/RecentActivity";
import EcoTips from "../components/EcoTips";
import LeaderboardCard from "../components/LeaderboardCard";
import EcoBot from "../components/EcoBot";
import ScrollToTop from "../components/ScrollToTop";

function Dashboard() {
  return (
    <div className="min-h-screen bg-green-50 flex">

      <Sidebar />

      <motion.main
        className="flex-1 p-6 lg:p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >

        <TopBar />

        <DashboardCards />

        <WeeklyChart />

        {/* Challenge + Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <TodayChallenge />
          <RecentActivity />
        </div>

        {/* Eco Tips + Leaderboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <EcoTips />
          <LeaderboardCard />
        </div>

      </motion.main>

      <EcoBot />

      <ScrollToTop />

    </div>
  );
}

export default Dashboard;
import { motion } from "framer-motion";
import {
  BellRing,
  KeyRound,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const Settings = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-primary dark:text-white">
          Settings
        </h1>
        <p className="text-neutral dark:text-slate-400 mt-1">
          Configure workspace preferences, security controls, and notifications.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-primary dark:text-white inline-flex items-center gap-2">
            <ShieldCheck size={17} />
            Security
          </h2>
          <div className="mt-5 space-y-4">
            <label className="flex items-center justify-between text-sm text-primary dark:text-white">
              Require 2FA for all admins
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 accent-secondary"
              />
            </label>
            <label className="flex items-center justify-between text-sm text-primary dark:text-white">
              Session timeout (30 min)
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 accent-secondary"
              />
            </label>
            <label className="flex items-center justify-between text-sm text-primary dark:text-white">
              IP allowlist enforcement
              <input type="checkbox" className="h-4 w-4 accent-secondary" />
            </label>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-primary dark:text-white inline-flex items-center gap-2">
            <BellRing size={17} />
            Notifications
          </h2>
          <div className="mt-5 space-y-4">
            <label className="flex items-center justify-between text-sm text-primary dark:text-white">
              Weekly summary emails
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 accent-secondary"
              />
            </label>
            <label className="flex items-center justify-between text-sm text-primary dark:text-white">
              Critical incidents alerts
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 accent-secondary"
              />
            </label>
            <label className="flex items-center justify-between text-sm text-primary dark:text-white">
              Mentions & comments
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 accent-secondary"
              />
            </label>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2 p-6">
          <h2 className="text-lg font-semibold text-primary dark:text-white inline-flex items-center gap-2">
            <SlidersHorizontal size={17} />
            Workspace Preferences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
            <div>
              <label className="text-sm text-neutral dark:text-slate-400">
                Timezone
              </label>
              <select className="mt-2 w-full px-3 py-2 rounded-sm border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-primary dark:text-white">
                <option>UTC+03:00 (Damascus)</option>
                <option>UTC+00:00 (London)</option>
                <option>UTC-05:00 (New York)</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-neutral dark:text-slate-400">
                Language
              </label>
              <select className="mt-2 w-full px-3 py-2 rounded-sm border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-primary dark:text-white">
                <option>English</option>
                <option>Arabic</option>
                <option>French</option>
              </select>
            </div>
          </div>
          <Button className="mt-6"> Save Preferences</Button>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-primary dark:text-white inline-flex items-center gap-2">
            <KeyRound size={17} />
            API Access
          </h2>
          <p className="text-sm text-neutral dark:text-slate-400 mt-3">
            Manage tokens and integrations for internal services.
          </p>
          <div className="mt-4 p-3 rounded-md bg-gray-50 dark:bg-slate-800/80">
            <p className="text-xs uppercase tracking-wide text-neutral dark:text-slate-400">
              Active Key
            </p>
            <p className="mt-2 text-sm font-mono text-primary dark:text-white">
              sk_live_....92KX
            </p>
          </div>
          <Button className="mt-6 ">Revoke Key</Button>
        </Card>
      </div>
    </div>
  );
};

export default Settings;

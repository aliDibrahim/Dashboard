import { motion } from "framer-motion";
import { CircleCheck, Clock3, UserPlus, UsersRound } from "lucide-react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const members = [
  { name: "Ava Palmer", role: "Product Lead", status: "Online", tasks: 12 },
  {
    name: "Liam Reed",
    role: "Frontend Engineer",
    status: "In Review",
    tasks: 6,
  },
  { name: "Sophie Kim", role: "Data Analyst", status: "Online", tasks: 9 },
  { name: "Noah Barnes", role: "DevOps Engineer", status: "Offline", tasks: 4 },
];

const Team = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-primary dark:text-white">
            Team
          </h1>
          <p className="text-neutral dark:text-slate-400 mt-1">
            Member performance, task ownership, and delivery cadence.
          </p>
        </div>
        <Button className="inline-flex items-center gap-2">
          <UserPlus size={16} />
          Invite Member
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5">
          <p className="text-sm text-neutral dark:text-slate-400">
            Active Members
          </p>
          <p className="mt-2 text-2xl font-bold text-primary dark:text-white">
            28
          </p>
          <p className="text-emerald-500 text-sm mt-2">+3 this month</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-neutral dark:text-slate-400">
            Delivery Rate
          </p>
          <p className="mt-2 text-2xl font-bold text-primary dark:text-white">
            94%
          </p>
          <p className="text-emerald-500 text-sm mt-2">Above target</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-neutral dark:text-slate-400">Open Tasks</p>
          <p className="mt-2 text-2xl font-bold text-primary dark:text-white">
            47
          </p>
          <p className="text-amber-500 text-sm mt-2">7 high priority</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2 p-6">
          <h2 className="text-lg font-semibold text-primary dark:text-white">
            Team Roster
          </h2>
          <div className="mt-4 space-y-3">
            {members.map((member) => (
              <div
                key={member.name}
                className="p-4 rounded-md border border-gray-200 dark:border-slate-800 bg-gray-50/60 dark:bg-slate-900/40 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
              >
                <div>
                  <p className="font-semibold text-primary dark:text-white">
                    {member.name}
                  </p>
                  <p className="text-sm text-neutral dark:text-slate-400">
                    {member.role}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-neutral dark:text-slate-400 inline-flex items-center gap-1">
                    <Clock3 size={14} />
                    {member.tasks} tasks
                  </span>
                  <span className="px-2 py-1 rounded-md bg-secondary/10 text-secondary font-medium">
                    {member.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-primary dark:text-white">
            Team Pulse
          </h2>
          <div className="space-y-4 mt-5">
            <div className="flex items-start gap-3">
              <CircleCheck className="text-emerald-500 mt-0.5" size={16} />
              <div>
                <p className="text-sm text-primary dark:text-white font-medium">
                  Sprint goals 82% complete
                </p>
                <p className="text-xs text-neutral dark:text-slate-400 mt-1">
                  High confidence for end-of-week milestone.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <UsersRound className="text-secondary mt-0.5" size={16} />
              <div>
                <p className="text-sm text-primary dark:text-white font-medium">
                  Collaboration health is strong
                </p>
                <p className="text-xs text-neutral dark:text-slate-400 mt-1">
                  93% of tasks include cross-functional reviews.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Team;

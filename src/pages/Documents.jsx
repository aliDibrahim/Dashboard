import { motion } from "framer-motion";
import {
  FileChartColumnIncreasing,
  FileText,
  FolderKanban,
  Upload,
} from "lucide-react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const docs = [
  {
    title: "Q2 Growth Plan",
    owner: "Strategy",
    updated: "2h ago",
    status: "Approved",
  },
  {
    title: "Enterprise SLA",
    owner: "Legal",
    updated: "1d ago",
    status: "Review",
  },
  {
    title: "Onboarding Playbook",
    owner: "Operations",
    updated: "3d ago",
    status: "Published",
  },
  {
    title: "Security Checklist",
    owner: "Engineering",
    updated: "5d ago",
    status: "Draft",
  },
];

const Documents = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-primary dark:text-white">
            Documents
          </h1>
          <p className="text-neutral dark:text-slate-400 mt-1">
            Structured knowledge base and shared files for your workspace.
          </p>
        </div>
        <Button className="inline-flex items-center gap-2">
          <Upload size={16} />
          Upload File
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5">
          <p className="text-sm text-neutral dark:text-slate-400">
            Total Files
          </p>
          <p className="mt-2 text-2xl font-bold text-primary dark:text-white">
            1,284
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-neutral dark:text-slate-400">
            Team Spaces
          </p>
          <p className="mt-2 text-2xl font-bold text-primary dark:text-white">
            18
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-neutral dark:text-slate-400">
            Storage Used
          </p>
          <p className="mt-2 text-2xl font-bold text-primary dark:text-white">
            63%
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2 p-6">
          <h2 className="text-lg font-semibold text-primary dark:text-white">
            Recent Documents
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-gray-200 dark:border-slate-800 text-neutral dark:text-slate-400">
                  <th className="pb-3">Title</th>
                  <th className="pb-3">Owner</th>
                  <th className="pb-3">Updated</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {docs.map((doc) => (
                  <tr
                    key={doc.title}
                    className="border-b border-gray-100 dark:border-slate-800/80 last:border-none"
                  >
                    <td className="py-3 font-medium text-primary dark:text-white">
                      {doc.title}
                    </td>
                    <td className="py-3 text-neutral dark:text-slate-300">
                      {doc.owner}
                    </td>
                    <td className="py-3 text-neutral dark:text-slate-300">
                      {doc.updated}
                    </td>
                    <td className="py-3">
                      <span className="px-2 py-1 rounded-md bg-secondary/10 text-secondary text-xs font-semibold">
                        {doc.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-primary dark:text-white">
            Collections
          </h2>
          <div className="space-y-3 mt-4">
            <div className="p-3 rounded-md bg-gray-50 dark:bg-slate-800/80 flex items-center justify-between">
              <span className="text-sm text-primary dark:text-white inline-flex items-center gap-2">
                <FolderKanban size={15} />
                Product Specs
              </span>
              <span className="text-xs text-neutral dark:text-slate-400">
                34
              </span>
            </div>
            <div className="p-3 rounded-md bg-gray-50 dark:bg-slate-800/80 flex items-center justify-between">
              <span className="text-sm text-primary dark:text-white inline-flex items-center gap-2">
                <FileChartColumnIncreasing size={15} />
                KPI Reports
              </span>
              <span className="text-xs text-neutral dark:text-slate-400">
                12
              </span>
            </div>
            <div className="p-3 rounded-md bg-gray-50 dark:bg-slate-800/80 flex items-center justify-between">
              <span className="text-sm text-primary dark:text-white inline-flex items-center gap-2">
                <FileText size={15} />
                Policies
              </span>
              <span className="text-xs text-neutral dark:text-slate-400">
                21
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Documents;

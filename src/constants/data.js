import {
  LayoutDashboard,
  BarChart2,
  Users,
  FileText,
  Settings,
} from "lucide-react";

export const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: BarChart2, label: "Analytics", id: "analytics" },
  { icon: Users, label: "Team", id: "team" },
  { icon: FileText, label: "Documents", id: "documents" },
  { icon: Settings, label: "Settings", id: "settings" },
];

export const STATS = [
  {
    title: "Total Revenue",
    value: "$1,284,430",
    change: "+12.5%",
    isPositive: true,
    icon: "DollarSign",
  },
  {
    title: "Active Users",
    value: "42,810",
    change: "+3.2%",
    isPositive: true,
    icon: "Users",
  },
  {
    title: "Sales Growth",
    value: "18.4%",
    change: "-1.4%",
    isPositive: false,
    icon: "Activity",
  },
  {
    title: "Pending Tasks",
    value: "142",
    change: "Stable",
    isPositive: true,
    icon: "ClipboardList",
  },
];

export const REVENUE_DATASETS = {
  month: [
    { name: "Jan", revenue: 4000 },
    { name: "Feb", revenue: 7000 },
    { name: "Mar", revenue: 5000 },
    { name: "Apr", revenue: 9000 },
    { name: "May", revenue: 12000 },
  ],
  year: [
    { name: "2020", revenue: 24000 },
    { name: "2021", revenue: 42000 },
    { name: "2022", revenue: 53000 },
    { name: "2023", revenue: 71000 },
  ],
};

export const SALES_DATA = [
  { name: "Enterprise", value: 60 },
  { name: "SaaS", value: 25 },
  { name: "Consulting", value: 15 },
];

export const SALES_COLORS = ["#3B82F6", "#0F172A", "#94A3B8"];

export const TRANSACTIONS = [
  {
    id: "#1024",
    customer: "Sarah Johnson",
    amount: "$1,240",
    status: "Completed",
  },
  {
    id: "#1025",
    customer: "Michael Chen",
    amount: "$890",
    status: "Pending",
  },
  {
    id: "#1026",
    customer: "Emma Wilson",
    amount: "$2,430",
    status: "Completed",
  },
  {
    id: "#1027",
    customer: "James Smith",
    amount: "$540",
    status: "Failed",
  },
];

export const ACTIVITIES = [
  {
    title: "New user registered",
    time: "2 min ago",
  },
  {
    title: "Server backup completed",
    time: "15 min ago",
  },
  {
    title: "Payment received",
    time: "1 hour ago",
  },
  {
    title: "Analytics report generated",
    time: "3 hours ago",
  },
];

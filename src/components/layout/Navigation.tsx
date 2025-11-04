import { memo, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  DollarSign,
  FileText,
  Settings,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/employees", label: "Employee Master", icon: Users },
  { to: "/salary", label: "Salary Processing", icon: DollarSign },
  { to: "/slip", label: "Salary Slip", icon: FileText },
  { to: "/settings", label: "Settings", icon: Settings },
];

const SidebarItem = memo(({ to, label, icon: Icon }: NavItem) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
          isActive
            ? "bg-teal-100 text-teal-700"
            : "text-gray-600 hover:bg-teal-50 hover:text-teal-600"
        }`
      }
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      <span className="sidebar-label whitespace-nowrap overflow-hidden transition-all duration-300">
        {label}
      </span>
    </NavLink>
  );
});
SidebarItem.displayName = "SidebarItem";

const Navigation = memo(() => {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      className={`h-screen hidden sm:block bg-white border-r shadow-sm transition-all duration-300 ease-in-out ${
        expanded ? "w-56" : "w-20"
      }`}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div className="flex flex-col h-full p-3 space-y-1">
       
        {/* Navigation items */}
        <nav className="flex flex-col space-y-1">
          {navItems.map((item) => (
            <SidebarItem key={item.to} {...item} />
          ))}
        </nav>
      </div>
    </aside>
  );
});

Navigation.displayName = "Navigation";

export default Navigation;

import { memo } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, DollarSign, FileText, Settings } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/employees', label: 'Employee Master', icon: Users },
  // { to: '/attendance', label: 'Attendance', icon: Calendar },
  { to: '/salary', label: 'Salary Processing', icon: DollarSign },
  { to: '/slip', label: 'Salary Slip', icon: FileText },
  { to: '/settings', label: 'Compliance Settings', icon: Settings },
];

const NavItem = memo(({ to, label, icon: Icon }: NavItem) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 px-6 py-4 text-sm font-semibold border-b-3 transition-all duration-200 ${
          isActive
            ? 'border-teal-600 text-teal-700 bg-teal-50'
            : 'border-transparent text-gray-600 hover:text-teal-600 hover:bg-teal-50/50'
        }`
      }
    >
      <Icon className="w-5 h-5" />
      {label}
    </NavLink>
  );
});

NavItem.displayName = 'NavItem';

const Navigation = memo(() => {
  return (
    <nav className="bg-white shadow-sm print:hidden sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-2 overflow-x-auto">
          {navItems.map((item) => (
            <NavItem key={item.to} {...item} />
          ))}
        </div>
      </div>
    </nav>
  );
});

Navigation.displayName = 'Navigation';

export default Navigation;

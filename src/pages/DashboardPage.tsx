import { useNavigate } from 'react-router-dom';
import { Users, Calendar, DollarSign, FileText, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { Card } from '../components/ui/Card';
import Button from '../components/ui/Button';

const stats = [
    {
        name: 'Total Employees',
        value: '248',
        change: '+12%',
        trend: 'up',
        icon: Users,
        color: 'from-blue-500 to-blue-600',
    },
    {
        name: 'Present Today',
        value: '234',
        change: '94.4%',
        trend: 'up',
        icon: CheckCircle,
        color: 'from-green-500 to-green-600',
    },
    {
        name: 'On Leave',
        value: '8',
        change: '-2',
        trend: 'down',
        icon: Calendar,
        color: 'from-yellow-500 to-yellow-600',
    },
    {
        name: 'Payroll This Month',
        value: '₹45.2L',
        change: '+8%',
        trend: 'up',
        icon: DollarSign,
        color: 'from-teal-500 to-teal-600',
    },
];

const quickActions = [
    {
        title: 'Employee Master',
        description: 'Manage employee records and information',
        icon: Users,
        path: '/employees',
        color: 'bg-blue-50 text-blue-600 border-blue-200',
    },
    {
        title: 'Mark Attendance',
        description: 'Record daily attendance for employees',
        icon: Calendar,
        path: '/attendance',
        color: 'bg-green-50 text-green-600 border-green-200',
    },
    {
        title: 'Process Salary',
        description: 'Calculate and process monthly salaries',
        icon: DollarSign,
        path: '/salary',
        color: 'bg-teal-50 text-teal-600 border-teal-200',
    },
    {
        title: 'Generate Salary Slips',
        description: 'Create and download salary slips',
        icon: FileText,
        path: '/slip',
        color: 'bg-purple-50 text-purple-600 border-purple-200',
    },
];

const recentActivities = [
    { action: 'New employee added', name: 'Priya Sharma', time: '10 minutes ago' },
    { action: 'Salary processed', name: 'IT Department', time: '1 hour ago' },
    { action: 'Attendance marked', name: '234 employees', time: '2 hours ago' },
    { action: 'Leave approved', name: 'Rahul Kumar', time: '3 hours ago' },
];

export default function DashboardPage() {
    const navigate = useNavigate();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-2">Welcome back! Here's what's happening today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.name} className="relative overflow-hidden">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                                    <div className="flex items-center gap-1 mt-2">
                                        <TrendingUp
                                            className={`w-4 h-4 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                                                }`}
                                        />
                                        <span
                                            className={`text-sm font-semibold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                                                }`}
                                        >
                                            {stat.change}
                                        </span>
                                    </div>
                                </div>
                                <div className={`p-4 rounded-xl bg-gradient-to-br ${stat.color}`}>
                                    <Icon className="w-8 h-8 text-white" />
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>

            {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {quickActions.map((action) => {
                            const Icon = action.icon;
                            return (
                                <button
                                    key={action.title}
                                    onClick={() => navigate(action.path)}
                                    className={`p-4 border-2 rounded-lg text-left transition-all hover:shadow-md ${action.color}`}
                                >
                                    <Icon className="w-8 h-8 mb-3" />
                                    <h3 className="font-semibold mb-1">{action.title}</h3>
                                    <p className="text-xs opacity-75">{action.description}</p>
                                </button>
                            );
                        })}
                    </div>
                </Card>

                <Card>
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activities</h2>
                    <div className="space-y-4">
                        {recentActivities.map((activity, index) => (
                            <div key={index} className="flex items-start gap-3 pb-4 border-b last:border-0">
                                <div className="p-2 bg-teal-50 rounded-lg">
                                    <Clock className="w-4 h-4 text-teal-600" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-gray-900">{activity.action}</p>
                                    <p className="text-sm text-gray-600">{activity.name}</p>
                                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Button
                        className="w-full mt-4"
                        onClick={() => navigate('/employees')}
                    >
                        View All Activities
                    </Button>
                </Card>
            </div> */}
        </div>
    );
}

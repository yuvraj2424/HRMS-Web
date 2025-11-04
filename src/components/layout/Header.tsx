import { memo } from 'react';
import { Building2, LogOut, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header = memo(() => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <header className="bg-gradient-to-r from-teal-600 to-cyan-600 shadow-lg print:hidden">
      <div className="max-w-full mx-auto px-4 sm:px-6  py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
              <Building2 className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">HRMS Payroll System</h1>
              <p className="text-sm text-teal-50 mt-1">Comprehensive Employee & Salary Management</p>
            </div>
          </div>
          {user && (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <User className="w-5 h-5 text-white" />
                <span className="text-sm font-medium text-white">
                  {user.email}
                </span>
              </div>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5 text-white" />
                <span className="text-sm font-medium text-white">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
});

Header.displayName = 'Header';

export default Header;

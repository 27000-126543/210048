import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ListTodo, 
  PlusCircle, 
  CheckSquare, 
  Lightbulb, 
  AlertTriangle, 
  Search, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

const navItems = [
  { path: '/dashboard', label: '仪表板', icon: LayoutDashboard },
  { path: '/tasks', label: '任务列表', icon: ListTodo },
  { path: '/tasks/new', label: '新建模拟', icon: PlusCircle },
  { path: '/approval', label: '审批中心', icon: CheckSquare },
  { path: '/recommendations', label: '智能推荐', icon: Lightbulb },
  { path: '/alerts', label: '预警中心', icon: AlertTriangle },
  { path: '/search', label: '历史检索', icon: Search },
  { path: '/statistics', label: '性能看板', icon: BarChart3 },
  { path: '/settings', label: '系统设置', icon: Settings },
];

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, user, logout } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={cn(
      "h-full bg-dark-800/90 backdrop-blur-xl border-r border-white/5 flex flex-col transition-all duration-300",
      sidebarCollapsed ? "w-20" : "w-64"
    )}>
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
        {!sidebarCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <div>
              <h1 className="font-semibold text-white text-sm">MantleSim</h1>
              <p className="text-xs text-gray-400">地幔对流平台</p>
            </div>
          </div>
        )}
        {sidebarCollapsed && (
          <div className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center">
            <span className="text-white font-bold text-lg">M</span>
          </div>
        )}
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
              isActive 
                ? "bg-accent-500/20 text-accent-400 border border-accent-500/30" 
                : "text-gray-400 hover:text-white hover:bg-white/5",
              sidebarCollapsed && "justify-center"
            )}
          >
            <item.icon size={20} className="flex-shrink-0" />
            {!sidebarCollapsed && <span className="text-sm font-medium">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-white/5">
        {user && !sidebarCollapsed && (
          <div className="mb-3 p-3 rounded-lg bg-white/5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white font-semibold text-sm">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{user.name}</p>
                <p className="text-xs text-gray-400 truncate">博士后</p>
              </div>
            </div>
          </div>
        )}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleSidebar}
            className="flex-1 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-center"
          >
            {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
          {user && (
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg text-gray-400 hover:text-warning-400 hover:bg-warning-500/10 transition-colors"
            >
              <LogOut size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

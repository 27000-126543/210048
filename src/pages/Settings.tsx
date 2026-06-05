import { useState } from 'react';
import { useStore } from '../store/useStore';
import { 
  User, 
  Bell, 
  Database, 
  Shield, 
  Palette,
  Server,
  Cloud,
  Sliders,
  Save,
  RefreshCw,
  Eye,
  EyeOff,
  Mail,
  Globe,
  Cpu
} from 'lucide-react';

export function Settings() {
  const { user } = useStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [notifications, setNotifications] = useState({
    email: true,
    browser: true,
    taskComplete: true,
    alertCritical: true,
    approvalRequest: true,
    systemNotice: false,
  });
  const [theme, setTheme] = useState({
    mode: 'dark',
    accentColor: 'cyan',
    fontSize: 'medium',
  });
  const [showApiKey, setShowApiKey] = useState(false);

  const tabs = [
    { id: 'profile', label: '个人资料', icon: User },
    { id: 'notifications', label: '通知设置', icon: Bell },
    { id: 'appearance', label: '外观设置', icon: Palette },
    { id: 'compute', label: '计算资源', icon: Cpu },
    { id: 'storage', label: '存储配置', icon: Database },
    { id: 'security', label: '安全设置', icon: Shield },
  ];

  const handleNotificationChange = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">系统设置</h1>
        <p className="text-gray-400 mt-1">管理您的账户和系统偏好设置</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 flex-shrink-0">
          <div className="glass-card rounded-xl p-2 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-accent-500/20 text-accent-400 border border-accent-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 space-y-6">
          {activeTab === 'profile' && (
            <div className="glass-card rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6">个人资料</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">{user?.name.charAt(0)}</span>
                  </div>
                  <div>
                    <button className="px-4 py-2 bg-accent-500/20 text-accent-400 rounded-lg border border-accent-500/30 hover:bg-accent-500/30 transition-colors text-sm">
                      更换头像
                    </button>
                    <p className="text-gray-500 text-sm mt-2">支持 JPG、PNG 格式，最大 2MB</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">姓名</label>
                    <input
                      type="text"
                      defaultValue={user?.name}
                      className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">邮箱</label>
                    <input
                      type="email"
                      defaultValue={user?.email}
                      className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">课题组</label>
                    <input
                      type="text"
                      defaultValue={user?.teamName}
                      disabled
                      className="w-full px-4 py-3 bg-dark-800 border border-white/10 rounded-lg text-gray-400 cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">角色</label>
                    <input
                      type="text"
                      defaultValue="博士后"
                      disabled
                      className="w-full px-4 py-3 bg-dark-800 border border-white/10 rounded-lg text-gray-400 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">个人简介</label>
                  <textarea
                    rows={4}
                    placeholder="介绍一下您的研究方向..."
                    className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-500/50 resize-none"
                  />
                </div>

                <div className="flex justify-end">
                  <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-500 to-primary-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
                    <Save size={18} />
                    保存更改
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="glass-card rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6">通知设置</h3>
              <div className="space-y-4">
                {Object.entries({
                  email: { label: '邮件通知', desc: '接收重要事件的邮件提醒', icon: Mail },
                  browser: { label: '浏览器通知', desc: '启用桌面推送通知', icon: Globe },
                  taskComplete: { label: '任务完成', desc: '模拟任务完成时发送通知', icon: Server },
                  alertCritical: { label: '临界预警', desc: '应变率超过阈值或数值发散时通知', icon: Bell },
                  approvalRequest: { label: '审批请求', desc: '收到新的审批任务时通知', icon: Shield },
                  systemNotice: { label: '系统公告', desc: '接收系统维护和更新通知', icon: RefreshCw },
                }).map(([key, { label, desc, icon: Icon }]) => (
                  <div key={key} className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-primary-500/20">
                        <Icon size={18} className="text-primary-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{label}</p>
                        <p className="text-gray-400 text-sm">{desc}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleNotificationChange(key as keyof typeof notifications)}
                      className={`w-12 h-7 rounded-full transition-all relative ${
                        notifications[key as keyof typeof notifications]
                          ? 'bg-accent-500'
                          : 'bg-dark-600'
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                          notifications[key as keyof typeof notifications]
                            ? 'translate-x-6'
                            : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="glass-card rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6">外观设置</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-3">主题模式</label>
                  <div className="flex gap-4">
                    {['light', 'dark', 'auto'].map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setTheme(prev => ({ ...prev, mode }))}
                        className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                          theme.mode === mode
                            ? 'border-accent-500 bg-accent-500/10'
                            : 'border-white/10 bg-white/5 hover:border-white/20'
                        }`}
                      >
                        <p className="text-white font-medium">
                          {mode === 'light' ? '浅色' : mode === 'dark' ? '深色' : '跟随系统'}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-3">主题色</label>
                  <div className="flex gap-3">
                    {[
                      { color: 'cyan', value: '#00d4aa' },
                      { color: 'blue', value: '#4289ce' },
                      { color: 'purple', value: '#8a6dff' },
                      { color: 'orange', value: '#ff6b35' },
                      { color: 'pink', value: '#f472b6' },
                    ].map((item) => (
                      <button
                        key={item.color}
                        onClick={() => setTheme(prev => ({ ...prev, accentColor: item.color }))}
                        className={`w-12 h-12 rounded-xl border-2 transition-all ${
                          theme.accentColor === item.color
                            ? 'border-white scale-110'
                            : 'border-transparent hover:scale-105'
                        }`}
                        style={{ backgroundColor: item.value }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-3">字体大小</label>
                  <div className="flex gap-4">
                    {['small', 'medium', 'large'].map((size) => (
                      <button
                        key={size}
                        onClick={() => setTheme(prev => ({ ...prev, fontSize: size }))}
                        className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                          theme.fontSize === size
                            ? 'border-accent-500 bg-accent-500/10'
                            : 'border-white/10 bg-white/5 hover:border-white/20'
                        }`}
                      >
                        <p className={`text-white ${
                          size === 'small' ? 'text-sm' : size === 'large' ? 'text-lg' : 'text-base'
                        }`}>
                          {size === 'small' ? '小' : size === 'large' ? '大' : '中'}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-500 to-primary-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
                    <Save size={18} />
                    保存设置
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'compute' && (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-6">计算资源配置</h3>
                <div className="space-y-6">
                  <div className="p-4 rounded-lg bg-white/5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-accent-500/20">
                          <Server size={20} className="text-accent-400" />
                        </div>
                        <div>
                          <p className="text-white font-medium">默认计算队列</p>
                          <p className="text-gray-400 text-sm">standard-queue</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-accent-500/20 text-accent-400 text-sm">
                        活跃
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 rounded-lg bg-dark-800">
                        <p className="text-2xl font-bold text-white">128</p>
                        <p className="text-gray-400 text-sm">CPU 核心</p>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-dark-800">
                        <p className="text-2xl font-bold text-white">512GB</p>
                        <p className="text-gray-400 text-sm">内存</p>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-dark-800">
                        <p className="text-2xl font-bold text-white">8</p>
                        <p className="text-gray-400 text-sm">GPU 卡</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">最大并行任务数</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min="1"
                        max="10"
                        defaultValue="3"
                        className="flex-1 accent-accent-500"
                      />
                      <span className="text-white font-medium w-12 text-center">3</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">默认 GPU 数量</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min="0"
                        max="8"
                        defaultValue="2"
                        className="flex-1 accent-accent-500"
                      />
                      <span className="text-white font-medium w-12 text-center">2</span>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-500 to-primary-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
                      <Save size={18} />
                      保存配置
                    </button>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">资源使用情况</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">本月 CPU 时长</span>
                      <span className="text-white">1,234 / 5,000 小时</span>
                    </div>
                    <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-accent-500 to-primary-500 rounded-full" style={{ width: '25%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">本月 GPU 时长</span>
                      <span className="text-white">567 / 2,000 小时</span>
                    </div>
                    <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: '28%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'storage' && (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-6">存储配置</h3>
                <div className="space-y-6">
                  <div className="p-4 rounded-lg bg-white/5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary-500/20">
                          <Cloud size={20} className="text-primary-400" />
                        </div>
                        <div>
                          <p className="text-white font-medium">对象存储</p>
                          <p className="text-gray-400 text-sm">MinIO S3 兼容存储</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">
                        已连接
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">已使用空间</span>
                          <span className="text-white">128 GB / 500 GB</span>
                        </div>
                        <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-primary-500 to-blue-500 rounded-full" style={{ width: '26%' }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-white/5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-400 text-sm">输入文件保留</span>
                        <span className="text-white font-medium">30 天</span>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-white/5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-400 text-sm">结果数据保留</span>
                        <span className="text-white font-medium">永久</span>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-white/5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-400 text-sm">自动备份</span>
                        <span className="text-green-400 font-medium">已启用</span>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-white/5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-400 text-sm">数据加密</span>
                        <span className="text-green-400 font-medium">AES-256</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3">
                    <button className="px-4 py-2 bg-white/5 text-gray-300 rounded-lg hover:bg-white/10 transition-colors">
                      清理缓存
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-500 to-primary-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
                      <Save size={18} />
                      保存配置
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-6">安全设置</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-white font-medium mb-4">修改密码</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">当前密码</label>
                        <input
                          type="password"
                          placeholder="请输入当前密码"
                          className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">新密码</label>
                        <input
                          type="password"
                          placeholder="请输入新密码"
                          className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">确认新密码</label>
                        <input
                          type="password"
                          placeholder="请再次输入新密码"
                          className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-500/50"
                        />
                      </div>
                      <button className="px-6 py-2 bg-accent-500/20 text-accent-400 rounded-lg border border-accent-500/30 hover:bg-accent-500/30 transition-colors">
                        更新密码
                      </button>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10">
                    <h4 className="text-white font-medium mb-4">API 密钥</h4>
                    <div className="p-4 rounded-lg bg-white/5">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-white font-medium">默认 API Key</p>
                          <p className="text-gray-400 text-sm">用于程序化访问 API</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setShowApiKey(!showApiKey)}
                            className="p-2 rounded-lg bg-dark-700 text-gray-400 hover:text-white transition-colors"
                          >
                            {showApiKey ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                          <button className="p-2 rounded-lg bg-dark-700 text-gray-400 hover:text-white transition-colors">
                            <RefreshCw size={18} />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 px-4 py-2 bg-dark-800 rounded-lg text-accent-400 font-mono text-sm">
                          {showApiKey ? 'sk_abc123def456ghi789jkl012mno345pqr678stu901vwx234yz' : '••••••••••••••••••••••••••••••••'}
                        </code>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10">
                    <h4 className="text-white font-medium mb-4">双因素认证</h4>
                    <div className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-warning-500/20">
                          <Shield size={20} className="text-warning-400" />
                        </div>
                        <div>
                          <p className="text-white font-medium">TOTP 认证</p>
                          <p className="text-gray-400 text-sm">使用 Authenticator 应用增强账户安全</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-warning-500/20 text-warning-400 rounded-lg border border-warning-500/30 hover:bg-warning-500/30 transition-colors">
                        启用
                      </button>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10">
                    <h4 className="text-white font-medium mb-4">登录活动</h4>
                    <div className="space-y-3">
                      {[
                        { time: '2024-06-04 14:30', ip: '192.168.1.100', location: '北京', current: true },
                        { time: '2024-06-04 09:15', ip: '192.168.1.100', location: '北京', current: false },
                        { time: '2024-06-03 18:45', ip: '10.0.0.50', location: '上海', current: false },
                      ].map((session, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${session.current ? 'bg-green-500' : 'bg-gray-500'}`} />
                            <div>
                              <p className="text-white text-sm">{session.time}</p>
                              <p className="text-gray-400 text-xs">{session.ip} · {session.location}</p>
                            </div>
                          </div>
                          {session.current ? (
                            <span className="px-2 py-1 rounded bg-green-500/20 text-green-400 text-xs">当前</span>
                          ) : (
                            <button className="text-gray-400 hover:text-warning-400 text-xs">撤销</button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

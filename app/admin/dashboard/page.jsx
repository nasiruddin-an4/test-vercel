export default function DashboardPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Welcome back, Admin. Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Users', value: '1,234', change: '+12%', color: 'blue' },
          { label: 'Files Uploaded', value: '856', change: '+5%', color: 'purple' },
          { label: 'Active Sessions', value: '121', change: '+8%', color: 'indigo' },
          { label: 'Storage Used', value: '45 GB', change: '65%', color: 'emerald' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
            <div className="flex items-end justify-between mt-2">
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full bg-${stat.color}-50 text-${stat.color}-600`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-0">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <p className="text-sm text-gray-600">System started successfully</p>
            <span className="text-xs text-gray-400 ml-auto">Just now</span>
          </div>
          <div className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-0">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <p className="text-sm text-gray-600">New user logged in</p>
            <span className="text-xs text-gray-400 ml-auto">5 min ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}
